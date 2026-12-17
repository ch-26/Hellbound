import { isAABBCollision } from "@lib/Collision.js";
import Vector from "@lib/Vector.js";
import { HAZARD_DAMAGE_COOLDOWN, TILE_SIZE } from "@src/config.js";

/**
 * @typedef {object} HazardCycle
 * @property {number} idle Seconds spent inactive between activations.
 * @property {number} warning Seconds spent telegraphing before hurting.
 * @property {number} active Seconds spent actively dealing damage.
 * @property {number} [initialDelay=0] Extra offset on the first idle phase to stagger traps.
 */

/**
 * Base class for all room hazards (SpikeTrap, LavaTile, FireJet).
 * Owns shared damage cooldowns (hurting both player and enemies) and an optional
 * idle -> warning -> active phase cycle. Hazards without a cycle stay active.
 */
export default class Hazard {
	/** @type {string | undefined} */
	hitSound;

	/** @type {GameServices} */
	services;

	/** @type {Vector} */
	position;

	/** @type {number} */
	width;

	/** @type {number} */
	height;

	/** @type {number} */
	damage;

	/** @type {"idle" | "warning" | "active"} */
	phase = "active";

	/** @type {HazardCycle | null} */
	cycle;

	/** @type {number} */
	phaseTimer = 0;

	/** @type {Map<DamageableEntity, number>} */
	cooldowns = new Map();

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Top-left x position in pixels.
	 * @param {number} y Top-left y position in pixels.
	 * @param {number} damage Damage dealt on contact.
	 * @param {HazardCycle | null} [cycle=null] Optional timed cycle; null stays always active.
	 * @param {number} [width=TILE_SIZE] Width in pixels.
	 * @param {number} [height=TILE_SIZE] Height in pixels.
	 */
	constructor(
		services,
		x,
		y,
		damage,
		cycle = null,
		width = TILE_SIZE,
		height = TILE_SIZE,
	) {
		this.services = services;
		this.position = new Vector(x, y);
		this.damage = damage;
		this.cycle = cycle;
		this.width = width;
		this.height = height;

		if (cycle) {
			this.phase = "idle";
			this.phaseTimer = cycle.idle + (cycle.initialDelay ?? 0);
		}
	}

	/** @returns {boolean} True when this hazard is resting and safe. */
	get isIdle() {
		return this.phase === "idle";
	}

	/** @returns {boolean} True while this hazard is telegraphing an upcoming activation. */
	get isWarning() {
		return this.phase === "warning";
	}

	/** @returns {boolean} True when this hazard can currently deal damage. */
	get isActive() {
		return this.phase === "active";
	}

	/**
	 * Returns this hazard's base tile damage box (inset slightly so grazing an edge feels fair).
	 *
	 * @returns {CollisionRectangle} Base rectangle in pixels.
	 */
	getHitbox() {
		return {
			x: this.position.x + 4,
			y: this.position.y + 4,
			width: this.width - 8,
			height: this.height - 8,
		};
	}

	/**
	 * Returns the world rectangles that currently hurt entities.
	 * Subclasses like FireJet override this to project a directional flame stream.
	 *
	 * @param {RoomContext} _room Active room.
	 * @returns {CollisionRectangle[]} Active damage zones.
	 */
	getDamageRects(_room) {
		return this.isActive ? [this.getHitbox()] : [];
	}

	/**
	 * Checks whether this hazard makes a given grid tile unsafe for pathfinding.
	 *
	 * @param {number} col Grid column.
	 * @param {number} row Grid row.
	 * @param {RoomContext} room Active room.
	 * @returns {boolean} True if enemies should try to route around this tile.
	 */
	coversTile(col, row, room) {
		const cell = room.worldToGrid(
			this.position.x + this.width / 2,
			this.position.y + this.height / 2,
		);
		return cell.col === col && cell.row === row;
	}

	/**
	 * Collects every target in the room that hazards can hurt (both player and enemies).
	 *
	 * @param {RoomContext} room Active room.
	 * @returns {DamageableEntity[]} Player plus all room entities.
	 */
	getTargets(room) {
		return [room.getPlayer(), ...room.getEntities()];
	}

	/**
	 * Advances the optional timed cycle, ticks cooldowns, and hurts overlapping targets.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		this.updatePhase(dt);
		this.updateCooldowns(dt);

		if (!this.isActive) {
			return;
		}

		const damageRects = this.getDamageRects(room);
		if (damageRects.length === 0) {
			return;
		}

		for (const entity of this.getTargets(room)) {
			if (entity.isDead || entity.isRemoved) {
				continue;
			}

			if ((this.cooldowns.get(entity) ?? 0) > 0) {
				continue;
			}

			const entityBox = entity.getHitbox();
			const hitRect = damageRects.find((rect) =>
				isAABBCollision(rect, entityBox),
			);

			if (hitRect) {
				const sourceCenter = new Vector(
					hitRect.x + hitRect.width / 2,
					hitRect.y + hitRect.height / 2,
				);
				entity.takeDamage(this.damage, sourceCenter, this.hitSound);
				this.cooldowns.set(entity, HAZARD_DAMAGE_COOLDOWN);
			}
		}
	}

	/**
	 * Steps through idle -> warning -> active -> idle when this hazard has a cycle.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updatePhase(dt) {
		if (!this.cycle) {
			return;
		}

		this.phaseTimer -= dt;
		if (this.phaseTimer > 0) {
			return;
		}

		if (this.isIdle) {
			this.phase = "warning";
			this.phaseTimer = this.cycle.warning;
		} else if (this.isWarning) {
			this.phase = "active";
			this.phaseTimer = this.cycle.active;
		} else {
			this.phase = "idle";
			this.phaseTimer = this.cycle.idle;
		}
	}

	/**
	 * Ticks down per-entity immunity timers and removes finished entries.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	updateCooldowns(dt) {
		for (const [entity, remaining] of this.cooldowns.entries()) {
			const next = remaining - dt;
			if (next <= 0 || entity.isRemoved) {
				this.cooldowns.delete(entity);
			} else {
				this.cooldowns.set(entity, next);
			}
		}
	}

	/**
	 * Draws this hazard. Subclasses override this.
	 *
	 * @param {CanvasRenderingContext2D} _context Rendering context.
	 * @param {RoomContext} _room Active room.
	 * @returns {void}
	 */
	render(_context, _room) {}
}

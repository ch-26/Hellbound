import Vector from "@lib/Vector.js";
import { ENTITY_FLASH_DURATION } from "@src/config.js";

/**
 * Base class for moving actors in the game (Player and Enemy subclasses).
 * Owns position, size, hitbox, health, hit-flash timing, and wall collision.
 */
export default class Entity {
	/** @type {GameServices} */
	services;

	/** @type {Vector} */
	position;

	/** @type {number} */
	width;

	/** @type {number} */
	height;

	/** @type {number} */
	hitboxOffsetX;

	/** @type {number} */
	hitboxOffsetY;

	/** @type {number} */
	hitboxWidth;

	/** @type {number} */
	hitboxHeight;

	/** @type {number} */
	maxHealth;

	/** @type {number} */
	health;

	/** @type {Facing} */
	facing = "down";

	/** @type {number} */
	flashTimer = 0;

	/** @type {boolean} */
	isRemoved = false;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial top-left x position in pixels.
	 * @param {number} y Initial top-left y position in pixels.
	 * @param {number} width Sprite width in pixels.
	 * @param {number} height Sprite height in pixels.
	 * @param {number} maxHealth Starting and maximum health.
	 * @param {{ offsetX?: number; offsetY?: number; width?: number; height?: number }} [hitbox={}] Optional inset hitbox.
	 */
	constructor(services, x, y, width, height, maxHealth, hitbox = {}) {
		this.services = services;
		this.position = new Vector(x, y);
		this.width = width;
		this.height = height;
		this.maxHealth = maxHealth;
		this.health = maxHealth;

		this.hitboxOffsetX = hitbox.offsetX ?? 4;
		this.hitboxOffsetY = hitbox.offsetY ?? 6;
		this.hitboxWidth = hitbox.width ?? width - 8;
		this.hitboxHeight = hitbox.height ?? height - 10;
	}

	/** @returns {boolean} Whether this entity has no health left. */
	get isDead() {
		return this.health <= 0;
	}

	/**
	 * Returns this entity's collision hitbox at its current or a candidate position.
	 *
	 * @param {number} [x=this.position.x] Candidate x position.
	 * @param {number} [y=this.position.y] Candidate y position.
	 * @returns {CollisionRectangle} World-space hitbox rectangle.
	 */
	getHitbox(x = this.position.x, y = this.position.y) {
		return {
			x: x + this.hitboxOffsetX,
			y: y + this.hitboxOffsetY,
			width: this.hitboxWidth,
			height: this.hitboxHeight,
		};
	}

	/**
	 * Returns the center point of this entity's hitbox.
	 *
	 * @returns {Vector} Center point in pixels.
	 */
	getCenter() {
		const hitbox = this.getHitbox();

		return new Vector(
			hitbox.x + hitbox.width / 2,
			hitbox.y + hitbox.height / 2,
		);
	}

	/**
	 * Moves the entity by (dx, dy) while sliding cleanly along walls and rocks.
	 * Returns true if movement was blocked on either axis.
	 *
	 * @param {number} dx Horizontal displacement in pixels.
	 * @param {number} dy Vertical displacement in pixels.
	 * @param {RoomContext} room Active room for wall/rock checks.
	 * @returns {boolean} Whether a wall or rock blocked part of the move.
	 */
	moveWithCollision(dx, dy, room) {
		let blocked = false;

		if (dx !== 0) {
			const nextX = this.position.x + dx;

			if (!room.isRectBlocked(this.getHitbox(nextX, this.position.y))) {
				this.position.x = nextX;
			} else {
				blocked = true;
			}
		}

		if (dy !== 0) {
			const nextY = this.position.y + dy;

			if (!room.isRectBlocked(this.getHitbox(this.position.x, nextY))) {
				this.position.y = nextY;
			} else {
				blocked = true;
			}
		}

		return blocked;
	}

	/**
	 * Reduces health and triggers a brief hit flash.
	 *
	 * @param {number} amount Damage amount.
	 * @param {Vector} [_sourcePosition] Origin of the hit (used by subclasses for knockback).
	 * @param {string} [hitSound] Played only when health drops.
	 * @returns {void}
	 */
	takeDamage(amount, _sourcePosition, hitSound) {
		if (this.isDead || amount <= 0) {
			return;
		}

		this.health = Math.max(0, this.health - amount);
		this.flashTimer = ENTITY_FLASH_DURATION;
		if (hitSound) this.services.sounds.play(hitSound);
	}
	/**
	 * Restores health, up to the maximum.
	 *
	 * @param {number} amount Health to restore.
	 * @returns {void}
	 */
	heal(amount) {
		this.health = Math.min(this.maxHealth, this.health + amount);
	}

	/**
	 * Updates timers shared by all entities.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} _room Active room.
	 * @returns {void}
	 */
	update(dt, _room) {
		if (this.flashTimer > 0) {
			this.flashTimer = Math.max(0, this.flashTimer - dt);
		}
	}

	/**
	 * Draws this entity. Subclasses override this with their sprite or animation.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const hitbox = this.getHitbox();
		context.fillStyle = this.flashTimer > 0 ? "#ffffff" : "#888888";
		context.fillRect(hitbox.x, hitbox.y, hitbox.width, hitbox.height);
	}
}

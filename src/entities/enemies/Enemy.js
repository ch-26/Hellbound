import { isAABBCollision } from "@lib/Collision.js";
import Sprite from "@lib/Sprite.js";
import Vector from "@lib/Vector.js";
import {
	ENEMY_DEATH_DURATION,
	ENEMY_KNOCKBACK_DURATION,
	ENEMY_KNOCKBACK_SPEED,
	TILE_SIZE,
} from "@src/config.js";
import Entity from "@src/entities/Entity.js";
import { Direction } from "@src/enums.js";

/**
 * Base class for all enemies (Chaser, Shooter, Charger, Boss).
 * Handles contact damage, taking damage with knockback, and death lifecycle.
 */
export default class Enemy extends Entity {
	/** @type {Facing} */
	facing = Direction.Left;

	/** @type {number} */
	contactDamage;
	artOverhang = 0;

	/** @type {number} */
	soulValue;

	/** @type {number} */
	knockbackTimer = 0;

	/** @type {Vector} */
	knockbackVelocity = new Vector(0, 0);

	/** @type {boolean} */
	isDying = false;

	/** @type {number} */
	deathTimer = 0;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial x position in pixels.
	 * @param {number} y Initial y position in pixels.
	 * @param {number} maxHealth Starting health.
	 * @param {number} contactDamage Damage dealt when touching the player.
	 * @param {number} soulValue Souls dropped when defeated.
	 * @param {{ offsetX?: number; offsetY?: number; width?: number; height?: number }} [hitbox] Optional inset hitbox.
	 */
	constructor(
		services,
		x,
		y,
		maxHealth,
		contactDamage,
		soulValue,
		hitbox = { offsetX: 6, offsetY: 6, width: 20, height: 22 },
	) {
		super(services, x, y, TILE_SIZE, TILE_SIZE, maxHealth, hitbox);
		this.contactDamage = contactDamage;
		this.soulValue = soulValue;
	}

	/** @returns {"left" | "right"} Horizontal sprite side for left/right enemy sheets. */
	get horizontalFacing() {
		return this.facing === Direction.Right ? "right" : "left";
	}

	/**
	 * Loads a contiguous horizontal slice of sprites from a sprite sheet.
	 *
	 * @param {string} imageName Registered image name from ImageName.
	 * @param {number} row Zero-based row index on the sheet.
	 * @param {number} startCol Zero-based starting column index.
	 * @param {number} count Number of frames to slice.
	 * @param {number} [width] Frame width.
	 * @param {number} [height] Frame height.
	 * @param {number} [offsetX] Horizontal sheet padding.
	 * @returns {Sprite[]} Sliced sprites for an Animation.
	 */
	loadSpriteRow(
		imageName,
		row,
		startCol,
		count,
		width = TILE_SIZE,
		height = TILE_SIZE,
		offsetX = 0,
	) {
		const sheet = this.services.images.get(imageName);
		/** @type {Sprite[]} */
		const frames = [];

		for (let i = 0; i < count; i++) {
			frames.push(
				new Sprite(
					sheet,
					offsetX + (startCol + i) * width,
					row * height,
					width,
					height,
				),
			);
		}

		return frames;
	}

	/**
	 * Applies damage, triggers knockback, or starts the death sequence.
	 *
	 * @param {number} amount Damage amount.
	 * @param {Vector} [sourcePosition] World position the hit came from.
	 * @param {string} [hitSound] Played only when health drops.
	 * @returns {void}
	 */
	takeDamage(amount, sourcePosition, hitSound) {
		if (this.isDead || this.isDying) {
			return;
		}

		super.takeDamage(amount, sourcePosition, hitSound);

		if (this.isDead) {
			this.onDeath();
			return;
		}

		if (sourcePosition) {
			const center = this.getCenter();
			const dx = center.x - sourcePosition.x;
			const dy = center.y - sourcePosition.y;
			const length = Math.hypot(dx, dy) || 1;

			this.knockbackVelocity = new Vector(
				(dx / length) * ENEMY_KNOCKBACK_SPEED,
				(dy / length) * ENEMY_KNOCKBACK_SPEED,
			);
			this.knockbackTimer = ENEMY_KNOCKBACK_DURATION;
		}
	}

	/**
	 * Called once when health reaches 0. Subclasses with a state machine
	 * (such as Charger) override this to transition into their Dying state.
	 *
	 * @returns {void}
	 */
	onDeath() {
		this.isDying = true;
		this.deathTimer = ENEMY_DEATH_DURATION;
		this.knockbackTimer = 0;
	}

	/**
	 * Updates knockback, dying timer, and contact damage against the player.
	 * Returns true if the subclass should skip its normal AI this frame.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {boolean} True while dying or being knocked back.
	 */
	updateBase(dt, room) {
		super.update(dt, room);

		if (this.isDying) {
			this.deathTimer -= dt;
			if (this.deathTimer <= 0) {
				this.isRemoved = true;
			}
			return true;
		}

		if (this.knockbackTimer > 0) {
			const step = Math.min(dt, this.knockbackTimer);
			this.moveWithCollision(
				this.knockbackVelocity.x * step,
				this.knockbackVelocity.y * step,
				room,
			);
			this.knockbackTimer -= step;
			return true;
		}

		this.checkContactDamage(room);
		return false;
	}

	/**
	 * Damages the player if this enemy's hitbox overlaps the player's hitbox.
	 *
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	checkContactDamage(room) {
		const player = room.getPlayer();

		if (player.isDead || this.contactDamage <= 0) {
			return;
		}

		if (isAABBCollision(this.getHitbox(), player.getHitbox())) {
			player.takeDamage(this.contactDamage, this.getCenter());
		}
	}

	/**
	 * Draws a sprite at this enemy's position, brightening briefly during hit flash.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Sprite} sprite Active sprite frame.
	 * @returns {void}
	 */
	renderSprite(context, sprite) {
		const drawX = Math.round(this.position.x + (this.width - sprite.width) / 2);
		const drawY = Math.round(this.position.y + this.height - sprite.height);

		context.save();
		if (this.flashTimer > 0) {
			context.filter = "brightness(3)";
		}
		sprite.render(context, drawX, drawY);
		context.restore();
	}

	/**
	 * Draws a small health bar above the enemy when it has taken damage.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderHealthBar(context) {
		if (this.isDying || this.health >= this.maxHealth) {
			return;
		}

		const barWidth = 22;
		const barHeight = 3;
		const x = Math.round(this.position.x + (this.width - barWidth) / 2);
		const y = Math.round(this.position.y - 5 - this.artOverhang);
		const ratio = Math.max(0, this.health / this.maxHealth);

		context.fillStyle = "#1b1b1b";
		context.fillRect(x - 1, y - 1, barWidth + 2, barHeight + 2);
		context.fillStyle = "#d93838";
		context.fillRect(x, y, Math.round(barWidth * ratio), barHeight);
	}
}

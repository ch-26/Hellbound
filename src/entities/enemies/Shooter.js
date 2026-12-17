import Animation from "@lib/Animation.js";
import {
	SHOOTER_DAMAGE,
	SHOOTER_FIRE_INTERVAL,
	SHOOTER_HEALTH,
	SHOOTER_PROJECTILE_DAMAGE,
	SHOOTER_PROJECTILE_SPEED,
	SHOOTER_SOUL_VALUE,
} from "@src/config.js";
import Enemy from "@src/entities/enemies/Enemy.js";
import { Direction, ImageName, ProjectileOwner } from "@src/enums.js";
import Projectile from "@src/objects/Projectile.js";

/**
 * Stationary enemy that tracks the player's side and fires a fireball every 2 s.
 */
export default class Shooter extends Enemy {
	static SHOOT_ANIM_INTERVAL = 0.08;
	static DEATH_ANIM_INTERVAL = 0.16;

	/** @type {number} */
	fireCooldown = SHOOTER_FIRE_INTERVAL * 0.6;

	/** @type {boolean} */
	isShooting = false;

	/** @type {Record<"left" | "right", Sprite>} */
	idleSprites;

	/** @type {Record<"left" | "right", Animation<Sprite>>} */
	shootAnimations;

	/** @type {Record<"left" | "right", Animation<Sprite>>} */
	deathAnimations;

	/** @type {Sprite[]} */
	fireballSprites;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial x position in pixels.
	 * @param {number} y Initial y position in pixels.
	 * @param {number} [floorIndex] Zero-based floor for sprite selection.
	 */
	constructor(services, x, y, floorIndex = 0) {
		super(services, x, y, SHOOTER_HEALTH, SHOOTER_DAMAGE, SHOOTER_SOUL_VALUE);
		const alternate = floorIndex === 1;
		const sheet = alternate ? ImageName.DragonShooter : ImageName.ImpShooter;
		this.artOverhang = alternate ? 16 : 0;
		/** @param {number} row Sheet row.
		 * @param {number} count Number of frames.
		 * @param {number} [start] Starting column.
		 */
		const frames = (row, count, start = 0) =>
			this.loadSpriteRow(
				sheet,
				row,
				start,
				count,
				alternate ? 32 : 32,
				32 + this.artOverhang,
			);

		this.idleSprites = {
			left: frames(0, 1)[0],
			right: frames(1, 1)[0],
		};

		this.shootAnimations = {
			left: new Animation(frames(2, 5), Shooter.SHOOT_ANIM_INTERVAL, 1),
			right: new Animation(frames(3, 5), Shooter.SHOOT_ANIM_INTERVAL, 1),
		};

		this.deathAnimations = {
			left: new Animation(frames(4, 2), Shooter.DEATH_ANIM_INTERVAL, 1),
			right: new Animation(frames(5, 2), Shooter.DEATH_ANIM_INTERVAL, 1),
		};

		this.fireballSprites = this.loadSpriteRow(
			sheet,
			0,
			5,
			4,
			32,
			32,
			alternate ? 16 : 0,
		);
	}

	/** @returns {void} */
	onDeath() {
		super.onDeath();
		this.deathAnimations[this.horizontalFacing].refresh();
	}

	/**
	 * Faces the player and fires a fireball projectile every SHOOTER_FIRE_INTERVAL seconds.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		if (this.updateBase(dt, room)) {
			if (this.isDying) {
				this.deathAnimations[this.horizontalFacing].update(dt);
			}
			return;
		}

		const player = room.getPlayer();
		const myCenter = this.getCenter();
		const playerCenter = player.getCenter();

		this.facing =
			playerCenter.x >= myCenter.x ? Direction.Right : Direction.Left;

		if (this.isShooting) {
			const shootAnim = this.shootAnimations[this.horizontalFacing];
			shootAnim.update(dt);
			if (shootAnim.isDone()) {
				this.isShooting = false;
			}
		}

		this.fireCooldown -= dt;
		if (this.fireCooldown <= 0 && !player.isDead) {
			this.fireAt(playerCenter, room);
			this.fireCooldown = SHOOTER_FIRE_INTERVAL;
		}
	}

	/**
	 * Spawns an enemy fireball aimed directly at the target position.
	 *
	 * @param {Vector} targetCenter Target center in pixels.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	fireAt(targetCenter, room) {
		const origin = this.getCenter();
		const dx = targetCenter.x - origin.x;
		const dy = targetCenter.y - origin.y;
		const length = Math.hypot(dx, dy) || 1;

		const projectile = new Projectile({
			x: origin.x,
			y: origin.y,
			vx: (dx / length) * SHOOTER_PROJECTILE_SPEED,
			vy: (dy / length) * SHOOTER_PROJECTILE_SPEED,
			damage: SHOOTER_PROJECTILE_DAMAGE,
			owner: ProjectileOwner.Enemy,
			size: 10,
			sprites: this.fireballSprites,
		});

		room.spawnProjectile(projectile);

		this.isShooting = true;
		this.shootAnimations[this.horizontalFacing].refresh();
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const side = this.horizontalFacing;
		let sprite = this.idleSprites[side];

		if (this.isDying) {
			sprite = this.deathAnimations[side].getCurrentFrame();
		} else if (this.isShooting) {
			sprite = this.shootAnimations[side].getCurrentFrame();
		}

		this.renderSprite(context, sprite);
		this.renderHealthBar(context);
	}
}

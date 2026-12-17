import Animation from "@lib/Animation.js";
import { isAABBCollision } from "@lib/Collision.js";
import Vector from "@lib/Vector.js";
import { ProjectileOwner, SoundName } from "@src/enums.js";

/**
 * Data-driven projectile shared by enemies (Shooter, Boss) and player upgrades.
 * Moves in a straight line until it hits a wall/rock or a valid target.
 */
export default class Projectile {
	static ANIMATION_INTERVAL = 0.08;

	/** @type {Vector} */
	position;

	/** @type {Vector} */
	velocity;

	/** @type {number} */
	damage;

	/** @type {ProjectileOwnerType} */
	owner;

	/** @type {number} */
	size;

	/** @type {string} */
	color;

	/** @type {Animation<Sprite> | undefined} */
	animation;

	/** @type {boolean} */
	isRemoved = false;

	/**
	 * @param {ProjectileOptions} options Projectile configuration.
	 */
	constructor(options) {
		this.position = new Vector(options.x, options.y);
		this.velocity = new Vector(options.vx, options.vy);
		this.damage = options.damage;
		this.owner = options.owner;
		this.size = options.size ?? 10;
		this.color = options.color ?? "#ff8c32";

		if (options.sprites && options.sprites.length > 0) {
			this.animation = new Animation(
				options.sprites,
				Projectile.ANIMATION_INTERVAL,
			);
		}
	}

	/** @returns {CollisionRectangle} World-space bounding box centered on position. */
	getHitbox() {
		return {
			x: this.position.x - this.size / 2,
			y: this.position.y - this.size / 2,
			width: this.size,
			height: this.size,
		};
	}

	/**
	 * Moves the projectile and checks collisions against walls and valid targets.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		if (this.isRemoved) {
			return;
		}

		this.position.add(this.velocity, dt);
		this.animation?.update(dt);

		const hitbox = this.getHitbox();

		if (room.isRectBlocked(hitbox)) {
			this.isRemoved = true;
			return;
		}

		if (this.owner === ProjectileOwner.Enemy) {
			const player = room.getPlayer();

			if (!player.isDead && isAABBCollision(hitbox, player.getHitbox())) {
				player.takeDamage(this.damage, this.position, SoundName.BurnHurt);
				this.isRemoved = true;
			}
			return;
		}

		// Player-owned projectiles damage any living non-player entity in the room.
		const player = room.getPlayer();
		for (const entity of room.getEntities()) {
			if (entity === player || entity.isDead) {
				continue;
			}

			if (isAABBCollision(hitbox, entity.getHitbox())) {
				room.hitEnemy(entity, this.damage, this.position, SoundName.BurnHurt);
				this.isRemoved = true;
				return;
			}
		}
	}

	/**
	 * Draws the animated projectile sprite (rotated toward its flight angle)
	 * or a glowing fallback orb if no sprite was provided.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		if (this.isRemoved) {
			return;
		}

		if (this.animation) {
			const sprite = this.animation.getCurrentFrame();
			// The fireball sprite faces left by default, so offset by Math.PI.
			const angle = Math.atan2(this.velocity.y, this.velocity.x) + Math.PI;

			context.save();
			context.translate(
				Math.round(this.position.x),
				Math.round(this.position.y),
			);
			context.rotate(angle);
			sprite.render(context, -sprite.width / 2, -sprite.height / 2);
			context.restore();
			return;
		}

		context.save();
		context.fillStyle = this.color;
		context.beginPath();
		context.arc(
			this.position.x,
			this.position.y,
			this.size / 2,
			0,
			Math.PI * 2,
		);
		context.fill();
		context.restore();
	}
}

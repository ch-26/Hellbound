import { isAABBCollision } from "@lib/Collision.js";
import Sprite from "@lib/Sprite.js";
import Timer from "@lib/Timer.js";
import Vector from "@lib/Vector.js";
import {
	SAW_DAMAGE,
	SAW_HIT_COOLDOWN,
	SAW_ORBIT_DURATION,
	SAW_ORBIT_RADIUS,
	SAW_SIZE,
} from "@src/config.js";
import { ImageName, ProjectileOwner } from "@src/enums.js";

/**
 * The saws from the Saw upgrade. They circle the player forever, spaced evenly,
 * and hurt any enemy they touch. Each extra pick of the card adds one more saw.
 * The circling is a looping tween on `orbitAngle`, and each blade spins the
 * same way it circles.
 */
export default class Saw {
	/** @type {ProjectileOwnerType} */
	owner = ProjectileOwner.Player;

	/** @type {boolean} */
	isRemoved = false;

	/** Where the saw is around the player, in radians (0 = right of him). */
	orbitAngle = 0;

	/** Where each saw is right now, one entry per saw. @type {Vector[]} */
	positions = [new Vector(0, 0)];

	/** The saw's own timer, so it stops when the game is frozen or the room is gone. */
	timer = new Timer();

	/**
	 * For each saw: seconds before each enemy it hit can be hurt by it again,
	 * so touching a saw doesn't deal damage every single frame.
	 *
	 * @type {Map<DamageableEntity, number>[]}
	 */
	hitCooldowns = [new Map()];

	/**
	 * @param {GameServices} services Shared game services.
	 * @param {DamageableEntity} player The player to circle around.
	 */
	constructor(services, player) {
		this.player = player;
		this.sprite = new Sprite(services.images.get(ImageName.Saw), 0, 0, 27, 27);
		this.startOrbit();
	}

	/**
	 * Tweens one full circle, then starts the next one from 0 so it loops.
	 *
	 * @returns {void}
	 */
	startOrbit() {
		this.orbitAngle = 0;
		this.timer.tween(this, { orbitAngle: Math.PI * 2 }, SAW_ORBIT_DURATION, {
			callback: () => this.startOrbit(),
		});
	}

	/**
	 * Adds one more saw. The saws spread out evenly on the next update.
	 *
	 * @returns {void}
	 */
	addSaw() {
		this.positions.push(new Vector(0, 0));
		this.hitCooldowns.push(new Map());
	}

	/**
	 * @param {Vector} position Center of one saw.
	 * @returns {CollisionRectangle} Box centered on that saw.
	 */
	getHitbox(position) {
		return {
			x: position.x - SAW_SIZE / 2,
			y: position.y - SAW_SIZE / 2,
			width: SAW_SIZE,
			height: SAW_SIZE,
		};
	}

	/**
	 * Moves each saw to its spot on the circle and hurts enemies it touches.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		this.timer.update(dt);

		const center = this.player.getCenter();
		const spacing = (Math.PI * 2) / this.positions.length;

		this.positions.forEach((position, index) => {
			const angle = this.orbitAngle + index * spacing;
			position.x = center.x + Math.cos(angle) * SAW_ORBIT_RADIUS;
			position.y = center.y + Math.sin(angle) * SAW_ORBIT_RADIUS;

			const cooldowns = this.hitCooldowns[index];

			for (const enemy of room.getEntities()) {
				const cooldown = (cooldowns.get(enemy) ?? 0) - dt;
				cooldowns.set(enemy, cooldown);

				if (
					enemy !== this.player &&
					!enemy.isDead &&
					cooldown <= 0 &&
					isAABBCollision(this.getHitbox(position), enemy.getHitbox())
				) {
					room.hitEnemy(enemy, SAW_DAMAGE, position);
					cooldowns.set(enemy, SAW_HIT_COOLDOWN);
				}
			}
		});
	}

	/**
	 * Draws every saw.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		for (const position of this.positions) {
			this.renderSaw(context, position);
		}
	}

	/**
	 * Draws one saw sprite. It turns 3 times per circle, in the same direction
	 * it circles.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Vector} position Center of the saw.
	 * @returns {void}
	 */
	renderSaw(context, position) {
		context.save();
		context.translate(Math.round(position.x), Math.round(position.y));
		context.rotate(this.orbitAngle * 3);
		this.sprite.render(
			context,
			-this.sprite.width / 2,
			-this.sprite.height / 2,
		);
		context.restore();
	}
}

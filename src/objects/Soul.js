import Animation from "@lib/Animation.js";
import { isAABBCollision } from "@lib/Collision.js";
import Vector from "@lib/Vector.js";

/** @import Room from "@src/world/Room.js" */

const SOUL_SIZE = 12;
const FRAME_SECONDS = 0.15;

/**
 * A soul dropped by a dead enemy. Touching it awards experience.
 */
export default class Soul {
	/** @type {Vector} */
	position;

	/** @type {boolean} */
	isRemoved = false;

	/**
	 * @param {number} x Center x in canvas pixels.
	 * @param {number} y Center y in canvas pixels.
	 * @param {readonly Sprite[]} frames Shared frames from the room.
	 */
	constructor(x, y, frames) {
		this.animation = new Animation(frames, FRAME_SECONDS);
		this.position = new Vector(x, y);
	}

	/**
	 * @returns {CollisionRectangle} The area the player has to touch.
	 */
	getHitbox() {
		return {
			x: this.position.x - SOUL_SIZE / 2,
			y: this.position.y - SOUL_SIZE / 2,
			width: SOUL_SIZE,
			height: SOUL_SIZE,
		};
	}

	/**
	 * Gets picked up when the player touches it.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {Room} room Room the soul is in.
	 * @returns {void}
	 */
	update(dt, room) {
		this.animation.update(dt);
		if (isAABBCollision(this.getHitbox(), room.getPlayer().getHitbox())) {
			this.isRemoved = true;
			room.onSoulCollected();
		}
	}

	/**
	 * Keep the mound at the pickup center as the wisps rise.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.animation
			.getCurrentFrame()
			.render(
				context,
				Math.round(this.position.x) - 13,
				Math.round(this.position.y) - 25,
			);
	}
}

import { isAABBCollision } from "@lib/Collision.js";
import Vector from "@lib/Vector.js";

/** @import Room from "@src/world/Room.js" */

const SOUL_SIZE = 12;
const SOUL_COLOR = "#9ad7ff";

/**
 * A soul dropped by a dead enemy. Touching it levels the player up.
 */
export default class Soul {
	/** @type {Vector} */
	position;

	/** @type {boolean} */
	isRemoved = false;

	/**
	 * @param {number} x Center x in canvas pixels.
	 * @param {number} y Center y in canvas pixels.
	 */
	constructor(x, y) {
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
	 * @param {number} _dt Elapsed seconds.
	 * @param {Room} room Room the soul is in.
	 * @returns {void}
	 */
	update(_dt, room) {
		if (isAABBCollision(this.getHitbox(), room.getPlayer().getHitbox())) {
			this.isRemoved = true;
			room.onSoulCollected();
		}
	}

	/**
	 * Draws a small glowing orb.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.save();
		context.fillStyle = SOUL_COLOR;
		context.beginPath();
		context.arc(
			this.position.x,
			this.position.y,
			SOUL_SIZE / 2,
			0,
			Math.PI * 2,
		);
		context.fill();
		context.restore();
	}
}

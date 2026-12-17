import { isAABBCollision } from "@lib/Collision.js";
import Sprite from "@lib/Sprite.js";
import Vector from "@lib/Vector.js";
import { ImageName } from "@src/enums.js";

/** @import Room from "@src/world/Room.js" */

const HEART_SCALE = 0.5; // The image is 43x37, so this draws it about 22x18.

/**
 * A heart that can drop when a room is cleared. Touching it heals the player.
 */
export default class Heart {
	isRemoved = false;

	/**
	 * @param {GameServices} services Shared game services.
	 * @param {number} x Center x in canvas pixels.
	 * @param {number} y Center y in canvas pixels.
	 */
	constructor(services, x, y) {
		this.sprite = new Sprite(
			services.images.get(ImageName.Heart),
			0,
			0,
			43,
			37,
		);
		this.width = this.sprite.width * HEART_SCALE;
		this.height = this.sprite.height * HEART_SCALE;
		this.position = new Vector(x - this.width / 2, y - this.height / 2);
	}

	/** @returns {CollisionRectangle} The area the player has to touch. */
	getHitbox() {
		return {
			x: this.position.x,
			y: this.position.y,
			width: this.width,
			height: this.height,
		};
	}

	/**
	 * Gets picked up when the player touches it.
	 *
	 * @param {Room} room Room the heart is in.
	 * @returns {void}
	 */
	update(room) {
		if (isAABBCollision(this.getHitbox(), room.getPlayer().getHitbox())) {
			this.isRemoved = true;
			room.onHeartCollected();
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.sprite.render(
			context,
			Math.floor(this.position.x),
			Math.floor(this.position.y),
			HEART_SCALE,
		);
	}
}

import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import { LAVA_TILE_DAMAGE, TILE_SIZE } from "@src/config.js";
import { ImageName } from "@src/enums.js";
import Hazard from "@src/objects/hazards/Hazard.js";

/**
 * Always-active molten lava tile that flows across 4 sprite frames and
 * damages anything (player or enemy) standing on it.
 */
export default class LavaTile extends Hazard {
	static ANIMATION_INTERVAL = 0.4;

	/** @type {Animation<Sprite>} */
	animation;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Top-left x position in pixels.
	 * @param {number} y Top-left y position in pixels.
	 * @param {number} [col=0] Grid column (picks the matching half of the 64px lava pattern).
	 * @param {number} [row=0] Grid row (offsets the starting animation frame so tiles flow seamlessly).
	 */
	constructor(services, x, y, col = 0, row = 0) {
		super(services, x, y, LAVA_TILE_DAMAGE);

		const sheet = services.images.get(ImageName.Level2Tileset);
		const sheetX = 64 + (col % 2) * TILE_SIZE;

		// Cycle vertically through the 4 rows of the lava strip on Level2Tileset.
		/** @type {Sprite[]} */
		const frames = [];
		for (let i = 0; i < 4; i++) {
			const sheetRow = (row + i) % 4;
			frames.push(
				new Sprite(sheet, sheetX, sheetRow * TILE_SIZE, TILE_SIZE, TILE_SIZE),
			);
		}

		this.animation = new Animation(frames, LavaTile.ANIMATION_INTERVAL);
	}

	/** @returns {boolean} Lava is always active. */
	isActive() {
		return true;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		this.animation.update(dt);
		super.update(dt, room);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {RoomContext} _room Active room.
	 * @returns {void}
	 */
	render(context, _room) {
		this.animation
			.getCurrentFrame()
			.render(
				context,
				Math.round(this.position.x),
				Math.round(this.position.y),
			);
	}
}

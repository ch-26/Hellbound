import Animation from "@lib/Animation.js";
import { LAVA_TILE_DAMAGE, TILE_SIZE } from "@src/config.js";
import { SoundName } from "@src/enums.js";
import Hazard from "@src/objects/hazards/Hazard.js";
import { cutSprite, LAVA_CRACKS } from "@src/world/tilesets.js";

/**
 * Always-active molten lava tile that flows across 4 sprite frames and
 * damages anything (player or enemy) standing on it.
 */
export default class LavaTile extends Hazard {
	hitSound = SoundName.BurnHurt;

	static ANIMATION_INTERVAL = 0.4;

	/** @type {Animation<Sprite>} */
	animation;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Top-left x position in pixels.
	 * @param {number} y Top-left y position in pixels.
	 * @param {number} [col=0] Grid column (picks the matching half of the 64px lava pattern).
	 * @param {number} [row=0] Grid row (offsets the starting animation frame so tiles flow seamlessly).
	 * @param {Tileset} [tileset=LAVA_CRACKS] Look of the floor it's on.
	 */
	constructor(services, x, y, col = 0, row = 0, tileset = LAVA_CRACKS) {
		// No cycle passed -> Hazard stays active at all times.
		super(services, x, y, LAVA_TILE_DAMAGE);

		// Cycle vertically through the 4 rows of the tileset's lava strip.
		/** @type {Sprite[]} */
		const frames = [];
		for (let i = 0; i < 4; i++) {
			const sheetRow = (row + i) % 4;
			frames.push(
				cutSprite(services, tileset, {
					x: tileset.lava.x + (col % 2) * TILE_SIZE,
					y: tileset.lava.y + sheetRow * TILE_SIZE,
					width: TILE_SIZE,
					height: TILE_SIZE,
				}),
			);
		}

		this.animation = new Animation(frames, LavaTile.ANIMATION_INTERVAL);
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

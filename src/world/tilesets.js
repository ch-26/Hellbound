import Sprite from "@lib/Sprite.js";
import { ImageName } from "@src/enums.js";

// Where each piece sits on a floor's tileset image. Both images have the same
// kinds of pieces in different places, so a new floor only needs a new entry.

/** @type {Tileset} Floor 1: red rocks and grey stone. */
const RED_ROCKS = {
	image: ImageName.Level1Tileset,
	floor: { x: 64, y: 0 },
	lava: { x: 0, y: 128 },
	band: { x: 64, y: 176 },
	column: { x: 151, y: 209, width: 18, height: 31 },
	obstacles: {
		I: { frame: { x: 64, y: 128, width: 32, height: 48 }, footY: 44 },
		H: { frame: { x: 96, y: 128, width: 32, height: 48 }, footY: 44 },
	},
	spikePlate: { x: 92, y: 208, width: 28, height: 28 },
	jetBase: { x: 128, y: 160, width: 32, height: 16 },
	// Three rows of spikes, brightened since they're dark grey on the sheet.
	doorTrap: {
		brightness: 2.2,
		frame: { x: 224, y: 160, width: 32, height: 16 },
		spots: [
			{ x: 0, y: -1 },
			{ x: 0, y: 8 },
			{ x: 0, y: 17 },
		],
	},
};

/** @type {Tileset} Floor 2: dark rock cracked with lava. */
export const LAVA_CRACKS = {
	image: ImageName.Level2Tileset,
	floor: { x: 0, y: 0 },
	lava: { x: 64, y: 0 },
	band: { x: 0, y: 128 },
	column: { x: 87, y: 160, width: 18, height: 32 },
	obstacles: {
		I: { frame: { x: 128, y: 0, width: 32, height: 48 }, footY: 44 },
		H: { frame: { x: 160, y: 0, width: 32, height: 48 }, footY: 44 },
	},
	spikePlate: { x: 28, y: 160, width: 28, height: 28 },
	jetBase: { x: 192, y: 32, width: 32, height: 16 },
	// Two small lava pools, side by side but uneven.
	doorTrap: {
		brightness: 1,
		frame: { x: 134, y: 59, width: 20, height: 15 },
		spots: [
			{ x: 0, y: 1 },
			{ x: 12, y: 16 },
		],
	},
};

/** One tileset per floor, in order. The run is won after the last one. */
export const FLOOR_TILESETS = [RED_ROCKS, LAVA_CRACKS];

/**
 * @param {GameServices} services Shared game services.
 * @param {Tileset} tileset Tileset to cut from.
 * @param {SpriteFrameDefinition} frame Which part of the image to use.
 * @returns {Sprite} That piece of the tileset.
 */
export function cutSprite(services, tileset, { x, y, width, height }) {
	return new Sprite(services.images.get(tileset.image), x, y, width, height);
}

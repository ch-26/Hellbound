import Sprite from "@lib/Sprite.js";
import {
	SPIKE_TRAP_ACTIVE_DURATION,
	SPIKE_TRAP_DAMAGE,
	SPIKE_TRAP_RETRACTED_DURATION,
	SPIKE_TRAP_WARNING_DURATION,
	TILE_SIZE,
} from "@src/config.js";
import { ImageName } from "@src/enums.js";
import Hazard from "@src/objects/hazards/Hazard.js";
import { cutSprite, LAVA_CRACKS } from "@src/world/tilesets.js";

/**
 * Timed floor trap that cycles between retracted (idle), warning (spikes peeking out),
 * and active (spikes fully extended, damaging both player and enemies).
 */
export default class SpikeTrap extends Hazard {
	/** @type {Sprite} */
	plateSprite;

	/** @type {Sprite} */
	peekSprite;

	/** @type {Sprite} */
	spikeSprite;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Top-left x position in pixels.
	 * @param {number} y Top-left y position in pixels.
	 * @param {number} [initialDelay=0] Optional offset in seconds to stagger traps.
	 * @param {Tileset} [tileset=LAVA_CRACKS] Look of the floor it's on.
	 */
	constructor(services, x, y, initialDelay = 0, tileset = LAVA_CRACKS) {
		super(services, x, y, SPIKE_TRAP_DAMAGE, {
			idle: SPIKE_TRAP_RETRACTED_DURATION,
			warning: SPIKE_TRAP_WARNING_DURATION,
			active: SPIKE_TRAP_ACTIVE_DURATION,
			initialDelay,
		});

		const level1Sheet = services.images.get(ImageName.Level1Tileset);

		// Recessed stone slab from the floor's tileset. Only Level 1's has spikes.
		this.plateSprite = cutSprite(services, tileset, tileset.spikePlate);
		this.peekSprite = new Sprite(level1Sheet, 224, 160, TILE_SIZE, 8);
		this.spikeSprite = new Sprite(level1Sheet, 224, 160, TILE_SIZE, 16);
	}

	/**
	 * Draws the stone trap plate and, during warning or active phases, the spikes.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {RoomContext} _room Active room.
	 * @returns {void}
	 */
	render(context, _room) {
		const x = Math.round(this.position.x);
		const y = Math.round(this.position.y);

		this.plateSprite.render(context, x + 2, y + 2);

		if (this.isIdle) {
			return;
		}

		// The spikes are dark grey on the sheet, so brighten them to stand out.
		context.save();
		context.filter = "brightness(2.2)";
		if (this.isWarning) {
			this.peekSprite.render(context, x, y + 12);
		} else {
			this.spikeSprite.render(context, x, y - 1);
			this.spikeSprite.render(context, x, y + 8);
			this.spikeSprite.render(context, x, y + 17);
		}
		context.restore();
	}
}

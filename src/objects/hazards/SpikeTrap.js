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

/**
 * Timed floor trap that cycles between retracted (idle), warning (spikes peeking out),
 * and active (spikes fully extended, damaging both player and enemies).
 */
export default class SpikeTrap extends Hazard {
	/** @type {Sprite} */
	peekSprite;

	/** @type {Sprite} */
	spikeSprite;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Top-left x position in pixels.
	 * @param {number} y Top-left y position in pixels.
	 * @param {number} [initialDelay=0] Optional offset in seconds to stagger traps.
	 */
	constructor(services, x, y, initialDelay = 0) {
		super(services, x, y, SPIKE_TRAP_DAMAGE, {
			idle: SPIKE_TRAP_RETRACTED_DURATION,
			warning: SPIKE_TRAP_WARNING_DURATION,
			active: SPIKE_TRAP_ACTIVE_DURATION,
			initialDelay,
		});

		const level1Sheet = services.images.get(ImageName.Level1Tileset);

		this.peekSprite = new Sprite(level1Sheet, 224, 160, TILE_SIZE, 8);
		this.spikeSprite = new Sprite(level1Sheet, 224, 160, TILE_SIZE, 16);
	}

	/**
	 * Draws the spikes directly over the floor during warning and active phases.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {RoomContext} _room Active room.
	 * @returns {void}
	 */
	render(context, _room) {
		const x = Math.round(this.position.x);
		const y = Math.round(this.position.y);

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

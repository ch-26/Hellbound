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
 * Timed floor trap that cycles between retracted (safe), warning (spikes peeking out),
 * and active (spikes fully extended, damaging both player and enemies).
 */
export default class SpikeTrap extends Hazard {
	/** @type {"retracted" | "warning" | "active"} */
	phase = "retracted";

	/** @type {number} */
	phaseTimer;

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
	 */
	constructor(services, x, y, initialDelay = 0) {
		super(services, x, y, SPIKE_TRAP_DAMAGE);
		this.phaseTimer = SPIKE_TRAP_RETRACTED_DURATION + initialDelay;

		const level2Sheet = services.images.get(ImageName.Level2Tileset);
		const level1Sheet = services.images.get(ImageName.Level1Tileset);

		// Recessed stone slab from Level 2 tileset, plus spike tips/full spikes from Level 1 tileset.
		this.plateSprite = new Sprite(level2Sheet, 28, 160, 28, 28);
		this.peekSprite = new Sprite(level1Sheet, 224, 144, TILE_SIZE, 10);
		this.spikeSprite = new Sprite(level1Sheet, 224, 144, TILE_SIZE, 24);
	}

	/** @returns {boolean} True only while spikes are fully extended. */
	isActive() {
		return this.phase === "active";
	}

	/** @returns {boolean} True only while spikes are in the warning phase. */
	isWarning() {
		return this.phase === "warning";
	}

	/** @returns {boolean} True only while spikes are retracted. */
	isRetracted() {
		return this.phase === "retracted";
	}

	/**
	 * Advances the spike cycle timer and applies contact damage when extended.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		this.phaseTimer -= dt;

		if (this.phaseTimer <= 0) {
			if (this.isRetracted()) {
				this.phase = "warning";
				this.phaseTimer = SPIKE_TRAP_WARNING_DURATION;
			} else if (this.isWarning()) {
				this.phase = "active";
				this.phaseTimer = SPIKE_TRAP_ACTIVE_DURATION;
			} else {
				this.phase = "retracted";
				this.phaseTimer = SPIKE_TRAP_RETRACTED_DURATION;
			}
		}

		super.update(dt, room);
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

		if (this.isWarning()) {
			this.peekSprite.render(context, x, y + 18);
			return;
		}

		if (this.isActive()) {
			this.spikeSprite.render(context, x, y + 4);
		}
	}
}

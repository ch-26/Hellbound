import { isAABBCollision } from "@lib/Collision.js";
import Sprite from "@lib/Sprite.js";
import {
	BOSS_LASER_DAMAGE,
	BOSS_LASER_DURATION,
	BOSS_LASER_WARNING,
	CANVAS_WIDTH,
	HUD_HEIGHT,
	ROOM_ROWS,
	TILE_SIZE,
} from "@src/config.js";
import { BossStateName } from "@src/enums.js";
import BossState from "./BossState.js";

/** @import Boss from "@src/entities/enemies/Boss.js" */

/**
 * @typedef {object} Beam
 * @property {number} x Center of the beam.
 * @property {Sprite} sprite The big or the small laser.
 */

const BEAM_TOP_BELOW_ANCHOR = 8; // Beams start just under his wing line.
const ROOM_BOTTOM = HUD_HEIGHT + (ROOM_ROWS - 1) * TILE_SIZE; // Top of the bottom wall.
const EDGE = 60; // Keep beams this far from the side walls.
const MIN_GAP = 120; // The two small beams of a double laser are at least this far apart.

/**
 * Phase 2 only. Either a single big laser aimed at the player, or a double
 * laser: two small beams, one on the player and one across the arena.
 * The beams blink faintly as a warning first, then fire and hurt.
 */
export default class BossLasersState extends BossState {
	/** @type {Beam[]} */
	beams = [];

	isFiring = false;

	flicker = 0;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Boss} boss Owning Boss.
	 */
	constructor(game, boss) {
		super(game, boss);
		this.top = boss.anchor.y + BEAM_TOP_BELOW_ANCHOR;
		const length = ROOM_BOTTOM - this.top;

		// The laser sheet is taller than the floor, so only use its top part.
		/**
		 * @param {Sprite} sprite Full-length beam.
		 * @returns {Sprite} The beam cut to the floor's height.
		 */
		const crop = (sprite) =>
			new Sprite(sprite.graphic, sprite.x, sprite.y, sprite.width, length);
		this.bigBeam = crop(boss.frames.lasers[0].sprite);
		this.smallBeam = crop(boss.frames.lasers[1].sprite);
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.isFiring = false;
		this.flicker = 0;
		this.beams = Math.random() < 0.5 ? this.singleLaser() : this.doubleLaser();

		this.timer.after(BOSS_LASER_WARNING, () => {
			this.isFiring = true;
			this.game.screenShake.start(BOSS_LASER_DURATION, 2);
			this.timer.after(BOSS_LASER_DURATION, () => {
				this.boss.stateMachine.change(BossStateName.Idle);
			});
		});
	}

	/** @returns {number} The player's x, kept away from the side walls. */
	getPlayerX() {
		const player = this.boss.currentRoom?.getPlayer();
		const x = player ? player.getCenter().x : CANVAS_WIDTH / 2;
		return Math.min(CANVAS_WIDTH - EDGE, Math.max(EDGE, x));
	}

	/** @returns {Beam[]} One big beam on the player. */
	singleLaser() {
		return [{ x: this.getPlayerX(), sprite: this.bigBeam }];
	}

	/**
	 * Two small beams: one on the player, one mirrored across the middle of
	 * the arena (or pushed further out if the player is near the middle).
	 *
	 * @returns {Beam[]} The two beams.
	 */
	doubleLaser() {
		const x = this.getPlayerX();
		let other = CANVAS_WIDTH - x;
		if (Math.abs(other - x) < MIN_GAP) {
			other = x < CANVAS_WIDTH / 2 ? x + MIN_GAP : x - MIN_GAP;
		}
		return [
			{ x, sprite: this.smallBeam },
			{ x: other, sprite: this.smallBeam },
		];
	}

	/**
	 * @param {Beam} beam A beam.
	 * @returns {CollisionRectangle} The area it hurts while firing.
	 */
	getBeamRect(beam) {
		return {
			x: beam.x - beam.sprite.width / 2,
			y: this.top,
			width: beam.sprite.width,
			height: beam.sprite.height,
		};
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.flicker += dt;

		const player = this.boss.currentRoom?.getPlayer();
		if (!this.isFiring || !player || player.isDead) {
			return;
		}

		for (const beam of this.beams) {
			if (isAABBCollision(this.getBeamRect(beam), player.getHitbox())) {
				player.takeDamage(BOSS_LASER_DAMAGE, this.boss.anchor);
			}
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		// Glowing eyes frame while he channels the lasers.
		this.boss.drawFrame(context, this.boss.frames.fireBreath2[1]);

		context.save();
		// Before firing, the beams blink faintly so they read as a warning.
		context.globalAlpha = this.isFiring
			? 1
			: 0.15 + 0.25 * Math.abs(Math.sin(this.flicker * 12));
		for (const beam of this.beams) {
			beam.sprite.render(
				context,
				Math.round(beam.x - beam.sprite.width / 2),
				this.top,
			);
		}
		context.restore();
	}
}

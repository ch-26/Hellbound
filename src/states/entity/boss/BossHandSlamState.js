import { isAABBCollision } from "@lib/Collision.js";
import { BOSS_SLAM_DAMAGE } from "@src/config.js";
import { BossStateName } from "@src/enums.js";
import BossState from "./BossState.js";

/** @import Boss from "@src/entities/enemies/Boss.js" */

/**
 * @typedef {object} SlamStep
 * @property {number} frame Which hand slam frame to show.
 * @property {number} time Seconds the step lasts (phase 1).
 * @property {"left" | "right"} [warn] Show a warning where that hand will land.
 * @property {"left" | "right"} [slam] That hand hits the floor at the start of
 *   the step and stays there, so its arm can be hit until the step ends.
 */

/**
 * The slam, step by step. The sheet has: 0/1 arms at his sides, 2/3 left or
 * right arm raised, 4/5 left or right hand slammed on the floor.
 *
 * @type {SlamStep[]}
 */
const STEPS = [
	{ frame: 0, time: 0.3 },
	{ frame: 2, time: 0.6, warn: "left" },
	{ frame: 4, time: 1.3, slam: "left" },
	{ frame: 1, time: 0.25 },
	{ frame: 3, time: 0.6, warn: "right" },
	{ frame: 5, time: 1.3, slam: "right" },
];

const PHASE_2_SPEED = 0.7; // Phase 2 steps take 70% as long.

// His arms while the hand is down, relative to his anchor (measured from the
// slam frames: x 33-75 px out from the middle, from his wing line to the hand).
const ARM = {
	left: { x: -75, y: 10, width: 42, height: 120 },
	right: { x: 33, y: 10, width: 42, height: 120 },
};

// Where each hand hits, relative to his anchor. The hands land 43-75 px to
// each side and about 129 px below the wing line; the zone is a bit wider
// than the hand, like a shockwave.
const ZONE = {
	left: { x: -100, y: 85, width: 80, height: 60 },
	right: { x: 20, y: 85, width: 80, height: 60 },
};

/**
 * Raises one arm and slams it down, then the other. A red patch on the floor
 * warns where each hand will land; standing there when it lands hurts. The
 * hand stays down for a moment, and that arm is the only place he can be hurt.
 */
export default class BossHandSlamState extends BossState {
	stepIndex = 0;

	stepTime = 0;

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.stepIndex = 0;
		this.stepTime = 0;
	}

	/** @returns {void} */
	exit() {
		// Interrupted (phase change or death) or finished: the arm is back up.
		this.boss.armHitbox = undefined;
		super.exit();
	}

	/** @returns {SlamStep} The step being played. */
	get step() {
		return STEPS[this.stepIndex];
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.stepTime += dt;

		const speed = this.boss.phase === 2 ? PHASE_2_SPEED : 1;
		if (this.stepTime < this.step.time * speed) {
			return;
		}

		this.stepTime = 0;
		this.stepIndex += 1;
		this.boss.armHitbox = undefined;

		if (this.stepIndex >= STEPS.length) {
			this.boss.stateMachine.change(BossStateName.Idle);
			return;
		}

		const hand = this.step.slam;
		if (hand) {
			this.slam(hand);
		}
	}

	/**
	 * @param {"left" | "right"} hand Which hand.
	 * @returns {CollisionRectangle} Where that hand hits, in canvas pixels.
	 */
	getZone(hand) {
		const zone = ZONE[hand];
		return {
			x: this.boss.anchor.x + zone.x,
			y: this.boss.anchor.y + zone.y,
			width: zone.width,
			height: zone.height,
		};
	}

	/**
	 * Shakes the screen and hurts the player if they're where the hand lands.
	 *
	 * @param {"left" | "right"} hand Which hand.
	 * @returns {void}
	 */
	slam(hand) {
		this.game.screenShake.start(0.25, 4);

		const arm = ARM[hand];
		this.boss.armHitbox = {
			x: this.boss.anchor.x + arm.x,
			y: this.boss.anchor.y + arm.y,
			width: arm.width,
			height: arm.height,
		};

		const player = this.boss.currentRoom?.getPlayer();
		const zone = this.getZone(hand);
		if (player && !player.isDead && isAABBCollision(zone, player.getHitbox())) {
			player.takeDamage(BOSS_SLAM_DAMAGE, this.boss.anchor);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const warn = this.step.warn;
		if (warn) {
			// A pulsing red patch where the hand will land.
			const zone = this.getZone(warn);
			context.save();
			context.globalAlpha = 0.25 + 0.2 * Math.sin(this.stepTime * 20);
			context.fillStyle = "#ff2a2a";
			context.beginPath();
			context.ellipse(
				zone.x + zone.width / 2,
				zone.y + zone.height / 2,
				zone.width / 2,
				zone.height / 2,
				0,
				0,
				Math.PI * 2,
			);
			context.fill();
			context.restore();
		}

		const frames =
			this.boss.phase === 1
				? this.boss.frames.handSlam1
				: this.boss.frames.handSlam2;
		this.boss.drawFrame(context, frames[this.step.frame]);
	}
}

import Animation from "@lib/Animation.js";
import { pickRandomElement } from "@lib/Random.js";
import { BOSS_ATTACK_DELAY } from "@src/config.js";
import { BossStateName } from "@src/enums.js";
import BossState from "./BossState.js";

/** @import Boss from "@src/entities/enemies/Boss.js" */
/** @import { BossFrame } from "@src/entities/enemies/Boss.js" */

const FRAME_TIME = 0.5;

/**
 * Breathes for a moment, then picks his next attack. Lasers only unlock in
 * phase 2, and he never uses the same attack twice in a row.
 */
export default class BossIdleState extends BossState {
	/** @type {Animation<BossFrame>[]} One idle animation per phase. */
	animations;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Boss} boss Owning Boss.
	 */
	constructor(game, boss) {
		super(game, boss);
		this.animations = [
			new Animation(boss.frames.idle1, FRAME_TIME),
			new Animation(boss.frames.idle2, FRAME_TIME),
		];
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.boss.isInvulnerable = false;
		this.timer.after(BOSS_ATTACK_DELAY[this.boss.phaseIndex], () =>
			this.chooseAttack(),
		);
	}

	/**
	 * Picks a random attack other than the last one and switches to it.
	 *
	 * @returns {void}
	 */
	chooseAttack() {
		/** @type {string[]} */
		const attacks = [BossStateName.FireBreath, BossStateName.HandSlam];
		if (this.boss.phase === 2) {
			attacks.push(BossStateName.Lasers);
		}

		const next = pickRandomElement(
			attacks.filter((attack) => attack !== this.boss.lastAttack),
		);
		this.boss.lastAttack = next;
		this.boss.stateMachine.change(next);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.animations[this.boss.phaseIndex].update(dt);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.boss.drawFrame(
			context,
			this.animations[this.boss.phaseIndex].getCurrentFrame(),
		);
	}
}

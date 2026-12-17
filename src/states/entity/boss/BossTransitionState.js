import Animation from "@lib/Animation.js";
import { BossStateName } from "@src/enums.js";
import BossState from "./BossState.js";

/** @import Boss from "@src/entities/enemies/Boss.js" */
/** @import { BossFrame } from "@src/entities/enemies/Boss.js" */

const FRAME_TIME = 0.22;

/**
 * At half health: his head bursts and comes back as a burning skull. He can't
 * be hurt while it plays, and comes out of it in phase 2.
 */
export default class BossTransitionState extends BossState {
	/** @type {Animation<BossFrame>} */
	animation;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Boss} boss Owning Boss.
	 */
	constructor(game, boss) {
		super(game, boss);
		this.animation = new Animation(boss.frames.transition, FRAME_TIME, 1);
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.boss.isInvulnerable = true;
		this.animation.refresh();
		this.game.screenShake.start(0.4, 3);

		const length = this.animation.frames.length * FRAME_TIME;
		this.timer.after(length + FRAME_TIME, () => {
			this.boss.phase = 2;
			this.boss.stateMachine.change(BossStateName.Idle);
		});
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.animation.update(dt);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.boss.drawFrame(context, this.animation.getCurrentFrame());
	}
}

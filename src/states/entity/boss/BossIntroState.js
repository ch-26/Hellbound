import Animation from "@lib/Animation.js";
import { BossStateName } from "@src/enums.js";
import BossState from "./BossState.js";

/** @import Boss from "@src/entities/enemies/Boss.js" */
/** @import { BossFrame } from "@src/entities/enemies/Boss.js" */

const FRAME_TIME = 0.6;
const HOLD_TIME = 0.5; // Seconds he stays on the last frame before attacking.

/**
 * Plays his opening: he rises out of his folded wings. He can't be hurt yet.
 */
export default class BossIntroState extends BossState {
	/** @type {Animation<BossFrame>} */
	animation;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Boss} boss Owning Boss.
	 */
	constructor(game, boss) {
		super(game, boss);
		this.animation = new Animation(boss.frames.opening, FRAME_TIME, 1);
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.boss.isInvulnerable = true;
		this.animation.refresh();
		this.timer.after(FRAME_TIME * 3 + HOLD_TIME, () => {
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

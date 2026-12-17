import Animation from "@lib/Animation.js";
import BossState from "./BossState.js";

/** @import Boss from "@src/entities/enemies/Boss.js" */
/** @import { BossFrame } from "@src/entities/enemies/Boss.js" */

const FRAME_TIME = 0.4;
const FADE_TIME = 1; // Seconds his body fades out after the last frame.

/**
 * His burning head goes out, then his body fades away. Once it's gone he is
 * removed, which drops his soul (Room) and gives the free pick (PlayState).
 */
export default class BossDyingState extends BossState {
	/** @type {Animation<BossFrame>} */
	animation;

	fade = 0;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Boss} boss Owning Boss.
	 */
	constructor(game, boss) {
		super(game, boss);
		this.animation = new Animation(boss.frames.death, FRAME_TIME, 1);
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.boss.isInvulnerable = true;
		this.animation.refresh();
		this.fade = 0;
		this.game.screenShake.start(0.6, 5);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.animation.update(dt);

		if (this.animation.isDone()) {
			this.fade += dt;
			if (this.fade >= FADE_TIME) {
				this.boss.isRemoved = true;
			}
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.save();
		context.globalAlpha = Math.max(0, 1 - this.fade / FADE_TIME);
		this.boss.drawFrame(context, this.animation.getCurrentFrame());
		context.restore();
	}
}

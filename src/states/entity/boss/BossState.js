import State from "@lib/State.js";
import Timer from "@lib/Timer.js";

/** @import Boss from "@src/entities/enemies/Boss.js" */

/**
 * Base state for all Boss states. Owns a per-state Timer that is cancelled
 * when the state exits, so a cancelled attack can't fire later.
 *
 * @template [Props=unknown] Transition data type.
 * @extends {State<Props>}
 */
export default class BossState extends State {
	/** @type {Timer} */
	timer = new Timer();

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Boss} boss Owning Boss.
	 */
	constructor(game, boss) {
		super(game);
		this.boss = boss;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.timer.update(dt);
	}

	/** @returns {void} */
	exit() {
		this.timer.cancelAll();
		super.exit();
	}
}

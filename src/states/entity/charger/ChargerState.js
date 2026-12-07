import State from "@lib/State.js";
import Timer from "@lib/Timer.js";

/**
 * Base state for all Charger states.
 * Owns a per-state Timer that automatically cancels on exit.
 *
 * @template [Props=unknown] Transition data type.
 * @extends {State<Props>}
 */
export default class ChargerState extends State {
	/** @type {Charger} */
	charger;

	/** @type {Timer} */
	timer = new Timer();

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Charger} charger Owning Charger enemy.
	 */
	constructor(game, charger) {
		super(game);
		this.charger = charger;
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

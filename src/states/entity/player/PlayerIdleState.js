import State from "@lib/State.js";
import { PlayerStateName } from "@src/enums.js";

/** @import Player from "@src/entities/Player.js" */

/**
 * Standing still. Moves to Walking when a WASD key is held.
 *
 * @extends {State<unknown>}
 */
export default class PlayerIdleState extends State {
	/**
	 * @param {GameServices} game Shared game services.
	 * @param {Player} player The player this state controls.
	 */
	constructor(game, player) {
		super(game);
		this.player = player;
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
	}

	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { x, y } = this.player.getMovementInput();
        this.player.setAnimation(`idle-${this.player.lookDirection}`);

		if (x !== 0 || y !== 0) {
			this.player.stateMachine.change(PlayerStateName.Walking);
		}
	}
}
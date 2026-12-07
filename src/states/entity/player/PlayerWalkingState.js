import State from "@lib/State.js";
import { Direction, PlayerStateName } from "@src/enums.js";

/** @import Player from "@src/entities/Player.js" */

/**
 * Moving with WASD. Back to Idle when every key is released.
 *
 * @extends {State<unknown>}
 */
export default class PlayerWalkingState extends State {
	/**
	 * @param {GameServices} game Shared game services.
	 * @param {Player} player The player this state controls.
	 */
	constructor(game, player) {
		super(game);
		this.player = player;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { player } = this;
		const { x, y } = player.getMovementInput();

		if (x === 0 && y === 0) {
			player.stateMachine.change(PlayerStateName.Idle);
			return;
		}

		// Face the way you're moving; horizontal wins on diagonals.
		if (x !== 0) {
			player.facing = x < 0 ? Direction.Left : Direction.Right;
		} else {
			player.facing = y < 0 ? Direction.Up : Direction.Down;
		}
		player.setAnimation(`walk-${player.lookDirection}`);

		// Normalise so diagonals aren't faster.
		const length = Math.hypot(x, y);
		player.moveWithCollision(
			(x / length) * player.speed * dt,
			(y / length) * player.speed * dt,
			player.room,
		);
	}
}

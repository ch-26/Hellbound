import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { DEBUG_TOGGLE_KEY } from "@src/config.js";
import Player from "@src/entities/Player.js";
import { StateName } from "@src/enums.js";
import Room from "@src/world/Room.js";

/**
 * Runs the game itself.
 *
 * @extends {State<unknown>}
 */
export default class PlayState extends State {
	/** @type {Room} */
	room = new Room();

	/** @type {Player} */
	player = new Player(this.game, this.room, 64, 120);

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.room = new Room();
		this.player = new Player(this.game, this.room, 64, 120);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { debug, input, stateMachine } = this.game;

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}

		// Placeholder until the game has a real way to end.
		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.GameOver);
		}

		this.player.update(dt);
		this.room.update(dt);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.room.render(context);
		this.player.render(context);
	}
}
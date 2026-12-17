import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { StateName } from "@src/enums.js";

/**
 * Shows that the player escaped, until they return to the title.
 *
 * @extends {State<unknown>}
 */
export default class VictoryState extends State {
	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		if (this.game.input.isKeyPressed(Input.KEYS.ENTER)) {
			this.game.stateMachine.change(StateName.TitleScreen);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		context.fillStyle = "#d8f1ff";
		context.textAlign = "center";
		context.font = "40px sans-serif";
		context.fillText("You escaped Hell!", CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
		context.font = "16px sans-serif";
		context.fillText(
			"Press Enter to return to the title",
			CANVAS_WIDTH / 2,
			CANVAS_HEIGHT - 40,
		);
	}
}

import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH, DEBUG_TOGGLE_KEY } from "@src/config.js";
import { ImageName, StateName } from "@src/enums.js";

// The player sheet is a grid of 32x32 cells.
const FRAME_SIZE = 32;

// How much bigger to draw the sprite, so it's easy to see while testing.
const SCALE = 3;

/**
 * Runs the game itself.
 *
 * @extends {State<unknown>}
 */
export default class PlayState extends State {
	/**
	 * Cuts the player sheet into frames once, when the state is created.
	 *
	 * @param {GameServices} game Shared game services.
	 */
	constructor(game) {
		super(game);

		// Grab the whole 320x320 sheet that assets.js loaded.
		const sheet = this.game.images.get(ImageName.Player);

		// Tell loadByConfig where each frame sits on the sheet (x, y in pixels).
		// Row 0 = idle facing down. Column 0, row 0 → x: 0, y: 0.
		/** @type {Record<string, Sprite[]>} */
		this.playerSprites = Sprite.loadByConfig(sheet, {
			idleDown: [{ x: 0, y: 0, width: FRAME_SIZE, height: FRAME_SIZE }],
		});
	}

	/**
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { debug, input, stateMachine } = this.game;

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}

		// Placeholder until the game has a real way to end.
		if (input.isKeyPressed(Input.KEYS.ENTER)) {
			stateMachine.change(StateName.GameOver);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const frame = this.playerSprites.idleDown[0];
		const size = FRAME_SIZE * SCALE;

		// Center the scaled frame on the canvas.
		frame.render(
			context,
			(CANVAS_WIDTH - size) / 2,
			(CANVAS_HEIGHT - size) / 2,
			SCALE,
		);
	}
}

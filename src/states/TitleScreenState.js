import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { ImageName, StateName } from "@src/enums.js";
import MenuBackdrop from "./MenuBackdrop.js";

const CENTER = CANVAS_WIDTH / 2;
const BUTTON_Y = [158, 248];
const BUTTON_X = CENTER - 100;

/** @extends {State<unknown>} */
export default class TitleScreenState extends State {
	backdrop = new MenuBackdrop(this.game);
	buttons = [14, 62].map(
		(y) =>
			new Sprite(this.game.images.get(ImageName.MenuButtons), 14, y, 100, 36),
	);
	time = 0;
	selected = 0;
	resting = false;
	mouse = { x: 0, y: 0 };

	/** @param {unknown} props */
	enter(props) {
		super.enter(props);
		this.selected = 0;
		this.resting = false;
		this.mouse = this.game.input.getMousePosition();
		// Discard clicks made during the previous game.
		this.game.input.isMouseButtonPressed(Input.MOUSE.LEFT);
	}

	/** @param {number} dt */
	update(dt) {
		const { input, stateMachine } = this.game;
		const keys = Input.KEYS;
		this.time += dt;
		const click = input.isMouseButtonPressed(Input.MOUSE.LEFT);
		const enter = input.isKeyPressed(keys.ENTER);
		const mouse = input.getMousePosition();
		const moved = mouse.x !== this.mouse.x || mouse.y !== this.mouse.y;
		this.mouse = mouse;
		if (this.resting) {
			if (enter || click || input.isKeyPressed(keys.ESCAPE)) {
				this.resting = false;
				this.selected = 0;
			}
			return;
		}

		const hovered = BUTTON_Y.findIndex(
			(y) =>
				mouse.x >= BUTTON_X &&
				mouse.x < BUTTON_X + 200 &&
				mouse.y >= y &&
				mouse.y < y + 72,
		);
		if ((moved || click) && hovered >= 0) this.selected = hovered;
		if (
			input.isKeyPressed(keys.ARROW_DOWN) ||
			input.isKeyPressed(keys.ARROW_UP) ||
			input.isKeyPressed(keys.W) ||
			input.isKeyPressed(keys.S)
		)
			this.selected = 1 - this.selected;

		if (
			input.isKeyPressed(keys.I) ||
			(click && Math.abs(mouse.x - CENTER) < 78 && Math.abs(mouse.y - 354) < 14)
		) {
			stateMachine.change(StateName.Instructions);
		} else if (enter || (click && hovered >= 0)) {
			if (this.selected === 0) stateMachine.change(StateName.Play);
			else this.resting = true;
		}
	}

	/** @param {CanvasRenderingContext2D} context */
	render(context) {
		context.save();
		this.backdrop.render(context, this.time);
		context.textAlign = "center";
		context.textBaseline = "middle";
		context.font = "bold 14px monospace";
		if (this.resting) {
			context.fillStyle = "#090710df";
			context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
			context.fillStyle = "#ffe3ab";
			context.fillText("Press Enter or click to return", CENTER, 220);
		} else {
			for (const [index, button] of this.buttons.entries()) {
				const y = BUTTON_Y[index];
				context.save();
				if (index === this.selected) {
					context.shadowColor = "#ff8b30";
					context.shadowBlur = 12 + Math.sin(this.time * 4) * 4;
					context.fillStyle = "#ffda78";
					const offset = Math.round(Math.sin(this.time * 4) * 3);
					for (const side of [-1, 1]) {
						for (let row = -4; row <= 4; row++) {
							const width = 2 * (5 - Math.abs(row));
							context.fillRect(
								CENTER + side * (120 + offset) - width / 2,
								y + 35 + row * 2,
								width,
								2,
							);
						}
					}
				} else context.globalAlpha = 0.78;
				button.render(context, BUTTON_X, y, 2);
				context.restore();
			}
			context.fillStyle = "#160d16cf";
			context.fillRect(0, 336, CANVAS_WIDTH, 48);
			context.fillStyle = "#ffdf9b";
			context.fillText("[I] Instructions", CENTER, 354);
			context.font = "12px monospace";
			context.fillStyle = "#ebc4af";
			context.fillText("W / S to select     Enter to confirm", CENTER, 373);
		}
		context.restore();
	}
}

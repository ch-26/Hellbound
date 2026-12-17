import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { CANVAS_WIDTH } from "@src/config.js";
import { StateName } from "@src/enums.js";
import MenuBackdrop from "./MenuBackdrop.js";

const CENTER = CANVAS_WIDTH / 2;
const CONTROLS = [
	["W A S D", "Move"],
	["Arrow keys", "Hold to slash in that direction"],
	["Space", "Hold to shoot after unlocking Fireball"],
	["Left click", "Choose an upgrade when you level up"],
];

/** @extends {State<unknown>} */
export default class InstructionsState extends State {
	backdrop = new MenuBackdrop(this.game);
	time = 0;

	/** @param {number} dt */
	update(dt) {
		this.time += dt;
		const { input, stateMachine } = this.game;
		if (
			input.isKeyPressed(Input.KEYS.ESCAPE) ||
			input.isMouseButtonPressed(Input.MOUSE.LEFT)
		) {
			stateMachine.change(StateName.TitleScreen);
		}
	}

	/** @param {CanvasRenderingContext2D} context */
	render(context) {
		this.backdrop.render(context, this.time, true);
		context.save();
		context.fillStyle = "#100c16ef";
		context.fillRect(46, 74, 548, 252);
		context.strokeStyle = "#b49541";
		context.strokeRect(48.5, 76.5, 543, 247);
		context.textAlign = "center";
		context.textBaseline = "middle";
		context.font = "bold 18px monospace";
		context.fillStyle = "#ffda78";
		context.fillText("HOW TO PLAY", CENTER, 101);

		for (const [index, [key, action]] of CONTROLS.entries()) {
			const y = 135 + index * 26;
			context.textAlign = "right";
			context.font = "bold 14px monospace";
			context.fillStyle = "#ffda78";
			context.fillText(key, 193, y);
			context.textAlign = "left";
			context.font = "14px monospace";
			context.fillStyle = "#fff0ce";
			context.fillText(action, 216, y);
		}

		context.fillStyle = "#896032";
		context.fillRect(88, 235, 464, 1);
		context.textAlign = "center";
		context.fillStyle = "#fff0ce";
		context.fillText("Defeat every enemy to unlock the doors.", CENTER, 258);
		context.fillStyle = "#98d0dc";
		context.fillText("Collect souls to level up.", CENTER, 281);
		context.fillStyle = "#fff0ce";
		context.fillText(
			"Clear two floors, defeat Satan and take the exit.",
			CENTER,
			304,
		);

		context.fillStyle = "#160d16dc";
		context.fillRect(0, 338, CANVAS_WIDTH, 46);
		context.font = "bold 14px monospace";
		context.fillStyle = "#ffdf9b";
		context.fillText("Esc or click to return to the menu", CENTER, 361);
		context.restore();
	}
}

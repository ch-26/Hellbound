import Sprite from "@lib/Sprite.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
import { ImageName } from "@src/enums.js";

const CENTER = CANVAS_WIDTH / 2;

export default class MenuBackdrop {
	/** @param {GameServices} game */
	constructor(game) {
		// The painted area is 512 square. Crop its center at double pixel size.
		this.background = new Sprite(
			game.images.get(ImageName.MenuBackground),
			96,
			176,
			320,
			192,
		);
		this.title = new Sprite(
			game.images.get(ImageName.MenuTitle),
			9,
			16,
			551,
			80,
		);
	}

	/**
	 * @param {CanvasRenderingContext2D} context
	 * @param {number} time
	 * @param {boolean} [compact]
	 */
	render(context, time, compact = false) {
		context.save();
		this.background.render(context, 0, 0, 2);
		const glow = context.createRadialGradient(CENTER, 82, 24, CENTER, 118, 378);
		glow.addColorStop(0, "#ffad59cc");
		glow.addColorStop(0.56, "#be341554");
		glow.addColorStop(1, "#080510f5");
		context.fillStyle = glow;
		context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

		// Keep the rising sparks behind the lettering and controls.
		for (let i = 0; i < 70; i++) {
			const y =
				CANVAS_HEIGHT - ((i * 83 + time * (13 + (i % 23))) % CANVAS_HEIGHT);
			const x = ((i * 137) % CANVAS_WIDTH) + 6 * Math.sin(i + time * 1.7);
			context.fillStyle = i % 3 ? "#ff753a" : "#ffd084";
			context.globalAlpha = Math.sin((Math.PI * y) / CANVAS_HEIGHT) * 0.8;
			context.fillRect(Math.round(x), Math.round(y), 2, 2 + (i % 3));
		}
		context.globalAlpha = 1;
		context.save();
		context.shadowColor = "#ffbc5a";
		context.shadowOffsetY = 2;
		if (compact) this.title.render(context, 182, 17, 0.5);
		else this.title.render(context, 45, 40);
		context.restore();

		context.restore();
	}
}

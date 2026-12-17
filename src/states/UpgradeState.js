import Input from "@lib/Input.js";
import { pickRandomElement } from "@lib/Random.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import {
	ABILITY_CARD_CHANCE,
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
} from "@src/config.js";
import { StateName } from "@src/enums.js";
import { ABILITY_CARDS, STAT_CARDS } from "@src/upgradeCards.js";

/** @import PlayState from "@src/states/PlayState.js" */

/**
 * @typedef {object} UpgradeProps
 * @property {PlayState} playState The frozen game, drawn behind the cards.
 * @property {number} level The level the player just reached.
 */

// The card images are 86x128, so draw them bigger to be easier to read.
const IMAGE_WIDTH = 86;
const IMAGE_HEIGHT = 128;
const CARD_SCALE = 1.5;
const HOVER_SCALE = 1.1; // How much bigger a card gets under the mouse.
const CARD_WIDTH = IMAGE_WIDTH * CARD_SCALE;
const CARD_HEIGHT = IMAGE_HEIGHT * CARD_SCALE;
const CARD_GAP = 40;
const CARDS_SHOWN = 3;
const CARDS_LEFT =
	(CANVAS_WIDTH - (CARDS_SHOWN * CARD_WIDTH + (CARDS_SHOWN - 1) * CARD_GAP)) /
	2;
const CARDS_TOP = (CANVAS_HEIGHT - CARD_HEIGHT) / 2;
const DESCRIPTION_HEIGHT = 54;
const DESCRIPTION_SLIDE_TIME = 0.15; // Seconds for the box to slide out.
const DESCRIPTION_FONT = "12px sans-serif";
const DESCRIPTION_LINE_HEIGHT = 15;

/**
 * @param {number} index Which card, counting from the left.
 * @returns {number} Left edge of that card in canvas pixels.
 */
function getCardLeft(index) {
	return CARDS_LEFT + index * (CARD_WIDTH + CARD_GAP);
}

/**
 * Freezes the game and shows 3 cards to pick from. Each card is a rare
 * ability card (ABILITY_CARD_CHANCE) or a common stat card, never the same
 * card twice.
 *
 * @extends {State<UpgradeProps>}
 */
export default class UpgradeState extends State {
	/** @type {UpgradeCard[]} */
	cards = [];

	/** @type {Sprite[]} */
	sprites = [];

	/** Which card the mouse is over, or -1 if none. */
	hovered = -1;

	/** Seconds the mouse has been over the current card, for the slide. */
	hoverTime = 0;

	/**
	 * @param {UpgradeProps} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);

		// Copies, so picked cards can be removed and the same card isn't shown twice.
		/** @type {UpgradeCard[]} */
		const statPool = [...STAT_CARDS];
		/** @type {UpgradeCard[]} */
		const abilityPool = [...ABILITY_CARDS];
		this.cards = [];

		// Each slot rolls on its own: ABILITY_CARD_CHANCE to be a rare ability
		// card, otherwise a stat card.
		while (this.cards.length < CARDS_SHOWN) {
			const rollsAbility = Math.random() < ABILITY_CARD_CHANCE;
			const pool =
				rollsAbility && abilityPool.length > 0 ? abilityPool : statPool;
			const card = pickRandomElement(pool);
			pool.splice(pool.indexOf(card), 1);
			this.cards.push(card);
		}

		this.sprites = this.cards.map(
			(card) =>
				new Sprite(
					this.game.images.get(card.image),
					0,
					0,
					IMAGE_WIDTH,
					IMAGE_HEIGHT,
				),
		);
		this.hovered = -1;

		// Throw away any click from before the cards showed up.
		this.game.input.isMouseButtonPressed(Input.MOUSE.LEFT);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		const { input, stateMachine } = this.game;
		const mouse = input.getMousePosition();

		const previous = this.hovered;
		this.hovered = this.cards.findIndex((_card, index) => {
			const left = getCardLeft(index);
			return (
				mouse.x >= left &&
				mouse.x <= left + CARD_WIDTH &&
				mouse.y >= CARDS_TOP &&
				mouse.y <= CARDS_TOP + CARD_HEIGHT
			);
		});

		// Moving onto a different card starts its slide over.
		this.hoverTime = this.hovered === previous ? this.hoverTime + dt : 0;

		// Clicking a card applies it and goes back to the game.
		if (this.hovered !== -1 && input.isMouseButtonPressed(Input.MOUSE.LEFT)) {
			const card = this.cards[this.hovered];
			this.activeProps.playState.player.applyUpgrade(card.type);
			stateMachine.change(StateName.Play, { resume: true });
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		// Draw the frozen game, then gray it out.
		this.activeProps.playState.render(context);
		context.save();
		context.globalAlpha = 0.7;
		context.fillStyle = "#505050";
		context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
		context.restore();

		// Drawn before the cards, so it looks like it slides out from under one.
		this.renderDescription(context);

		this.sprites.forEach((sprite, index) => {
			// The card under the mouse grows a little, around its middle.
			const scale =
				index === this.hovered ? CARD_SCALE * HOVER_SCALE : CARD_SCALE;
			const x = getCardLeft(index) + CARD_WIDTH / 2 - (IMAGE_WIDTH * scale) / 2;
			const y = CARDS_TOP + CARD_HEIGHT / 2 - (IMAGE_HEIGHT * scale) / 2;
			sprite.render(context, x, y, scale);
		});
	}

	/**
	 * Draws the hovered card's description in a box that slides down from
	 * behind the card.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderDescription(context) {
		if (this.hovered === -1) {
			return;
		}

		context.save();
		context.font = DESCRIPTION_FONT;
		const lines = wrapText(
			context,
			this.cards[this.hovered].description,
			CARD_WIDTH - 12,
		);
		// Tall enough for every line, so long descriptions still fit.
		const height = Math.max(
			DESCRIPTION_HEIGHT,
			lines.length * DESCRIPTION_LINE_HEIGHT + 12,
		);

		const progress = Math.min(1, this.hoverTime / DESCRIPTION_SLIDE_TIME);
		const left = getCardLeft(this.hovered);
		const cardBottom = CARDS_TOP + CARD_HEIGHT;
		// Starts hidden behind the card, ends a few pixels below the grown card.
		const hiddenTop = cardBottom - height;
		const shownTop = cardBottom + 12;
		const top = hiddenTop + (shownTop - hiddenTop) * progress;

		context.fillStyle = "#1b0f19";
		context.fillRect(left, top, CARD_WIDTH, height);
		context.strokeStyle = "#8a7a4a";
		context.strokeRect(left + 0.5, top + 0.5, CARD_WIDTH - 1, height - 1);

		context.fillStyle = "#f0e6d0";
		context.textAlign = "center";
		context.textBaseline = "top";
		lines.forEach((line, index) => {
			context.fillText(
				line,
				left + CARD_WIDTH / 2,
				top + 6 + index * DESCRIPTION_LINE_HEIGHT,
			);
		});
		context.restore();
	}
}

/**
 * Splits text into lines that each fit in maxWidth with the current font.
 *
 * @param {CanvasRenderingContext2D} context Context whose font is used to measure.
 * @param {string} text Text to split.
 * @param {number} maxWidth Widest a line can be, in pixels.
 * @returns {string[]} The lines.
 */
function wrapText(context, text, maxWidth) {
	/** @type {string[]} */
	const lines = [];
	let line = "";

	for (const word of text.split(" ")) {
		const next = line ? `${line} ${word}` : word;
		if (line && context.measureText(next).width > maxWidth) {
			lines.push(line);
			line = word;
		} else {
			line = next;
		}
	}
	if (line) {
		lines.push(line);
	}
	return lines;
}

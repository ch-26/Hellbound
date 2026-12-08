import Input from "@lib/Input.js";
import { pickRandomElement } from "@lib/Random.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import { CANVAS_HEIGHT, CANVAS_WIDTH } from "@src/config.js";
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

/**
 * @param {number} index Which card, counting from the left.
 * @returns {number} Left edge of that card in canvas pixels.
 */
function getCardLeft(index) {
	return CARDS_LEFT + index * (CARD_WIDTH + CARD_GAP);
}

/**
 * Freezes the game and shows 3 cards to pick from: stat cards on odd levels,
 * ability cards on even levels.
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

	/**
	 * @param {UpgradeProps} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);

		const pool = [...(props.level % 2 === 1 ? STAT_CARDS : ABILITY_CARDS)];
		this.cards = [];

		// Pick three different cards at random.
		while (this.cards.length < CARDS_SHOWN && pool.length > 0) {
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
	 * @param {number} _dt Elapsed seconds.
	 * @returns {void}
	 */
	update(_dt) {
		const { input, stateMachine } = this.game;
		const mouse = input.getMousePosition();

		this.hovered = this.cards.findIndex((_card, index) => {
			const left = getCardLeft(index);
			return (
				mouse.x >= left &&
				mouse.x <= left + CARD_WIDTH &&
				mouse.y >= CARDS_TOP &&
				mouse.y <= CARDS_TOP + CARD_HEIGHT
			);
		});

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

		this.sprites.forEach((sprite, index) => {
			// The card under the mouse grows a little, around its middle.
			const scale =
				index === this.hovered ? CARD_SCALE * HOVER_SCALE : CARD_SCALE;
			const x = getCardLeft(index) + CARD_WIDTH / 2 - (IMAGE_WIDTH * scale) / 2;
			const y = CARDS_TOP + CARD_HEIGHT / 2 - (IMAGE_HEIGHT * scale) / 2;
			sprite.render(context, x, y, scale);
		});
	}
}

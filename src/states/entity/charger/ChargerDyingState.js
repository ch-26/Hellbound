import Animation from "@lib/Animation.js";
import ChargerState from "./ChargerState.js";

/**
 * Plays the Charger's death animation and marks it for removal once complete.
 */
export default class ChargerDyingState extends ChargerState {
	static ANIMATION_INTERVAL = 0.12;

	/** @type {Record<"left" | "right", Animation<Sprite>>} */
	animations;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Charger} charger Owning Charger.
	 */
	constructor(game, charger) {
		super(game, charger);
		this.animations = {
			left: new Animation(
				charger.sprites.dyingLeft,
				ChargerDyingState.ANIMATION_INTERVAL,
				1,
			),
			right: new Animation(
				charger.sprites.dyingRight,
				ChargerDyingState.ANIMATION_INTERVAL,
				1,
			),
		};
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animations[this.charger.horizontalFacing].refresh();
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		const anim = this.animations[this.charger.horizontalFacing];
		anim.update(dt);

		if (anim.isDone()) {
			this.charger.isRemoved = true;
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const sprite =
			this.animations[this.charger.horizontalFacing].getCurrentFrame();
		this.charger.renderSprite(context, sprite);
	}
}

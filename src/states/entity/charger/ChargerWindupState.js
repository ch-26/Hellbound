import Animation from "@lib/Animation.js";
import { CHARGER_WINDUP_DURATION } from "@src/config.js";
import { ChargerStateName, Direction } from "@src/enums.js";
import ChargerState from "./ChargerState.js";

/**
 * Telegraphs the upcoming dash for 0.5 s before launching into Charging.
 *
 * @extends {ChargerState<{ direction?: Facing }>}
 */
export default class ChargerWindupState extends ChargerState {
	static ANIMATION_INTERVAL = 0.1;

	/** @type {Facing} */
	direction = Direction.Left;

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
				charger.sprites.windupLeft,
				ChargerWindupState.ANIMATION_INTERVAL,
			),
			right: new Animation(
				charger.sprites.windupRight,
				ChargerWindupState.ANIMATION_INTERVAL,
			),
		};
	}

	/**
	 * @param {{ direction?: Facing }} props Transition data containing the locked charge direction.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.direction = props.direction ?? Direction.Left;

		if (
			this.direction === Direction.Left ||
			this.direction === Direction.Right
		) {
			this.charger.facing = this.direction;
		}

		this.animations[this.charger.horizontalFacing].refresh();

		this.timer.after(CHARGER_WINDUP_DURATION, () => {
			this.charger.stateMachine.change(ChargerStateName.Charging, {
				direction: this.direction,
			});
		});
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.animations[this.charger.horizontalFacing].update(dt);
	}

	/**
	 * Draws the windup animation plus a subtle red telegraph outline.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const sprite =
			this.animations[this.charger.horizontalFacing].getCurrentFrame();
		this.charger.renderSprite(context, sprite);

		const hitbox = this.charger.getHitbox();
		context.save();
		context.strokeStyle = "rgba(255, 80, 50, 0.85)";
		context.lineWidth = 2;
		context.strokeRect(
			Math.round(hitbox.x) - 1,
			Math.round(hitbox.y) - 1,
			hitbox.width + 2,
			hitbox.height + 2,
		);
		context.restore();
	}
}

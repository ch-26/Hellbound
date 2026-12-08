import Animation from "@lib/Animation.js";
import { CHARGER_ALIGNMENT_TOLERANCE } from "@src/config.js";
import { ChargerStateName, Direction } from "@src/enums.js";
import ChargerState from "./ChargerState.js";

/**
 * Waits in place until the player lines up in the same row or column,
 * then locks onto that direction and transitions into Windup.
 */
export default class ChargerIdleState extends ChargerState {
	static ANIMATION_INTERVAL = 0.25;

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
				charger.sprites.idleLeft,
				ChargerIdleState.ANIMATION_INTERVAL,
			),
			right: new Animation(
				charger.sprites.idleRight,
				ChargerIdleState.ANIMATION_INTERVAL,
			),
		};
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.animations[this.charger.horizontalFacing].update(dt);

		const room = this.charger.currentRoom;
		if (!room) {
			return;
		}

		const player = room.getPlayer();
		if (player.isDead) {
			return;
		}

		const myCenter = this.charger.getCenter();
		const playerCenter = player.getCenter();
		const dx = playerCenter.x - myCenter.x;
		const dy = playerCenter.y - myCenter.y;

		// Trigger a charge when aligned horizontally (same row) or vertically (same column).
		if (Math.abs(dy) <= CHARGER_ALIGNMENT_TOLERANCE) {
			const direction = dx >= 0 ? Direction.Right : Direction.Left;
			this.charger.facing = direction;
			this.charger.stateMachine.change(ChargerStateName.Windup, { direction });
			return;
		}

		if (Math.abs(dx) <= CHARGER_ALIGNMENT_TOLERANCE) {
			const direction = dy >= 0 ? Direction.Down : Direction.Up;
			this.charger.stateMachine.change(ChargerStateName.Windup, { direction });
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

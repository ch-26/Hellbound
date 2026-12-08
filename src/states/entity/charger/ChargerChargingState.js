import { CHARGER_CHARGE_SPEED } from "@src/config.js";
import { ChargerStateName, Direction } from "@src/enums.js";
import ChargerState from "./ChargerState.js";

/**
 * Dashes at high speed in a straight line until colliding with a wall or rock,
 * which sends the Charger into Stunned.
 *
 * @extends {ChargerState<{ direction?: Facing }>}
 */
export default class ChargerChargingState extends ChargerState {
	/** @type {Facing} */
	direction = Direction.Left;

	/**
	 * @param {{ direction?: Facing }} props Transition data containing the dash direction.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.direction = props.direction ?? Direction.Left;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);

		const room = this.charger.currentRoom;
		if (!room) {
			return;
		}

		const step = CHARGER_CHARGE_SPEED * dt;
		let dx = 0;
		let dy = 0;

		if (this.direction === Direction.Left) {
			dx = -step;
		} else if (this.direction === Direction.Right) {
			dx = step;
		} else if (this.direction === Direction.Up) {
			dy = -step;
		} else {
			dy = step;
		}

		const hitWall = this.charger.moveWithCollision(dx, dy, room);

		if (hitWall) {
			this.charger.stateMachine.change(ChargerStateName.Stunned);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const sprite =
			this.charger.horizontalFacing === "right"
				? this.charger.sprites.chargeRight
				: this.charger.sprites.chargeLeft;

		this.charger.renderSprite(context, sprite);
	}
}

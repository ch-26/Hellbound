import { CHARGER_STUN_DURATION } from "@src/config.js";
import { ChargerStateName } from "@src/enums.js";
import ChargerState from "./ChargerState.js";

/**
 * Dazed in place for 1.5 s after slamming into a wall or rock, then returns to Idle.
 */
export default class ChargerStunnedState extends ChargerState {
	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);

		this.timer.after(CHARGER_STUN_DURATION, () => {
			this.charger.stateMachine.change(ChargerStateName.Idle);
		});
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const sprite =
			this.charger.horizontalFacing === "right"
				? this.charger.sprites.stunnedRight
				: this.charger.sprites.stunnedLeft;

		this.charger.renderSprite(context, sprite);
	}
}

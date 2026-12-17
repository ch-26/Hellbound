import StateMachine from "@lib/StateMachine.js";
import {
	CHARGER_DAMAGE,
	CHARGER_HEALTH,
	CHARGER_SOUL_VALUE,
} from "@src/config.js";
import Enemy from "@src/entities/enemies/Enemy.js";
import { ChargerStateName, ImageName } from "@src/enums.js";
import ChargerChargingState from "@src/states/entity/charger/ChargerChargingState.js";
import ChargerDyingState from "@src/states/entity/charger/ChargerDyingState.js";
import ChargerIdleState from "@src/states/entity/charger/ChargerIdleState.js";
import ChargerStunnedState from "@src/states/entity/charger/ChargerStunnedState.js";
import ChargerWindupState from "@src/states/entity/charger/ChargerWindupState.js";

/**
 * Enemy driven by a 5-state machine: Idle -> Windup -> Charging -> Stunned -> Idle,
 * transitioning to Dying from any state when health reaches 0.
 */
export default class Charger extends Enemy {
	/** @type {StateMachine} */
	stateMachine = new StateMachine();

	/** @type {RoomContext | undefined} */
	currentRoom;

	/**
	 * Sliced sprites shared by all Charger states.
	 *
	 * @type {{
	 *   idleLeft: Sprite[];
	 *   idleRight: Sprite[];
	 *   windupLeft: Sprite[];
	 *   windupRight: Sprite[];
	 *   chargeLeft: Sprite;
	 *   chargeRight: Sprite;
	 *   stunnedLeft: Sprite;
	 *   stunnedRight: Sprite;
	 *   dyingLeft: Sprite[];
	 *   dyingRight: Sprite[];
	 * }}
	 */
	sprites;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial x position in pixels.
	 * @param {number} y Initial y position in pixels.
	 * @param {number} [floorIndex] Zero-based floor for sprite selection.
	 */
	constructor(services, x, y, floorIndex = 0) {
		super(services, x, y, CHARGER_HEALTH, CHARGER_DAMAGE, CHARGER_SOUL_VALUE);
		const alternate = floorIndex === 1;
		const sheet = alternate
			? ImageName.LargeSkullCharger
			: ImageName.SmallSkullCharger;
		/** @param {number} row Sheet row.
		 * @param {number} count Number of frames.
		 * @param {number} [start] Starting column.
		 */
		const frames = (row, count, start = 0) =>
			this.loadSpriteRow(sheet, row, start, count, alternate ? 48 : 32);

		this.sprites = {
			idleLeft: frames(1, alternate ? 4 : 2),
			idleRight: frames(3, alternate ? 4 : 2),
			windupLeft: frames(4, 4),
			windupRight: frames(7, 4),
			chargeLeft: frames(5, 1)[0],
			chargeRight: frames(8, 1)[0],
			stunnedLeft: frames(6, 1)[0],
			stunnedRight: frames(9, 1)[0],
			dyingLeft: alternate ? frames(10, 3) : frames(0, 3, 4),
			dyingRight: alternate ? frames(11, 3) : frames(1, 3, 4),
		};

		this.stateMachine.add(
			ChargerStateName.Idle,
			new ChargerIdleState(services, this),
		);
		this.stateMachine.add(
			ChargerStateName.Windup,
			new ChargerWindupState(services, this),
		);
		this.stateMachine.add(
			ChargerStateName.Charging,
			new ChargerChargingState(services, this),
		);
		this.stateMachine.add(
			ChargerStateName.Stunned,
			new ChargerStunnedState(services, this),
		);
		this.stateMachine.add(
			ChargerStateName.Dying,
			new ChargerDyingState(services, this),
		);

		this.stateMachine.change(ChargerStateName.Idle);
	}

	/** @returns {void} */
	onDeath() {
		this.isDying = true;
		this.knockbackTimer = 0;
		this.stateMachine.change(ChargerStateName.Dying);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		this.currentRoom = room;

		if (this.isDying) {
			super.update(dt, room);
			this.stateMachine.update(dt);
			return;
		}

		if (this.updateBase(dt, room)) {
			return;
		}

		this.stateMachine.update(dt);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.stateMachine.render(context);
		this.renderHealthBar(context);
	}
}

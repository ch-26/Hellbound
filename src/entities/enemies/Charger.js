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
	 */
	constructor(services, x, y) {
		super(services, x, y, CHARGER_HEALTH, CHARGER_DAMAGE, CHARGER_SOUL_VALUE);

		this.sprites = {
			idleLeft: this.loadSpriteRow(ImageName.SmallSkullCharger, 1, 0, 2),
			idleRight: this.loadSpriteRow(ImageName.SmallSkullCharger, 3, 0, 2),
			windupLeft: this.loadSpriteRow(ImageName.SmallSkullCharger, 4, 0, 4),
			windupRight: this.loadSpriteRow(ImageName.SmallSkullCharger, 7, 0, 4),
			chargeLeft: this.loadSpriteRow(ImageName.SmallSkullCharger, 5, 0, 1)[0],
			chargeRight: this.loadSpriteRow(ImageName.SmallSkullCharger, 8, 0, 1)[0],
			stunnedLeft: this.loadSpriteRow(ImageName.SmallSkullCharger, 6, 0, 1)[0],
			stunnedRight: this.loadSpriteRow(ImageName.SmallSkullCharger, 9, 0, 1)[0],
			dyingLeft: this.loadSpriteRow(ImageName.SmallSkullCharger, 0, 4, 3),
			dyingRight: this.loadSpriteRow(ImageName.SmallSkullCharger, 1, 4, 3),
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

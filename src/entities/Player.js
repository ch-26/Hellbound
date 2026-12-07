import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import StateMachine from "@lib/StateMachine.js";
import {  ImageName, PlayerStateName } from "@src/enums.js";
import PlayerIdleState from "@src/states/entity/player/PlayerIdleState.js";
import PlayerWalkingState from "@src/states/entity/player/PlayerWalkingState.js";
import Entity from "./Entity.js";

/** @import Vector from "@lib/Vector.js" */
/** @import Room from "@src/world/Room.js" */

const FRAME_SIZE = 32;
const INVINCIBLE_DURATION = 1;

/**
 * Builds frame rectangles for one row of the sheet.
 *
 * @param {number} row Sheet row.
 * @param {number} count Number of frames from the left.
 * @returns {SpriteFrameDefinition[]} Frame rectangles.
 */
function sheetRow(row, count) {
	return Array.from({ length: count }, (_, column) => ({
		x: column * FRAME_SIZE,
		y: row * FRAME_SIZE,
		width: FRAME_SIZE,
		height: FRAME_SIZE,
	}));
}

const SPRITE_CONFIG = {
	"idle-down": sheetRow(0, 1),
	"walk-down": sheetRow(1, 4),
	"idle-up": sheetRow(2, 1),
	"walk-up": sheetRow(3, 4),
	"idle-left": sheetRow(4, 1),
	"walk-left": sheetRow(5, 4),
	"idle-right": sheetRow(6, 1),
	"walk-right": sheetRow(7, 4),
};

/**
 * The player character, controlled with WASD.
 */
export default class Player extends Entity {
	/**
	 * @param {GameServices} services Shared game services.
	 * @param {Room} room Room the player starts in.
	 * @param {number} x Starting x.
	 * @param {number} y Starting y.
	 */
	constructor(services, room, x, y) {
		super(services, x, y, FRAME_SIZE, FRAME_SIZE, 6, {
			offsetX: 9,
			offsetY: 16,
			width: 14,
			height: 12,
		});

		this.room = room;
		this.speed = 100; // Pixels per second.
		this.invincibleTimer = 0;

		const sprites = Sprite.loadByConfig(
			services.images.get(ImageName.Player),
			SPRITE_CONFIG,
		);

		/** @type {Record<string, Animation<Sprite>>} */
		this.animations = {};
		for (const [name, frames] of Object.entries(sprites)) {
			this.animations[name] = new Animation(frames, 0.15);
		}
		this.currentAnimation = this.animations["idle-down"];

		this.stateMachine = new StateMachine();
		this.stateMachine.add(
			PlayerStateName.Idle,
			new PlayerIdleState(services, this),
		);
		this.stateMachine.add(
			PlayerStateName.Walking,
			new PlayerWalkingState(services, this),
		);
		this.stateMachine.change(PlayerStateName.Idle);
	}

	/**
	 * Reads WASD as a direction, each axis -1, 0 or 1.
	 *
	 * @returns {{ x: number; y: number }} Raw movement input.
	 */
	getMovementInput() {
		const { input } = this.services;
		let x = 0;
		let y = 0;

		if (input.isKeyHeld("A")) x -= 1;
		if (input.isKeyHeld("D")) x += 1;
		if (input.isKeyHeld("W")) y -= 1;
		if (input.isKeyHeld("S")) y += 1;

		return { x, y };
	}

	/**
	 * Switches to an animation like "walk-left", restarting it only if it changed.
	 *
	 * @param {string} name Animation name.
	 * @returns {void}
	 */
	setAnimation(name) {
		const next = this.animations[name];
		if (next !== this.currentAnimation) {
			this.currentAnimation = next;
			this.currentAnimation.refresh();
		}
	}

	/**
	 * Loses health unless still invincible from the last hit.
	 *
	 * @param {number} amount Health to lose.
	 * @param {Vector} [sourcePosition] Where the hit came from.
	 * @returns {void}
	 */
	takeDamage(amount, sourcePosition) {
		if (this.invincibleTimer > 0) {
			return;
		}

		super.takeDamage(amount, sourcePosition);
		this.invincibleTimer = INVINCIBLE_DURATION;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt, this.room);
		this.stateMachine.update(dt);
		this.currentAnimation.update(dt);
		this.invincibleTimer = Math.max(0, this.invincibleTimer - dt);
		// Later: sword attack goes here (arrow keys + cooldown), not in a state.
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		// Flicker while invincible: skip every other tenth of a second.
		if (this.invincibleTimer > 0 && Math.floor(this.invincibleTimer * 10) % 2) {
			return;
		}

		this.currentAnimation
			.getCurrentFrame()
			.render(context, Math.floor(this.position.x), Math.floor(this.position.y));

		if (this.services.debug.isVisible) {
			const { x, y, width, height } = this.getHitbox();
			context.strokeStyle = "lime";
			context.strokeRect(x + 0.5, y + 0.5, width - 1, height - 1);
		}
	}
}
import Animation from "@lib/Animation.js";
import { pickRandomElement } from "@lib/Random.js";
import Sprite from "@lib/Sprite.js";
import StateMachine from "@lib/StateMachine.js";
import { UPGRADE_BONUS } from "@src/config.js";
import {
	ImageName,
	PlayerStateName,
	SoundName,
	UpgradeType,
} from "@src/enums.js";
import SwordSlash from "@src/objects/SwordSlash.js";
import PlayerIdleState from "@src/states/entity/player/PlayerIdleState.js";
import PlayerWalkingState from "@src/states/entity/player/PlayerWalkingState.js";
import Entity from "./Entity.js";

/** @import Vector from "@lib/Vector.js" */
/** @import Room from "@src/world/Room.js" */

const FRAME_SIZE = 32;
const INVINCIBLE_DURATION = 1;

const SLASH_COOLDOWN = 0.45; // Seconds between swings.
const SLASH_DAMAGE = 1;
const BASE_SPEED = 100; // Pixels per second.
const SLASH_SOUNDS = [SoundName.Slash1, SoundName.Slash2];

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
		super(services, x, y, FRAME_SIZE, FRAME_SIZE, 3, {
			offsetX: 9,
			offsetY: 16,
			width: 14,
			height: 12,
		});

		this.room = room;

		this.speed = BASE_SPEED;
		this.damage = SLASH_DAMAGE;

		// How many times each upgrade has been picked. Every pick adds
		// UPGRADE_BONUS of the base value, so they add up (20%, 40%, 60%...).
		this.speedUps = 0;
		this.attackUps = 0;

		/** Hits the player can take before health starts going down. */
		this.shield = 0;

		this.invincibleTimer = 0;

		this.slashCooldown = 0;
		this.slash = undefined;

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
	 * Reads the arrow keys as a swing direction.
	 *
	 * @returns {Facing | undefined} Direction to slash, or undefined if no arrow is held.
	 */
	getAttackInput() {
		const { input } = this.services;

		if (input.isKeyHeld("ArrowUp")) return "up";
		if (input.isKeyHeld("ArrowDown")) return "down";
		if (input.isKeyHeld("ArrowLeft")) return "left";
		if (input.isKeyHeld("ArrowRight")) return "right";
		return undefined;
	}

	/**
	 * Where the player looks: the swing direction while slashing, otherwise where he walks.
	 *
	 * @returns {Facing} Direction for picking the animation.
	 */
	get lookDirection() {
		return this.slash ? this.slash.direction : this.facing;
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
	 * Applies a card the player picked.
	 *
	 * @param {string | undefined} type Which upgrade it is (see UpgradeType).
	 * @returns {void}
	 */
	applyUpgrade(type) {
		switch (type) {
			case UpgradeType.Health:
				// Gives back one heart, but never goes above the max.
				this.heal(1);
				break;
			case UpgradeType.Defense:
				this.shield += 1;
				break;
			case UpgradeType.Attack:
				this.attackUps += 1;
				this.damage = SLASH_DAMAGE * (1 + UPGRADE_BONUS * this.attackUps);
				break;
			case UpgradeType.Speed:
				this.speedUps += 1;
				this.speed = BASE_SPEED * (1 + UPGRADE_BONUS * this.speedUps);
				break;
		}
	}

	/**
	 * Loses a shield, or health once none are left, unless still invincible
	 * from the last hit.
	 *
	 * @param {number} amount Health to lose.
	 * @param {Vector} [sourcePosition] Where the hit came from.
	 * @returns {void}
	 */
	takeDamage(amount, sourcePosition) {
		if (this.invincibleTimer > 0) {
			return;
		}

		if (this.shield > 0) {
			this.shield -= 1;
		} else {
			super.takeDamage(amount, sourcePosition);
		}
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

		this.slashCooldown = Math.max(0, this.slashCooldown - dt);

		const attackDirection = this.getAttackInput();

		if (attackDirection && this.slashCooldown === 0) {
			this.services.sounds.play(pickRandomElement(SLASH_SOUNDS));
			this.slash = new SwordSlash(
				this.services,
				this,
				attackDirection,
				this.damage,
			);
			this.slashCooldown = SLASH_COOLDOWN;
		}

		if (this.slash) {
			this.slash.update(dt, this.room);
			if (this.slash.isDone) {
				this.slash = undefined;
			}
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const x = Math.floor(this.position.x);
		const y = Math.floor(this.position.y);

		// Flicker while invincible: skip the body every other tenth of a second.
		const hidden =
			this.invincibleTimer > 0 && Math.floor(this.invincibleTimer * 10) % 2;
		// Slashing up: the sword is behind him, so draw it first.
		const slashBehind = this.slash?.direction === "up";
		if (slashBehind) {
			this.slash?.render(context);
		}

		if (!hidden) {
			this.currentAnimation.getCurrentFrame().render(context, x, y);
		}

		if (!slashBehind) {
			this.slash?.render(context);
		}

		// Cooldown bar under the feet: fills back up as the sword recharges.
		if (this.slashCooldown > 0) {
			const filled = 16 * (1 - this.slashCooldown / SLASH_COOLDOWN);
			context.fillStyle = "#3a3a3a";
			context.fillRect(x + 8, y + 30, 16, 2);
			context.fillStyle = "#ffffff";
			context.fillRect(x + 8, y + 30, filled, 2);
		}
	}
}

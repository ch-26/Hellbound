import Sprite from "@lib/Sprite.js";
import StateMachine from "@lib/StateMachine.js";
import Vector from "@lib/Vector.js";
import { BOSS_SHEETS } from "@src/bossFrames.js";
import { BOSS_HEALTH, CANVAS_WIDTH } from "@src/config.js";
import Enemy from "@src/entities/enemies/Enemy.js";
import { BossStateName } from "@src/enums.js";
import BossDyingState from "@src/states/entity/boss/BossDyingState.js";
import BossFireBreathState from "@src/states/entity/boss/BossFireBreathState.js";
import BossHandSlamState from "@src/states/entity/boss/BossHandSlamState.js";
import BossIdleState from "@src/states/entity/boss/BossIdleState.js";
import BossIntroState from "@src/states/entity/boss/BossIntroState.js";
import BossLasersState from "@src/states/entity/boss/BossLasersState.js";
import BossTransitionState from "@src/states/entity/boss/BossTransitionState.js";

/**
 * @typedef {object} BossFrame
 * @property {Sprite} sprite The frame's picture.
 * @property {number} offsetX Where its left edge goes, relative to the anchor.
 * @property {number} offsetY Where its top edge goes, relative to the anchor.
 */

// The part of him that can be hit: his body, from the anchor up, plus a strip
// below it so the player's sword and fireballs can reach him from the floor.
const HITBOX_HALF_WIDTH = 60;
const HITBOX_ABOVE = 100;
const HITBOX_BELOW = 16;

const HEALTH_BAR_WIDTH = 300;
const HEALTH_BAR_HEIGHT = 8;
const HEALTH_BAR_TOP = 362;

/**
 * Satan, the boss at the end of the floor. He stays in place at the top of
 * the arena and attacks with fire breath, hand slams and (in phase 2) lasers.
 * He can only be hurt by hitting his arm while a slammed hand is on the
 * floor. Below half health he changes into his burning-head second phase.
 *
 * Driven by an entity state machine:
 * Intro -> Idle -> (FireBreath | HandSlam | Lasers) -> Idle ...
 * Idle or an attack -> Transition (at half health) -> Idle in phase 2,
 * and any state -> Dying when health reaches 0.
 */
export default class Boss extends Enemy {
	/** @type {StateMachine} */
	stateMachine = new StateMachine();

	/** 1 until he drops below half health, then 2. */
	phase = 1;

	/** True during the intro, the phase change and dying: hits do nothing. */
	isInvulnerable = true;

	/**
	 * @type {CollisionRectangle | undefined} While a slammed hand is on the
	 * floor, that arm. It's the only part of him that can be hurt.
	 */
	armHitbox;

	/** @type {string | undefined} The last attack, so he doesn't repeat it. */
	lastAttack;

	/** @type {RoomContext | undefined} */
	currentRoom;

	/** @type {Record<string, BossFrame[]>} */
	frames = {};

	/**
	 * @param {GameServices} services Shared game services.
	 * @param {number} anchorX Where the middle of his wing base goes, in canvas pixels.
	 * @param {number} anchorY Where his wing base goes, in canvas pixels.
	 */
	constructor(services, anchorX, anchorY) {
		super(
			services,
			anchorX - HITBOX_HALF_WIDTH,
			anchorY - HITBOX_ABOVE,
			BOSS_HEALTH,
			0, // He never moves into the player, so no contact damage.
			1,
			{
				offsetX: 0,
				offsetY: 0,
				width: HITBOX_HALF_WIDTH * 2,
				height: HITBOX_ABOVE + HITBOX_BELOW,
			},
		);

		this.anchor = new Vector(anchorX, anchorY);

		for (const [name, { image, frames }] of Object.entries(BOSS_SHEETS)) {
			const sheet = services.images.get(image);
			this.frames[name] = frames.map((frame) => ({
				sprite: new Sprite(sheet, frame.x, frame.y, frame.width, frame.height),
				offsetX: frame.offsetX,
				offsetY: frame.offsetY,
			}));
		}

		this.stateMachine.add(
			BossStateName.Intro,
			new BossIntroState(services, this),
		);
		this.stateMachine.add(
			BossStateName.Idle,
			new BossIdleState(services, this),
		);
		this.stateMachine.add(
			BossStateName.FireBreath,
			new BossFireBreathState(services, this),
		);
		this.stateMachine.add(
			BossStateName.HandSlam,
			new BossHandSlamState(services, this),
		);
		this.stateMachine.add(
			BossStateName.Lasers,
			new BossLasersState(services, this),
		);
		this.stateMachine.add(
			BossStateName.Transition,
			new BossTransitionState(services, this),
		);
		this.stateMachine.add(
			BossStateName.Dying,
			new BossDyingState(services, this),
		);

		this.stateMachine.change(BossStateName.Intro);
	}

	/**
	 * Index into per-phase settings like BOSS_ATTACK_DELAY: 0 in phase 1, 1 in phase 2.
	 *
	 * @returns {number} 0 or 1.
	 */
	get phaseIndex() {
		return this.phase - 1;
	}

	/**
	 * Where his soul drops when he dies: on the floor in front of him, since
	 * the player can't walk behind the wing line.
	 *
	 * @returns {Vector} Point in canvas pixels.
	 */
	getCenter() {
		return new Vector(this.anchor.x, this.anchor.y + 40);
	}

	/**
	 * His arm while a slammed hand is down, otherwise his body. Hits on his
	 * body are blocked (fireballs stop on him) but do no damage.
	 *
	 * @param {number} [x] Unused: he never moves.
	 * @param {number} [y] Unused: he never moves.
	 * @returns {CollisionRectangle} The area attacks hit.
	 */
	getHitbox(x, y) {
		return this.armHitbox ?? super.getHitbox(x, y);
	}

	/**
	 * Only takes damage on his slammed-down arm, never gets knocked back, and
	 * starts the phase change once his health drops to half.
	 *
	 * @param {number} amount Damage amount.
	 * @param {Vector} [sourcePosition] Where the hit came from.
	 * @returns {void}
	 */
	takeDamage(amount, sourcePosition) {
		if (this.isInvulnerable || !this.armHitbox) {
			return;
		}

		super.takeDamage(amount, sourcePosition);
		this.knockbackTimer = 0;

		if (
			this.phase === 1 &&
			!this.isDying &&
			this.health <= this.maxHealth / 2
		) {
			this.stateMachine.change(BossStateName.Transition);
		}
	}

	/** @returns {void} */
	onDeath() {
		this.isDying = true;
		this.knockbackTimer = 0;
		this.stateMachine.change(BossStateName.Dying);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		this.currentRoom = room;
		// Only the shared timers (hit flash): he doesn't move or get knocked back.
		super.update(dt, room);
		this.stateMachine.update(dt);
	}

	/**
	 * Draws one of his frames at the anchor, flashing white when hit.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {BossFrame} frame Frame to draw.
	 * @returns {void}
	 */
	drawFrame(context, frame) {
		context.save();
		if (this.flashTimer > 0) {
			context.filter = "brightness(2)";
		}
		frame.sprite.render(
			context,
			Math.round(this.anchor.x + frame.offsetX),
			Math.round(this.anchor.y + frame.offsetY),
		);
		context.restore();
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.stateMachine.render(context);
		this.renderHealthBar(context);
	}

	/**
	 * Draws his name and a big health bar along the bottom of the screen.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderHealthBar(context) {
		const left = (CANVAS_WIDTH - HEALTH_BAR_WIDTH) / 2;
		const ratio = Math.max(0, this.health / this.maxHealth);

		context.save();
		context.fillStyle = "#1b0f19";
		context.fillRect(
			left - 2,
			HEALTH_BAR_TOP - 2,
			HEALTH_BAR_WIDTH + 4,
			HEALTH_BAR_HEIGHT + 4,
		);
		context.fillStyle = this.phase === 1 ? "#b3262a" : "#ff7a1a";
		context.fillRect(
			left,
			HEALTH_BAR_TOP,
			Math.round(HEALTH_BAR_WIDTH * ratio),
			HEALTH_BAR_HEIGHT,
		);

		context.font = "12px sans-serif";
		context.fillStyle = "#ffffff";
		context.textAlign = "right";
		context.textBaseline = "middle";
		context.fillText("SATAN", left - 8, HEALTH_BAR_TOP + HEALTH_BAR_HEIGHT / 2);
		context.restore();
	}
}

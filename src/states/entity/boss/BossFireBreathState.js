import Animation from "@lib/Animation.js";
import {
	BOSS_FIREBALL_COUNT,
	BOSS_FIREBALL_SPEED,
	BOSS_FIREBALL_SPREAD,
} from "@src/config.js";
import { BossStateName, ProjectileOwner } from "@src/enums.js";
import Projectile from "@src/objects/Projectile.js";
import BossState from "./BossState.js";

/** @import Boss from "@src/entities/enemies/Boss.js" */
/** @import { BossFrame } from "@src/entities/enemies/Boss.js" */

const FRAME_TIME = 0.25;
const RECOVER_TIME = 0.35; // Seconds after breathing before going back to idle.

// Fireballs start just below his wing line, so they don't spawn inside the
// solid tiles he stands on.
const SPAWN_BELOW_ANCHOR = 18;

/**
 * Opens his mouth, then breathes a fan of fireballs at the player:
 * 3 in phase 1, 5 faster ones in phase 2.
 */
export default class BossFireBreathState extends BossState {
	/** @type {Animation<BossFrame>[]} One fire breath animation per phase. */
	animations;

	/**
	 * @param {GameServices} game Browser and game services.
	 * @param {Boss} boss Owning Boss.
	 */
	constructor(game, boss) {
		super(game, boss);
		this.animations = [
			new Animation(boss.frames.fireBreath1, FRAME_TIME, 1),
			new Animation(boss.frames.fireBreath2, FRAME_TIME, 1),
		];
		this.fireballSprites = boss.frames.fireball.map((frame) => frame.sprite);
	}

	/** @returns {Animation<BossFrame>} This phase's animation. */
	get animation() {
		return this.animations[this.boss.phaseIndex];
	}

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.animation.refresh();

		const breathTime = this.animation.frames.length * FRAME_TIME;
		this.timer.after(breathTime, () => {
			this.breathe();
			this.timer.after(RECOVER_TIME, () => {
				this.boss.stateMachine.change(BossStateName.Idle);
			});
		});
	}

	/**
	 * Fires the fan of fireballs, centered on the player.
	 *
	 * @returns {void}
	 */
	breathe() {
		const room = this.boss.currentRoom;
		if (!room) {
			return;
		}

		const x = this.boss.anchor.x;
		const y = this.boss.anchor.y + SPAWN_BELOW_ANCHOR;
		const target = room.getPlayer().getCenter();
		const aim = Math.atan2(target.y - y, target.x - x);
		const count = BOSS_FIREBALL_COUNT[this.boss.phaseIndex];
		const speed = BOSS_FIREBALL_SPEED[this.boss.phaseIndex];

		for (let i = 0; i < count; i++) {
			const angle = aim + (i - (count - 1) / 2) * BOSS_FIREBALL_SPREAD;
			room.spawnProjectile(
				new Projectile({
					x,
					y,
					vx: Math.cos(angle) * speed,
					vy: Math.sin(angle) * speed,
					damage: 1,
					owner: ProjectileOwner.Enemy,
					size: 12,
					sprites: this.fireballSprites,
				}),
			);
		}
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		super.update(dt);
		this.animation.update(dt);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.boss.drawFrame(context, this.animation.getCurrentFrame());
	}
}

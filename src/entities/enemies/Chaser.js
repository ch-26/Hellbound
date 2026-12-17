import Animation from "@lib/Animation.js";
import {
	CHASER_DAMAGE,
	CHASER_HEALTH,
	CHASER_REPATH_INTERVAL,
	CHASER_SOUL_VALUE,
	CHASER_SPEED,
} from "@src/config.js";
import Enemy from "@src/entities/enemies/Enemy.js";
import { Direction, ImageName } from "@src/enums.js";
import { findPath } from "@src/services/Pathfinder.js";

/**
 * Melee enemy that uses grid pathfinding to route around rocks and hazards
 * toward the player, re-routing whenever the player moves.
 */
export default class Chaser extends Enemy {
	static WALK_ANIM_INTERVAL = 0.14;
	static DEATH_ANIM_INTERVAL = 0.12;
	static WAYPOINT_ARRIVAL_RADIUS = 4;

	/** @type {GridCell[]} */
	path = [];

	/** @type {number} */
	repathTimer = 0;

	/** @type {GridCell | null} */
	lastPlayerCell = null;

	/** @type {Record<"left" | "right", Animation<Sprite>>} */
	walkAnimations;

	/** @type {Record<"left" | "right", Animation<Sprite>>} */
	deathAnimations;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Initial x position in pixels.
	 * @param {number} y Initial y position in pixels.
	 * @param {number} [floorIndex] Zero-based floor for sprite selection.
	 */
	constructor(services, x, y, floorIndex = 0) {
		super(services, x, y, CHASER_HEALTH, CHASER_DAMAGE, CHASER_SOUL_VALUE);
		const alternate = floorIndex === 1;
		const sheet = alternate
			? ImageName.FallenAngelChaser
			: ImageName.DemonChaser;
		this.artOverhang = alternate ? 16 : 0;
		/** @param {number} row Sheet row.
		 * @param {number} count Number of frames.
		 * @param {number} [start] Starting column.
		 */
		const frames = (row, count, start = 0) =>
			this.loadSpriteRow(
				sheet,
				row,
				start,
				count,
				alternate ? 32 : 32,
				32 + this.artOverhang,
			);

		this.walkAnimations = {
			left: new Animation(
				frames(1, alternate ? 2 : 4),
				Chaser.WALK_ANIM_INTERVAL,
			),
			right: new Animation(
				frames(3, alternate ? 2 : 4),
				Chaser.WALK_ANIM_INTERVAL,
			),
		};

		this.deathAnimations = {
			left: new Animation(frames(6, 3), Chaser.DEATH_ANIM_INTERVAL, 1),
			right: new Animation(frames(7, 3), Chaser.DEATH_ANIM_INTERVAL, 1),
		};
	}

	/** @returns {void} */
	onDeath() {
		super.onDeath();
		this.deathAnimations[this.horizontalFacing].refresh();
	}

	/**
	 * Recomputes a path when needed and walks toward the next waypoint.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		if (this.updateBase(dt, room)) {
			if (this.isDying) {
				this.deathAnimations[this.horizontalFacing].update(dt);
			}
			return;
		}

		const player = room.getPlayer();
		if (player.isDead) {
			return;
		}

		const myCenter = this.getCenter();
		const playerCenter = player.getCenter();
		const myCell = room.worldToGrid(myCenter.x, myCenter.y);
		const playerCell = room.worldToGrid(playerCenter.x, playerCenter.y);

		const playerMovedCells =
			!this.lastPlayerCell ||
			this.lastPlayerCell.col !== playerCell.col ||
			this.lastPlayerCell.row !== playerCell.row;

		this.repathTimer -= dt;
		if (playerMovedCells || this.repathTimer <= 0) {
			this.path = findPath(room, myCell, playerCell);
			this.lastPlayerCell = playerCell;
			this.repathTimer = CHASER_REPATH_INTERVAL;
		}

		const targetPoint = this.getNextTargetPoint(room, playerCenter);
		this.moveToward(targetPoint.x, targetPoint.y, dt, room);
		this.walkAnimations[this.horizontalFacing].update(dt);
	}

	/**
	 * Picks the center of the next path waypoint, or the player's exact position
	 * once on the same tile.
	 *
	 * @param {RoomContext} room Active room.
	 * @param {Vector} playerCenter Player center in pixels.
	 * @returns {Vector} Target world point to steer toward.
	 */
	getNextTargetPoint(room, playerCenter) {
		const myCenter = this.getCenter();

		while (this.path.length > 0) {
			const waypoint = room.gridToWorldCenter(
				this.path[0].col,
				this.path[0].row,
			);
			const distance = Math.hypot(
				waypoint.x - myCenter.x,
				waypoint.y - myCenter.y,
			);

			if (distance <= Chaser.WAYPOINT_ARRIVAL_RADIUS) {
				this.path.shift();
				continue;
			}

			return waypoint;
		}

		return playerCenter;
	}

	/**
	 * Steps toward a world coordinate using wall-sliding collision.
	 *
	 * @param {number} targetX Target x in pixels.
	 * @param {number} targetY Target y in pixels.
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	moveToward(targetX, targetY, dt, room) {
		const center = this.getCenter();
		const dx = targetX - center.x;
		const dy = targetY - center.y;
		const distance = Math.hypot(dx, dy);

		if (distance < 0.5) {
			return;
		}

		const step = Math.min(CHASER_SPEED * dt, distance);
		const moveX = (dx / distance) * step;
		const moveY = (dy / distance) * step;

		if (Math.abs(moveX) > 0.1) {
			this.facing = moveX > 0 ? Direction.Right : Direction.Left;
		}

		this.moveWithCollision(moveX, moveY, room);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const side = this.horizontalFacing;
		const sprite = this.isDying
			? this.deathAnimations[side].getCurrentFrame()
			: this.walkAnimations[side].getCurrentFrame();

		this.renderSprite(context, sprite);
		this.renderHealthBar(context);
	}
}

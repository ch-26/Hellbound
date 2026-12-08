import Animation from "@lib/Animation.js";
import { isAABBCollision } from "@lib/Collision.js";
import Sprite from "@lib/Sprite.js";
import { ImageName } from "@src/enums.js";

/** @import Player from "@src/entities/Player.js" */

const FRAME_SIZE = 32;
const FRAME_DURATION = 0.035; //the slash lasts 0.21 s.
const SLASH_SCALE = 1.2; // How much bigger to draw the crescent.

// Crescent frames: player sheet row 1, columns 4–9. Drawn as a slash to the right.
const SLASH_FRAMES = Array.from({ length: 6 }, (_, i) => ({
	x: (4 + i) * FRAME_SIZE,
	y: FRAME_SIZE,
	width: FRAME_SIZE,
	height: FRAME_SIZE,
}));

/** Which way each direction points, as an x/y step. */
const STEP = {
	up: { x: 0, y: -1 },
	down: { x: 0, y: 1 },
	left: { x: -1, y: 0 },
	right: { x: 1, y: 0 },
};

/** How much to rotate the right-facing sprite for each direction. */
const ROTATION = {
	up: -Math.PI / 2,
	down: Math.PI / 2,
	left: Math.PI,
	right: 0,
};

const REACH = 20; // Pixels from the player's middle to the slash's middle.
const ARC_LENGTH = 32 * SLASH_SCALE; // Width of the arc, across the swing.
const ARC_DEPTH = 24 * SLASH_SCALE; // How far forward the arc reaches.

const SWORD_FRAME = { x: 4 * FRAME_SIZE, y: 0, width: FRAME_SIZE, height: FRAME_SIZE };
const GRIP = { x: 16, y: 26 }; // Where the hand holds the sword, inside its 32x32 cell.
const HAND = { x: 16, y: 18 }; // Where the hand is, inside the player's 32x32 frame.
const SWING_ARC = 2; // Radians the blade sweeps through (~115°).
const SLASH_DURATION = SLASH_FRAMES.length * FRAME_DURATION;

/**
 * One sword swing. Follows the player, damages each enemy it touches once,
 * and is done when its animation ends.
 */
export default class SwordSlash {
	/** @type {Set<DamageableEntity>} */
	alreadyHit = new Set();

	isDone = false;

    elapsed = 0;

	/**
	 * @param {GameServices} services Shared game services.
	 * @param {Player} player Who is swinging.
	 * @param {Facing} direction Which arrow key was pressed.
	 * @param {number} damage Damage dealt to each enemy hit.
	 */
	constructor(services, player, direction, damage) {
		this.player = player;
		this.direction = direction;
		this.damage = damage;

		const { slash, sword } = Sprite.loadByConfig(
			services.images.get(ImageName.Player),
			{ slash: SLASH_FRAMES, sword: [SWORD_FRAME] },
		);
		this.sword = sword[0];
		this.animation = new Animation(slash, FRAME_DURATION, 1); // Play once.
	}

	/**
	 * The slash's middle point: in front of the player, in the swing direction.
	 *
	 * @returns {{ x: number; y: number }} Center in canvas pixels.
	 */
	getCenter() {
		const step = STEP[this.direction];
		return {
			x: this.player.position.x + FRAME_SIZE / 2 + step.x * REACH,
			y: this.player.position.y + FRAME_SIZE / 2 + step.y * REACH,
		};
	}

	/**
	 * The area that deals damage.
	 *
	 * @returns {CollisionRectangle} Damage box in canvas pixels.
	 */
	getHitbox() {
		const center = this.getCenter();
		const sideways = this.direction === "left" || this.direction === "right";
		const width = sideways ? ARC_DEPTH : ARC_LENGTH;
		const height = sideways ? ARC_LENGTH : ARC_DEPTH;

		return {
			x: center.x - width / 2,
			y: center.y - height / 2,
			width,
			height,
		};
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Room whose enemies can be hit.
	 * @returns {void}
	 */
	update(dt, room) {
        this.elapsed += dt;
		this.animation.update(dt);

		if (this.animation.isDone()) {
			this.isDone = true;
			return;
		}

		const hitbox = this.getHitbox();
		for (const enemy of room.getEntities()) {
			if (enemy.isDead || this.alreadyHit.has(enemy)) {
				continue;
			}

			if (isAABBCollision(hitbox, enemy.getHitbox())) {
				// Passing where the hit came from lets enemies knock themselves back.
				enemy.takeDamage(this.damage, this.player.getCenter());
				this.alreadyHit.add(enemy);
			}
		}
	}

	/**
	 * Draws the crescent, rotated to face the swing direction.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
        this.renderSword(context);
		const center = this.getCenter();

		context.save();
		context.translate(Math.floor(center.x), Math.floor(center.y));
		context.rotate(ROTATION[this.direction]);
		this.animation
			.getCurrentFrame()
			.render(context, -FRAME_SIZE / 2, -FRAME_SIZE / 2, SLASH_SCALE);
		context.restore();
	}

    	/**
	 * Draws the sword rotating around its grip, sweeping across the swing direction.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderSword(context) {
		const progress = Math.min(this.elapsed / SLASH_DURATION, 1); // 0 → 1
		const sweep = (progress - 0.5) * SWING_ARC; // -1 → +1 radians
		// The sprite points up, which is -90°, so add 90° to aim it at ROTATION.
		const angle = ROTATION[this.direction] + Math.PI / 2 + sweep;

		context.save();
		context.translate(
			Math.floor(this.player.position.x + HAND.x),
			Math.floor(this.player.position.y + HAND.y),
		);
		context.rotate(angle);
		this.sword.render(context, -GRIP.x, -GRIP.y);
		context.restore();
	}
}
import Animation from "@lib/Animation.js";
import { isAABBCollision } from "@lib/Collision.js";
import Sprite from "@lib/Sprite.js";
import { ImageName } from "@src/enums.js";

/** @import Player from "@src/entities/Player.js" */

/**
 * A black copy of the player sheet for the Demonic Arm sword, made the first
 * time it is needed.
 *
 * @type {HTMLCanvasElement | undefined}
 */
let darkSheet;

/**
 * Returns the black copy of the sheet a sprite comes from, making it once.
 * Painting black with "source-atop" only covers pixels that are already drawn,
 * so the shapes stay the same and only the colour changes.
 *
 * @param {Sprite} sprite Any sprite from the player sheet.
 * @returns {HTMLCanvasElement} The black sheet.
 */
function getDarkSheet(sprite) {
	if (!darkSheet) {
		const image = sprite.graphic.image;
		darkSheet = document.createElement("canvas");
		darkSheet.width = image.width;
		darkSheet.height = image.height;
		const context = /** @type {CanvasRenderingContext2D} */ (
			darkSheet.getContext("2d")
		);
		context.drawImage(image, 0, 0);
		context.globalCompositeOperation = "source-atop";
		context.fillStyle = "#0a0408";
		context.fillRect(0, 0, image.width, image.height);
	}
	return darkSheet;
}

const FRAME_SIZE = 32;
const FRAME_DURATION = 0.035; //the slash lasts 0.21 s.
const SLASH_SCALE = 1.2; // How much bigger to draw the crescent.

// Crescent frames: player sheet row 1, columns 4â€“9. Drawn as a slash to the right.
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

const SWORD_FRAME = {
	x: 4 * FRAME_SIZE,
	y: 0,
	width: FRAME_SIZE,
	height: FRAME_SIZE,
};
const GRIP = { x: 16, y: 26 }; // Where the hand holds the sword, inside its 32x32 cell.
const HAND = { x: 16, y: 18 }; // Where the hand is, inside the player's 32x32 frame.
const SWING_ARC = 2; // Radians the blade sweeps through (~115Â°).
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
	 * @param {number} [size=1] How big the sword and slash are (1 = normal).
	 * @param {boolean} [dark=false] Draw them black (Demonic Arm).
	 */
	constructor(services, player, direction, damage, size = 1, dark = false) {
		this.player = player;
		this.direction = direction;
		this.damage = damage;
		this.size = size;
		this.dark = dark;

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
			x: this.player.position.x + FRAME_SIZE / 2 + step.x * REACH * this.size,
			y: this.player.position.y + FRAME_SIZE / 2 + step.y * REACH * this.size,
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
		const length = ARC_LENGTH * this.size;
		const depth = ARC_DEPTH * this.size;
		const width = sideways ? depth : length;
		const height = sideways ? length : depth;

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
				room.hitEnemy(enemy, this.damage, this.player.getCenter());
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
		context.scale(this.size, this.size);
		this.drawSprite(
			context,
			this.animation.getCurrentFrame(),
			-FRAME_SIZE / 2,
			-FRAME_SIZE / 2,
			SLASH_SCALE,
		);
		context.restore();
	}

	/**
	 * Draws a sprite normally, or from the black sheet when the sword is dark.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Sprite} sprite Sprite to draw.
	 * @param {number} x Left edge.
	 * @param {number} y Top edge.
	 * @param {number} [scale=1] Draw scale.
	 * @returns {void}
	 */
	drawSprite(context, sprite, x, y, scale = 1) {
		if (!this.dark) {
			sprite.render(context, x, y, scale);
			return;
		}

		context.drawImage(
			getDarkSheet(sprite),
			sprite.x,
			sprite.y,
			sprite.width,
			sprite.height,
			x,
			y,
			sprite.width * scale,
			sprite.height * scale,
		);
	}

	/**
	 * Draws the sword rotating around its grip, sweeping across the swing direction.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderSword(context) {
		const progress = Math.min(this.elapsed / SLASH_DURATION, 1); // 0 â†’ 1
		const sweep = (progress - 0.5) * SWING_ARC; // -1 â†’ +1 radians
		// The sprite points up, which is -90Â°, so add 90Â° to aim it at ROTATION.
		const angle = ROTATION[this.direction] + Math.PI / 2 + sweep;

		context.save();
		context.translate(
			Math.floor(this.player.position.x + HAND.x),
			Math.floor(this.player.position.y + HAND.y),
		);
		context.rotate(angle);
		context.scale(this.size, this.size);
		this.drawSprite(context, this.sword, -GRIP.x, -GRIP.y);
		context.restore();
	}
}

import Animation from "@lib/Animation.js";
import Sprite from "@lib/Sprite.js";
import {
	FIRE_JET_ACTIVE_DURATION,
	FIRE_JET_DAMAGE,
	FIRE_JET_IDLE_DURATION,
	FIRE_JET_MAX_TILES,
	FIRE_JET_WARNING_DURATION,
	TILE_SIZE,
} from "@src/config.js";
import { Direction, ImageName, SoundName } from "@src/enums.js";
import Hazard from "@src/objects/hazards/Hazard.js";
import { cutSprite, LAVA_CRACKS } from "@src/world/tilesets.js";

/**
 * Rotation angles for the ImpShooter flame sprite (which faces left by default)
 * so the bright flame head points in the jet's direction.
 */
const FLAME_ROTATION = {
	[Direction.Left]: 0,
	[Direction.Right]: Math.PI,
	[Direction.Up]: Math.PI / 2,
	[Direction.Down]: -Math.PI / 2,
};

/** Grid step per cardinal direction. */
const DIRECTION_STEP = {
	[Direction.Left]: { col: -1, row: 0 },
	[Direction.Right]: { col: 1, row: 0 },
	[Direction.Up]: { col: 0, row: -1 },
	[Direction.Down]: { col: 0, row: 1 },
};

/**
 * Directional flame emitter that shoots a flame stream up to FIRE_JET_MAX_TILES
 * tiles in one direction (stopped by walls or pillars) and hurts both the player
 * and enemies.
 */
export default class FireJet extends Hazard {
	hitSound = SoundName.BurnHurt;

	static FLAME_ANIM_INTERVAL = 0.08;

	/** @type {Facing} */
	direction;

	/** @type {Sprite} */
	emitterSprite;

	/** @type {Animation<Sprite>} */
	flameAnimation;

	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {number} x Top-left x position of the emitter tile in pixels.
	 * @param {number} y Top-left y position of the emitter tile in pixels.
	 * @param {Facing} direction Cardinal direction the flame shoots.
	 * @param {number} [initialDelay=0] Optional offset in seconds to stagger jets.
	 * @param {Tileset} [tileset=LAVA_CRACKS] Look of the floor it's on.
	 */
	constructor(
		services,
		x,
		y,
		direction,
		initialDelay = 0,
		tileset = LAVA_CRACKS,
	) {
		super(services, x, y, FIRE_JET_DAMAGE, {
			idle: FIRE_JET_IDLE_DURATION,
			warning: FIRE_JET_WARNING_DURATION,
			active: FIRE_JET_ACTIVE_DURATION,
			initialDelay,
		});
		this.direction = direction;

		// A short stone pedestal from the floor's tileset is the emitter block.
		this.emitterSprite = cutSprite(services, tileset, tileset.jetBase);

		// 4-frame animated flame sliced from ImpShooter row 0, columns 5-8.
		const flameSheet = services.images.get(ImageName.ImpShooter);
		/** @type {Sprite[]} */
		const flameFrames = [];
		for (let i = 0; i < 4; i++) {
			flameFrames.push(
				new Sprite(flameSheet, (5 + i) * TILE_SIZE, 0, TILE_SIZE, TILE_SIZE),
			);
		}
		this.flameAnimation = new Animation(
			flameFrames,
			FireJet.FLAME_ANIM_INTERVAL,
		);
	}

	/**
	 * Computes the clear tiles in front of the emitter that the flame reaches
	 * before hitting a wall or pillar.
	 *
	 * @param {RoomContext} room Active room.
	 * @returns {GridCell[]} Ordered list of tiles covered by the flame stream.
	 */
	getFlameTiles(room) {
		const origin = room.worldToGrid(
			this.position.x + this.width / 2,
			this.position.y + this.height / 2,
		);
		const step = DIRECTION_STEP[this.direction];

		/** @type {GridCell[]} */
		const tiles = [];
		for (let i = 1; i <= FIRE_JET_MAX_TILES; i++) {
			const col = origin.col + step.col * i;
			const row = origin.row + step.row * i;

			if (room.isSolidTile(col, row)) {
				break;
			}
			tiles.push({ col, row });
		}

		return tiles;
	}

	/**
	 * Returns one inset damage box per tile covered by the active flame stream.
	 *
	 * @param {RoomContext} room Active room.
	 * @returns {CollisionRectangle[]} Active flame hitboxes.
	 */
	getDamageRects(room) {
		if (!this.isActive) {
			return [];
		}

		const pad = 5;
		return this.getFlameTiles(room).map((cell) => ({
			x: room.offsetX + cell.col * room.tileSize + pad,
			y: room.offsetY + cell.row * room.tileSize + pad,
			width: room.tileSize - pad * 2,
			height: room.tileSize - pad * 2,
		}));
	}

	/**
	 * Marks the emitter tile and any warning/active flame tiles as hazardous
	 * so Chasers route around active fire jets.
	 *
	 * @param {number} col Grid column.
	 * @param {number} row Grid row.
	 * @param {RoomContext} room Active room.
	 * @returns {boolean} True if this tile is covered by the jet or its flame.
	 */
	coversTile(col, row, room) {
		if (super.coversTile(col, row, room)) {
			return true;
		}

		if (this.isIdle) {
			return false;
		}

		return this.getFlameTiles(room).some(
			(tile) => tile.col === col && tile.row === row,
		);
	}

	/**
	 * Advances the flame animation and delegates phase timing + damage to Hazard.
	 *
	 * @param {number} dt Elapsed seconds.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	update(dt, room) {
		this.flameAnimation.update(dt);
		super.update(dt, room);
	}

	/**
	 * Draws one rotated flame sprite centered at (centerX, centerY).
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {number} centerX Center x in pixels.
	 * @param {number} centerY Center y in pixels.
	 * @param {number} [scale=1] Sprite scale factor.
	 * @returns {void}
	 */
	renderFlameAt(context, centerX, centerY, scale = 1) {
		const sprite = this.flameAnimation.getCurrentFrame();
		const halfW = (sprite.width * scale) / 2;
		const halfH = (sprite.height * scale) / 2;

		context.save();
		context.translate(Math.round(centerX), Math.round(centerY));
		context.rotate(FLAME_ROTATION[this.direction]);
		sprite.render(context, -halfW, -halfH, scale);
		context.restore();
	}

	/**
	 * Draws the stone emitter pedestal, a small telegraph spark during warning,
	 * and the full directional flame stream during active.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {RoomContext} room Active room.
	 * @returns {void}
	 */
	render(context, room) {
		const x = Math.round(this.position.x);
		const y = Math.round(this.position.y);

		this.emitterSprite.render(context, x, y);

		if (this.isWarning) {
			const step = DIRECTION_STEP[this.direction];
			this.renderFlameAt(
				context,
				x + TILE_SIZE / 2 + step.col * 10,
				y + TILE_SIZE / 2 + step.row * 10,
				0.7,
			);
			return;
		}

		if (!this.isActive) {
			return;
		}

		for (const cell of this.getFlameTiles(room)) {
			const center = room.gridToWorldCenter(cell.col, cell.row);
			this.renderFlameAt(context, center.x, center.y, 1.15);
		}
	}
}

import Vector from "@lib/Vector.js";
import { HUD_HEIGHT, ROOM_COLUMNS, ROOM_ROWS, TILE_SIZE } from "@src/config.js";

// # wall, R rock, L lava, . floor. 20 columns x 11 rows.
const TEST_LAYOUT = [
	"####################",
	"#..................#",
	"#..R...........R...#",
	"#..................#",
	"#.......RR.....LL..#",
	"#.......RR.....LL..#",
	"#..................#",
	"#..R...........R...#",
	"#..................#",
	"#..................#",
	"####################",
];

/** @type {Record<string, string>} */
const TILE_COLORS = {
	"#": "#4a1c1c",
	R: "#6b5a55",
	L: "#d9581a",
	".": "#2a0f0f",
};

/**
 * One room of a floor: a tile grid plus the entities and projectiles inside it.
 *
 * @implements {RoomContext}
 */
export default class Room {
	columns = ROOM_COLUMNS;
	rows = ROOM_ROWS;
	tileSize = TILE_SIZE;
	offsetX = 0;
	offsetY = HUD_HEIGHT;

	/** @type {DamageableEntity | undefined} */
	player;

	/** @type {DamageableEntity[]} */
	entities = [];

	/** @type {ProjectileLike[]} */
	projectiles = [];

	/**
	 * @param {readonly string[]} [layout=TEST_LAYOUT] Rows of tile characters.
	 */
	constructor(layout = TEST_LAYOUT) {
		this.layout = layout;
	}

	/**
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether the tile blocks movement (outside the grid counts as solid).
	 */
	isSolidTile(col, row) {
		const tile = this.layout[row]?.[col];
		return tile === undefined || tile === "#" || tile === "R";
	}

	/**
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether the tile is lava.
	 */
	isHazardTile(col, row) {
		return this.layout[row]?.[col] === "L";
	}

	/**
	 * @param {CollisionRectangle} rect Rectangle in canvas pixels.
	 * @returns {boolean} Whether it overlaps any wall or rock.
	 */
	isRectBlocked(rect) {
		const topLeft = this.worldToGrid(rect.x, rect.y);
		const bottomRight = this.worldToGrid(
			rect.x + rect.width - 1,
			rect.y + rect.height - 1,
		);

		for (let row = topLeft.row; row <= bottomRight.row; row++) {
			for (let col = topLeft.col; col <= bottomRight.col; col++) {
				if (this.isSolidTile(col, row)) {
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * @param {number} x Canvas x.
	 * @param {number} y Canvas y.
	 * @returns {GridCell} Tile containing that point.
	 */
	worldToGrid(x, y) {
		return {
			col: Math.floor((x - this.offsetX) / this.tileSize),
			row: Math.floor((y - this.offsetY) / this.tileSize),
		};
	}

	/**
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {Vector} Center of that tile in canvas pixels.
	 */
	gridToWorldCenter(col, row) {
		return new Vector(
			this.offsetX + col * this.tileSize + this.tileSize / 2,
			this.offsetY + row * this.tileSize + this.tileSize / 2,
		);
	}

	/**
	 * @param {ProjectileLike} projectile Projectile to add.
	 * @returns {void}
	 */
	spawnProjectile(projectile) {
		this.projectiles.push(projectile);
	}

	/** @returns {DamageableEntity} The player in this room. */
	getPlayer() {
		if (!this.player) {
			throw new Error("Room has no player yet.");
		}
		return this.player;
	}

	/** @returns {readonly DamageableEntity[]} Enemies in this room. */
	getEntities() {
		return this.entities;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		for (const entity of this.entities) {
			entity.update(dt, this);
		}
		this.entities = this.entities.filter((e) => !e.isRemoved);

		for (const projectile of this.projectiles) {
			projectile.update(dt, this);
		}
		this.projectiles = this.projectiles.filter((p) => !p.isRemoved);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.layout.forEach((line, row) => {
			[...line].forEach((tile, col) => {
				context.fillStyle = TILE_COLORS[tile];
				context.fillRect(
					this.offsetX + col * this.tileSize,
					this.offsetY + row * this.tileSize,
					this.tileSize,
					this.tileSize,
				);
			});
		});

		for (const entity of this.entities) {
			entity.render(context);
		}

		for (const projectile of this.projectiles) {
			projectile.render(context);
		}
	}
}

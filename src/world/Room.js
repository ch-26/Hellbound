import Sprite from "@lib/Sprite.js";
import Vector from "@lib/Vector.js";
import { HUD_HEIGHT, ROOM_COLUMNS, ROOM_ROWS, TILE_SIZE } from "@src/config.js";
import Enemy from "@src/entities/enemies/Enemy.js";
import { Direction, ImageName } from "@src/enums.js";
import FireJet from "@src/objects/hazards/FireJet.js";
import LavaTile from "@src/objects/hazards/LavaTile.js";
import SpikeTrap from "@src/objects/hazards/SpikeTrap.js";
import Soul from "@src/objects/Soul.js";
import { DEMO_LAYOUT } from "./layouts.js";

/** @import Entity from "@src/entities/Entity.js" */
/** @import Hazard from "@src/objects/hazards/Hazard.js" */

/** Layout symbols that spawn a directional FireJet. */
/** @type {Record<string, Facing>} */
const FIRE_JET_DIRECTIONS = {
	"^": Direction.Up,
	v: Direction.Down,
	"<": Direction.Left,
	">": Direction.Right,
};

/** Tiles you can't walk through that stand on floor. */
const OBSTACLES = new Set(["I", "H"]);

/**
 * The border tiles that open up for a door on each side. The room is an even
 * number of tiles wide, so the middle of the top and bottom is two tiles.
 *
 * @type {Record<Facing, readonly GridCell[]>}
 */
const DOOR_TILES = {
	up: [
		{ col: 9, row: 0 },
		{ col: 10, row: 0 },
	],
	down: [
		{ col: 9, row: ROOM_ROWS - 1 },
		{ col: 10, row: ROOM_ROWS - 1 },
	],
	left: [{ col: 0, row: 5 }],
	right: [{ col: ROOM_COLUMNS - 1, row: 5 }],
};

/** Entities' feet sit about here inside a tile; obstacles are drawn so their base lines up with it. */
const FOOT_LINE = 28;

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

	/** @type {Entity[]} */
	entities = [];

	/** @type {ProjectileLike[]} */
	projectiles = [];

	/** @type {Soul[]} Souls on the floor, waiting to be picked up. */
	souls = [];

	/** @type {Hazard[]} Active room hazards (lava, spike traps, fire jets). */
	hazards = [];

	/**
	 * Called when the player picks up a soul. PlayState sets this.
	 *
	 * @type {() => void}
	 */
	onSoulCollected = () => {};

	/**
	 * @param {GameServices} services Shared game services.
	 * @param {readonly string[]} [layout=DEMO_LAYOUT] Rows of tile characters.
	 * @param {ReadonlySet<Facing>} [doors] Sides that lead to another room.
	 */
	constructor(services, layout = DEMO_LAYOUT, doors = new Set()) {
		this.doors = doors;
		this.layout = this.cutDoors(layout);

		const sheet = services.images.get(ImageName.Level2Tileset);
		/**
		 * @param {number} x Left edge on the tileset, in pixels.
		 * @param {number} y Top edge on the tileset, in pixels.
		 * @param {number} [width=TILE_SIZE] Width in pixels.
		 * @param {number} [height=TILE_SIZE] Height in pixels.
		 * @returns {Sprite} That piece of the tileset.
		 */
		const piece = (x, y, width = TILE_SIZE, height = TILE_SIZE) =>
			new Sprite(sheet, x, y, width, height);

		this.tiles = {
			// floor[row % 2][col % 2]: the 64x64 floor block repeats seamlessly.
			floor: [
				[piece(0, 0), piece(32, 0)],
				[piece(0, 32), piece(32, 32)],
			],
			// lava[row % 4][col % 2]: the 64x128 lava block repeats seamlessly.
			lava: [0, 1, 2, 3].map((row) => [
				piece(64, row * 32),
				piece(96, row * 32),
			]),
			// Horizontal wall: an 88px brick strip with end caps.
			band: {
				left: piece(0, 128),
				middle: piece(28, 128),
				right: piece(56, 128),
			},
			// Vertical wall: an 18px-wide brick column.
			column: piece(87, 160, 18, 32),
		};

		/** @type {Record<string, { sprite: Sprite; footY: number }>} */
		this.obstacles = {
			// footY: the row of the sprite where it touches the ground.
			I: { sprite: piece(128, 0, 32, 64), footY: 63 },
			H: { sprite: piece(160, 0, 32, 64), footY: 44 },
		};

		this.buildHazards(services);
	}

	/**
	 * Turns the wall tiles at each door into floor.
	 *
	 * @param {readonly string[]} layout Rows of tile characters, walled all around.
	 * @returns {string[]} A copy of the layout with the door openings in it.
	 */
	cutDoors(layout) {
		const tiles = layout.map((line) => [...line]);

		for (const side of this.doors) {
			for (const { col, row } of DOOR_TILES[side]) {
				tiles[row][col] = ".";
			}
		}

		return tiles.map((line) => line.join(""));
	}

	/**
	 * @param {number} x Canvas x.
	 * @param {number} y Canvas y.
	 * @returns {Facing | undefined} The side whose doorway holds that point, if any.
	 */
	getDoorAt(x, y) {
		const { col, row } = this.worldToGrid(x, y);

		return [...this.doors].find((side) =>
			DOOR_TILES[side].some((tile) => tile.col === col && tile.row === row),
		);
	}

	/**
	 * Puts someone just inside a door. They keep their place along the wall, so
	 * going in the left half of a doorway comes out of the left half.
	 *
	 * @param {Entity} entity Who came in. Must be one tile in size.
	 * @param {Facing} side Which door they came in by.
	 * @returns {void}
	 */
	placeAtDoor(entity, side) {
		const { position } = entity;

		if (side === "left") {
			position.x = this.offsetX + this.tileSize;
		} else if (side === "right") {
			position.x = this.offsetX + (this.columns - 2) * this.tileSize;
		} else if (side === "up") {
			position.y = this.offsetY + this.tileSize;
		} else {
			position.y = this.offsetY + (this.rows - 2) * this.tileSize;
		}
	}

	/**
	 * Populates this.hazards from layout markers (L lava, T spikes, ^ v < > fire jets).
	 *
	 * @param {GameServices} services Shared game services.
	 * @returns {void}
	 */
	buildHazards(services) {
		let spikeCount = 0;
		let jetCount = 0;

		this.layout.forEach((line, row) => {
			[...line].forEach((tile, col) => {
				const x = this.offsetX + col * this.tileSize;
				const y = this.offsetY + row * this.tileSize;

				if (tile === "L") {
					this.hazards.push(new LavaTile(services, x, y, col, row));
				} else if (tile === "T") {
					this.hazards.push(
						new SpikeTrap(services, x, y, (spikeCount % 2) * 0.9),
					);
					spikeCount += 1;
				} else if (tile in FIRE_JET_DIRECTIONS) {
					this.hazards.push(
						new FireJet(
							services,
							x,
							y,
							FIRE_JET_DIRECTIONS[tile],
							(jetCount % 2) * 1.0,
						),
					);
					jetCount += 1;
				}
			});
		});
	}

	/**
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether the tile blocks movement (outside the grid counts as solid).
	 */
	isSolidTile(col, row) {
		const tile = this.layout[row]?.[col];
		return tile === undefined || tile === "#" || OBSTACLES.has(tile);
	}

	/**
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether any hazard currently covers this tile.
	 */
	isHazardTile(col, row) {
		return this.hazards.some((hazard) => hazard.coversTile(col, row, this));
	}

	/**
	 * Open ground that walls should face: floor, lava or a spawn letter. Not walls or obstacles.
	 *
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether the tile is open ground.
	 */
	isOpen(col, row) {
		const tile = this.layout[row]?.[col];
		return tile !== undefined && tile !== "#" && !OBSTACLES.has(tile);
	}

	/**
	 * A wall with open ground above or below it, drawn as part of a horizontal brick band.
	 *
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether it's a horizontal wall.
	 */
	isBandWall(col, row) {
		return (
			this.layout[row]?.[col] === "#" &&
			(this.isOpen(col, row - 1) || this.isOpen(col, row + 1))
		);
	}

	/**
	 * Where to place the thin wall column inside this tile, so it hugs the open side.
	 *
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {number | null} X offset in pixels, or null if no open ground beside it.
	 */
	getColumnOffset(col, row) {
		const openLeft = this.isOpen(col - 1, row);
		const openRight = this.isOpen(col + 1, row);

		if (openLeft && openRight) return 7; // Centered.
		if (openRight) return 14; // Pushed to the right edge.
		if (openLeft) return 0; // Pushed to the left edge.
		return null;
	}

	/**
	 * @param {CollisionRectangle} rect Rectangle in canvas pixels.
	 * @returns {boolean} Whether it overlaps any wall or obstacle.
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
	 * Every tile marked with a spawn letter, as top-left pixel positions.
	 *
	 * @param {string} marker Spawn letter, like "p" or "d".
	 * @returns {{ x: number; y: number }[]} Where to place each spawned thing.
	 */
	getSpawns(marker) {
		/** @type {{ x: number; y: number }[]} */
		const spots = [];

		this.layout.forEach((line, row) => {
			[...line].forEach((tile, col) => {
				if (tile === marker) {
					spots.push({
						x: this.offsetX + col * this.tileSize,
						y: this.offsetY + row * this.tileSize,
					});
				}
			});
		});

		return spots;
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		for (const entity of this.entities) {
			entity.update(dt, this);
		}
		// An enemy that has finished dying leaves a soul where it fell.
		for (const entity of this.entities) {
			if (entity.isRemoved && entity instanceof Enemy) {
				const center = entity.getCenter();
				this.souls.push(new Soul(center.x, center.y));
			}
		}
		this.entities = this.entities.filter((e) => !e.isRemoved);

		for (const projectile of this.projectiles) {
			projectile.update(dt, this);
		}
		this.projectiles = this.projectiles.filter((p) => !p.isRemoved);

		for (const soul of this.souls) {
			soul.update(dt, this);
		}
		this.souls = this.souls.filter((s) => !s.isRemoved);

		if (this.player) {
			for (const hazard of this.hazards) {
				hazard.update(dt, this);
			}
		}
	}

	/**
	 * Draws one wall tile, picking the band or column piece from its neighbours.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @param {number} x Canvas x of the tile.
	 * @param {number} y Canvas y of the tile.
	 * @returns {void}
	 */
	renderWall(context, col, row, x, y) {
		if (this.isBandWall(col, row)) {
			const { band } = this.tiles;
			let piece = band.middle;
			if (!this.isBandWall(col - 1, row)) {
				piece = band.left;
			} else if (!this.isBandWall(col + 1, row)) {
				piece = band.right;
			}
			piece.render(context, x, y);
			return;
		}

		// Side wall, or a corner continuing the column from above or below.
		const offset =
			this.getColumnOffset(col, row) ??
			this.getColumnOffset(col, row + 1) ??
			this.getColumnOffset(col, row - 1);

		if (offset !== null) {
			this.tiles.column.render(context, x + offset, y);
		}
		// Otherwise: solid rock between walls, left as black void.
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		// Void behind everything, so gaps around thin walls are black.
		context.fillStyle = "#000000";
		context.fillRect(
			this.offsetX,
			this.offsetY,
			this.columns * this.tileSize,
			this.rows * this.tileSize,
		);

		// Pass 1: ground (floor, lava, walls).
		this.layout.forEach((line, row) => {
			[...line].forEach((tile, col) => {
				const x = this.offsetX + col * this.tileSize;
				const y = this.offsetY + row * this.tileSize;

				if (tile === "#") {
					this.renderWall(context, col, row, x, y);
				} else {
					// Floor, hazards, spawn letters and obstacles all stand on floor.
					this.tiles.floor[row % 2][col % 2].render(context, x, y);
				}
			});
		});

		// Pass 1.5: floor hazards (lava, spikes, fire jets) underneath entities and obstacles.
		for (const hazard of this.hazards) {
			hazard.render(context, this);
		}

		// Pass 2: obstacles, after all ground, since tall ones overlap the tile above.
		this.layout.forEach((line, row) => {
			[...line].forEach((tile, col) => {
				const obstacle = this.obstacles[tile];
				if (obstacle) {
					obstacle.sprite.render(
						context,
						this.offsetX + col * this.tileSize,
						this.offsetY + row * this.tileSize + FOOT_LINE - obstacle.footY,
					);
				}
			});
		});

		for (const soul of this.souls) {
			soul.render(context);
		}
		for (const entity of this.entities) {
			entity.render(context);
		}
		for (const projectile of this.projectiles) {
			projectile.render(context);
		}
	}
}

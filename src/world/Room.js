import Particle from "@lib/Particle.js";
import ParticleSystem from "@lib/ParticleSystem.js";
import Sprite from "@lib/Sprite.js";
import Vector from "@lib/Vector.js";
import { HUD_HEIGHT, ROOM_COLUMNS, ROOM_ROWS, TILE_SIZE } from "@src/config.js";
import Enemy from "@src/entities/enemies/Enemy.js";
import { Direction, ImageName, RoomState, SoundName } from "@src/enums.js";
import Door from "@src/objects/Door.js";
import FireJet from "@src/objects/hazards/FireJet.js";
import LavaTile from "@src/objects/hazards/LavaTile.js";
import SpikeTrap from "@src/objects/hazards/SpikeTrap.js";
import Soul from "@src/objects/Soul.js";
import { DEMO_LAYOUT } from "./layouts.js";
import { cutSprite, LAVA_CRACKS } from "./tilesets.js";

/** @import Entity from "@src/entities/Entity.js" */
/** @import Heart from "@src/objects/Heart.js" */
/** @import Hazard from "@src/objects/hazards/Hazard.js" */

/** Layout symbols that spawn a directional FireJet. */
/** @type {Record<string, Facing>} */
const FIRE_JET_DIRECTIONS = {
	"^": Direction.Up,
	v: Direction.Down,
	"<": Direction.Left,
	">": Direction.Right,
};

/** Tiles you can't walk through that stand on floor. B is where the boss stands. */
const OBSTACLES = new Set(["I", "H", "B"]);

/** Entities' feet sit about here inside a tile; obstacles are drawn so their base lines up with it. */
const FOOT_LINE = 28;
const MAX_STAINS = 128;
const ASH = { r: 12, g: 6, b: 15 };
const BLOOD = [
	{ r: 255, g: 38, b: 36 },
	{ r: 196, g: 6, b: 24 },
	{ r: 132, g: 0, b: 20 },
];

/**
 * Stack pixel rows into a flattened oval beneath the sprite's feet.
 * @param {CanvasRenderingContext2D} context Room canvas.
 * @param {CollisionRectangle} box Body hitbox.
 */
function drawShadow(context, box) {
	const x = Math.round(box.x + box.width / 2);
	const y = Math.round(box.y + box.height);
	const radius = Math.round(box.width / 2) + 2;
	context.fillStyle = "rgba(12, 4, 18, 0.45)";
	context.fillRect(x - radius + 3, y - 3, radius * 2 - 6, 6);
	context.fillRect(x - radius, y - 2, 3, 4);
	context.fillRect(x + radius - 3, y - 2, 3, 4);
	context.fillStyle = "rgba(12, 4, 18, 0.32)";
	context.fillRect(x - radius + 4, y - 1, radius * 2 - 8, 2);
}

/**
 * @typedef {object} RoomOptions
 * @property {readonly string[]} [layout=DEMO_LAYOUT] Rows of tile characters.
 * @property {Iterable<Facing>} [doorSides] Sides that lead to another room.
 * @property {Facing} [exitSide] Side that leads to the next floor, if any.
 * @property {Tileset} [tileset=LAVA_CRACKS] Look of the floor it's on.
 * @property {string} [arenaImage] A tileset whose 320x192 arena picture (at
 *   y 128) is drawn at 2x as the whole background, in place of the tiles.
 */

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

	combatEffects = new ParticleSystem();

	/** @type {{x:number, y:number, size:number, delay:number}[]} */
	stains = [];

	/** @type {ProjectileLike[]} */
	projectiles = [];

	/**
	 * @param {number} x Pickup center.
	 * @param {number} y Pickup center.
	 */
	spawnSoul(x, y) {
		this.souls.push(new Soul(x, y, this.soulFrames));
	}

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

	/** @type {Heart[]} Hearts on the floor, waiting to be picked up. */
	hearts = [];

	/**
	 * Called when the player picks up a heart. PlayState sets this.
	 *
	 * @type {() => void}
	 */
	onHeartCollected = () => {};

	/**
	 * Called once, when the last enemy dies. PlayState sets this.
	 *
	 * @type {() => void}
	 */
	onCleared = () => {};

	/** @type {"unvisited" | "locked" | "cleared"} */
	state = RoomState.Unvisited;

	/**
	 * @param {GameServices} services Shared game services.
	 * @param {RoomOptions} [options] What the room looks like and leads to.
	 */
	constructor(
		services,
		{
			layout = DEMO_LAYOUT,
			doorSides = [],
			exitSide,
			tileset = LAVA_CRACKS,
			arenaImage,
		} = {},
	) {
		this.tileset = tileset;
		const sheet = services.images.get(ImageName.SoulDrop);
		this.soulFrames = [0, 1, 2, 3].map(
			(i) => new Sprite(sheet, (i % 2) * 32, Math.floor(i / 2) * 32, 32, 32),
		);

		/** @type {Sprite | undefined} */
		this.arena = arenaImage
			? new Sprite(services.images.get(arenaImage), 0, 128, 320, 192)
			: undefined;
		this.doors = [...doorSides].map((side) => new Door(side));
		if (exitSide) {
			this.doors.push(new Door(exitSide, true));
		}
		this.layout = this.cutDoors(layout);

		/**
		 * @param {number} x Left edge on the tileset, in pixels.
		 * @param {number} y Top edge on the tileset, in pixels.
		 * @returns {Sprite} That tile of the tileset.
		 */
		const tile = (x, y) =>
			cutSprite(services, tileset, {
				x,
				y,
				width: TILE_SIZE,
				height: TILE_SIZE,
			});
		const { floor, band } = tileset;

		this.tiles = {
			// floor[row % 2][col % 2]: the 64x64 floor block repeats seamlessly.
			floor: [
				[tile(floor.x, floor.y), tile(floor.x + 32, floor.y)],
				[tile(floor.x, floor.y + 32), tile(floor.x + 32, floor.y + 32)],
			],
			// The strip repeats on an 8px grid. Its last 8px are a doorway jamb.
			band: tile(band.x + 32, band.y),
			jamb: cutSprite(services, tileset, {
				x: band.x + 80,
				y: band.y,
				width: 8,
				height: TILE_SIZE,
			}),
			// Vertical wall: an 18px-wide brick column.
			column: cutSprite(services, tileset, tileset.column),
			doorTrap: cutSprite(services, tileset, tileset.doorTrap.frame),
		};

		/** @type {Record<string, { sprite: Sprite; footY: number }>} */
		this.obstacles = {};
		for (const [letter, { frame, footY }] of Object.entries(
			tileset.obstacles,
		)) {
			this.obstacles[letter] = {
				sprite: cutSprite(services, tileset, frame),
				footY,
			};
		}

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

		for (const door of this.doors) {
			for (const { col, row } of door.tiles) {
				tiles[row][col] = ".";
			}
		}

		return tiles.map((line) => line.join(""));
	}

	/**
	 * @param {number} x Canvas x.
	 * @param {number} y Canvas y.
	 * @returns {Door | undefined} The door whose opening holds that point, if any.
	 */
	getDoorAt(x, y) {
		const { col, row } = this.worldToGrid(x, y);

		return this.doors.find((door) => door.coversTile(col, row));
	}

	/**
	 * Starts the fight the first time the player walks in: the doors lock if
	 * there's anything to kill. PlayState calls this on every visit.
	 *
	 * @returns {void}
	 */
	onPlayerEnter() {
		if (this.state !== RoomState.Unvisited) {
			return;
		}

		if (this.entities.length === 0) {
			this.state = RoomState.Cleared;
			return;
		}

		this.state = RoomState.Locked;
		this.setDoorsLocked(true);
	}

	/**
	 * @param {boolean} isLocked Whether traps should block every door.
	 * @returns {void}
	 */
	setDoorsLocked(isLocked) {
		for (const door of this.doors) {
			door.isLocked = isLocked;
		}
	}

	/**
	 * Plain floor that's safe to stand on: no walls, obstacles, traps, spawn
	 * letters, doorways or tiles a fire jet can reach.
	 *
	 * @returns {GridCell[]} Tiles where something can be placed.
	 */
	getFreeTiles() {
		const flames = this.hazards
			.filter((hazard) => hazard instanceof FireJet)
			.flatMap((jet) => jet.getFlameTiles(this));
		/** @type {GridCell[]} */
		const free = [];

		this.layout.forEach((line, row) => {
			[...line].forEach((tile, col) => {
				const isTaken =
					this.doors.some((door) => door.coversTile(col, row)) ||
					flames.some((flame) => flame.col === col && flame.row === row);

				if (tile === "." && !isTaken) {
					free.push({ col, row });
				}
			});
		});

		return free;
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
					this.hazards.push(
						new LavaTile(services, x, y, col, row, this.tileset),
					);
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
							this.tileset,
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
	 * @returns {boolean} Whether the tile blocks movement (outside the grid and locked doors count as solid).
	 */
	isSolidTile(col, row) {
		const tile = this.layout[row]?.[col];
		return (
			tile === undefined ||
			tile === "#" ||
			OBSTACLES.has(tile) ||
			this.doors.some((door) => door.isLocked && door.coversTile(col, row))
		);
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
		this.combatEffects.update(dt);
		for (const stain of this.stains) {
			if (stain.delay > 0) stain.delay -= dt;
		}
		for (const door of this.doors) {
			door.update(dt);
		}
		for (const entity of this.entities) {
			entity.update(dt, this);
		}
		// An enemy that has finished dying leaves a soul where it fell.
		for (const entity of this.entities) {
			if (entity.isRemoved && entity instanceof Enemy) {
				const center = entity.getCenter();
				this.burstAt(center);
				this.spawnSoul(center.x, center.y);
			}
		}
		this.entities = this.entities.filter((e) => !e.isRemoved);

		if (this.state === RoomState.Locked && this.entities.length === 0) {
			this.state = RoomState.Cleared;
			this.setDoorsLocked(false);
			this.onCleared();
		}

		for (const projectile of this.projectiles) {
			projectile.update(dt, this);
		}
		this.projectiles = this.projectiles.filter((p) => !p.isRemoved);

		for (const soul of this.souls) {
			soul.update(dt, this);
		}
		this.souls = this.souls.filter((s) => !s.isRemoved);

		for (const heart of this.hearts) {
			heart.update(this);
		}
		this.hearts = this.hearts.filter((h) => !h.isRemoved);

		if (this.player) {
			for (const hazard of this.hazards) {
				hazard.update(dt, this);
			}
		}
	}

	/**
	 * @param {DamageableEntity} target
	 * @param {number} damage
	 * @param {Vector} source
	 * @param {string} [hitSound]
	 */
	hitEnemy(target, damage, source, hitSound = SoundName.FleshHit) {
		const before = target instanceof Enemy ? target.health : 0;
		target.takeDamage(damage, source, hitSound);
		if (target instanceof Enemy && target.health < before) {
			this.burstAt(target.getCenter(), source);
		}
	}

	/**
	 * Hits spray away from the attacker. Deaths scatter in every direction.
	 * @param {Vector} center
	 * @param {Vector} [source]
	 */
	burstAt(center, source) {
		const count = source ? 6 : 24;
		const direction = source
			? Math.atan2(center.y - source.y, center.x - source.x)
			: 0;
		const spread = source ? Math.PI * 0.85 : Math.PI * 2;
		const gravity = 240;
		for (let i = 0; i < count; i++) {
			const angle = direction + ((i + Math.random()) / count - 0.5) * spread;
			const speed = 55 + Math.random() * 60;
			const velocity = new Vector(
				Math.cos(angle) * speed,
				Math.sin(angle) * speed - 25,
			);
			const lifetime = (source ? 0.16 : 0.26) + Math.random() * 0.14;
			const ash = !source && i % 4 === 0;
			this.combatEffects.add(
				new Particle(center.x, center.y, ash ? ASH : BLOOD[i % BLOOD.length], {
					velocity,
					force: new Vector(0, gravity),
					radius: source
						? 0.65 + Math.random() * 0.55
						: 1 + Math.random() * 1.2,
					lifetime,
				}),
			);

			// Estimate where every other red drop lands as its airborne sprite fades.
			if (i % 2 === 0) continue;
			const x = Math.round(center.x + velocity.x * lifetime);
			const y = Math.round(
				center.y + velocity.y * lifetime + (gravity * lifetime ** 2) / 2,
			);
			const { col, row } = this.worldToGrid(x, y);
			if (
				col <= 0 ||
				row <= 0 ||
				col >= this.columns - 1 ||
				row >= this.rows - 1 ||
				this.isSolidTile(col, row) ||
				this.isHazardTile(col, row)
			)
				continue;
			this.stains.push({
				x,
				y,
				size: source ? 2 : 2 + (i % 3),
				delay: lifetime,
			});
			if (this.stains.length > MAX_STAINS) this.stains.shift();
		}
	}

	/**
	 * Draws the perimeter by side. A doorway breaks the wall without turning it.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @param {number} x Canvas x of the tile.
	 * @param {number} y Canvas y of the tile.
	 * @returns {void}
	 */
	renderWall(context, col, row, x, y) {
		const { band, column, jamb } = this.tiles;
		const left = col === 0;
		const right = col === this.columns - 1;
		const horizontal = row === 0 || row === this.rows - 1;

		// Side columns own all four corners, even beside an open side door.
		if (
			left ||
			right ||
			(!horizontal &&
				this.layout[row]?.[col + 1] !== "#" &&
				this.layout[row]?.[col - 1] !== "#")
		) {
			const gap = this.tileSize - column.width;
			const offset = left ? gap : right ? 0 : gap / 2;
			column.render(context, x + offset, y);
			if (column.height < this.tileSize) {
				// The first sheet is one pixel short. Repeat only its last scanline.
				context.drawImage(
					column.graphic.image,
					column.x,
					column.y + column.height - 1,
					column.width,
					1,
					x + offset,
					y + column.height,
					column.width,
					this.tileSize - column.height,
				);
			}
			return;
		}

		band.render(context, x, y);
		if (!horizontal) return;

		// The sheet has only a right-facing jamb. Mirror it across the opening.
		if (this.layout[row][col + 1] === ".") {
			jamb.render(context, x + this.tileSize - jamb.width, y);
		}
		if (this.layout[row][col - 1] === ".") {
			context.save();
			context.translate(x + jamb.width, y);
			context.scale(-1, 1);
			jamb.render(context, 0, 0);
			context.restore();
		}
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

		if (this.arena) {
			// One big picture covers the whole screen; the layout is only for collision.
			this.arena.render(context, 0, 0, 2);
		} else {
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
		}

		for (const door of this.doors) {
			door.render(context, this);
		}

		context.save();
		context.fillStyle = "#680717";
		for (const { x, y, size, delay } of this.stains) {
			if (delay <= 0) context.fillRect(x, y, size, size - 1);
		}
		context.restore();

		// Pass 1.5: floor hazards (lava, spikes, fire jets) underneath entities and obstacles.
		for (const hazard of this.hazards) {
			hazard.render(context, this);
		}

		// Keep shadows below every sprite, including nearby pillars.
		context.save();
		if (this.player) drawShadow(context, this.player.getHitbox());
		for (const entity of this.entities) {
			if (entity instanceof Enemy) drawShadow(context, entity.getHitbox());
		}
		context.restore();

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
		for (const heart of this.hearts) {
			heart.render(context);
		}
		for (const entity of this.entities) {
			entity.render(context);
		}
		for (const projectile of this.projectiles) {
			projectile.render(context);
		}
		this.combatEffects.render(context);
	}
}

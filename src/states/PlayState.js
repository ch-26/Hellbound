import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import {
	CANVAS_HEIGHT,
	CANVAS_WIDTH,
	DEBUG_TOGGLE_KEY,
	HUD_HEIGHT,
	TILE_SIZE,
} from "@src/config.js";
import Entity from "@src/entities/Entity.js";
import Boss from "@src/entities/enemies/Boss.js";
import Charger from "@src/entities/enemies/Charger.js";
import Chaser from "@src/entities/enemies/Chaser.js";
import Shooter from "@src/entities/enemies/Shooter.js";
import Player from "@src/entities/Player.js";
import { ImageName, SoundName, StateName } from "@src/enums.js";
import Heart from "@src/objects/Heart.js";
import { drawDebugBox } from "@src/services/DebugDraw.js";
import { spawnRandomEnemies } from "@src/world/EnemySpawner.js";
import {
	cellKey,
	DIRECTIONS,
	FLOOR_GRID_SIZE,
	generateFloor,
} from "@src/world/FloorGenerator.js";
import { pickLayout, SATAN_LAYOUT } from "@src/world/layouts.js";
import Room from "@src/world/Room.js";
import { FLOOR_TILESETS } from "@src/world/tilesets.js";

/** @import { FloorCell, RoomType } from "@src/world/FloorGenerator.js" */

// The heart image is 43x37, so this draws each one about 22x18.
const HEART_SCALE = 0.5;
// The shield image is 39x42.
const SHIELD_SCALE = 0.5;
const HEART_SPACING = 28; // Pixels from one heart or shield to the next.

/**
 * Souls needed to go from one level to the next. It goes up by 1 every
 * 2 levels: levels 1-2 need 1 soul, 3-4 need 2, 5-6 need 3, and so on.
 *
 * @param {number} nextLevel The level being worked towards (1 = first level up).
 * @returns {number} Souls needed.
 */
function expNeededFor(nextLevel) {
	return Math.ceil(nextLevel / 2);
}
/**
 * Which layout letter spawns which enemy, for rooms with hand-placed ones.
 *
 * @type {Record<string, new (services: GameServices, x: number, y: number, floorIndex: number) => Entity>}
 */
const ENEMY_SPAWNS = { c: Chaser, s: Shooter, x: Charger };

/** @type {readonly MusicTrack[]} */
const FLOOR_MUSIC = [
	{ sound: SoundName.Level1Music },
	{ sound: SoundName.Level2Music },
];

const FLOOR_FADE = { close: 0.32, hold: 0.08, open: 0.32 };
const BOSS_FADE = { close: 0.65, hold: 0.45, open: 0.85 };
const BLOCK = 16;

/** How often a cleared room drops a heart when the player is hurt. */
const HEART_CHANCE = 0.5;

/** @type {Record<RoomType, string>} */
const MINIMAP_COLORS = { start: "lime", normal: "grey", boss: "red" };

/**
 * @typedef {object} PlayProps
 * @property {boolean} [resume] Keep the current run going (coming back from
 *   the upgrade screen) instead of starting a new one.
 */

/**
 * Runs the game itself.
 *
 * @extends {State<PlayProps>}
 */
export default class PlayState extends State {
	/** @type {Room} The room the player is in, the only one that updates and draws. */
	room = new Room(this.game);

	/** @type {Player} */
	player = new Player(this.game, this.room, 64, 120);

	/** Which floor the player is on. Starts at 0, like FLOOR_TILESETS. */
	floorIndex = 0;
	/** Seconds into the pixel transition, or null during play. */
	/** @type {number | null} */
	transition = null;
	fadeTiming = FLOOR_FADE;

	/** Every room on this floor and how they connect. */
	floor = generateFloor();

	/** @type {FloorCell | undefined} Where the player is on the floor map. */
	cell;

	/** @type {Map<string, Room>} Rooms visited on this floor, keyed by cellKey. */
	rooms = new Map();

	/** Goes up by 1 for every soul picked up. Starts at 0. */
	level = 0;

	/** Level ups earned that haven't opened the upgrade screen yet. */
	pendingLevelUps = 0;

	/** Souls collected towards the next level. */
	exp = 0;

	/** True on floor 3, Satan's arena. */
	inArena = false;

	/** @type {Boss | undefined} Satan, while the player is in his arena. */
	boss;

	// The sheet runs full to empty. Two frames are offset by one source pixel.
	soulBar = Array.from(
		{ length: 17 },
		(_, row) =>
			new Sprite(
				this.game.images.get(ImageName.SoulBar),
				row === 16 ? 5 : 4,
				row * 16 + (row === 13 ? 4 : 5),
				55,
				9,
			),
	);

	/** One heart, drawn once for every point of health the player has left. */
	heart = new Sprite(this.game.images.get(ImageName.Heart), 0, 0, 43, 37);

	/** One shield, drawn after the hearts for every shield the player has. */
	shield = new Sprite(this.game.images.get(ImageName.Shield), 0, 0, 39, 42);

	/**
	 * @param {PlayProps} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);

		// Coming back from the upgrade screen: keep the run going.
		if (props?.resume) {
			return;
		}

		this.level = 0;
		this.floorIndex = 0;
		this.transition = null;
		this.pendingLevelUps = 0;
		this.exp = 0;
		this.player = new Player(this.game, this.room, 0, 0);
		this.startFloor();
	}

	/**
	 * Makes a new floor and puts the player in the middle of it.
	 *
	 * @returns {void}
	 */
	startFloor() {
		// Floor 3 (after the last generated floor) is only Satan's arena.
		if (this.floorIndex >= FLOOR_TILESETS.length) {
			this.game.music.play({ sound: SoundName.BossMusic });
			this.rooms.clear();
			this.enterArena();
			return;
		}

		this.game.music.play(FLOOR_MUSIC[this.floorIndex]);
		this.floor = generateFloor();
		this.rooms.clear();
		this.inArena = false;
		this.boss = undefined;

		for (const cell of this.floor.values()) {
			if (cell.type === "start") {
				this.enterRoom(cell);
			}
		}

		const start = this.room.getSpawns("p")[0] ?? { x: 64, y: 96 };
		this.player.position.x = start.x;
		this.player.position.y = start.y;
	}

	/**
	 * Goes through the exit: to the next floor (after floor 2, that's Satan's
	 * arena on floor 3), or out of Hell once he's beaten.
	 *
	 * @returns {void}
	 */
	leaveFloor() {
		if (this.inArena) {
			this.game.music.stop();
			this.game.stateMachine.change(StateName.Victory);
		} else {
			// Leave a beat of silence before the boss track starts in darkness.
			const toBoss = this.floorIndex === FLOOR_TILESETS.length - 1;
			this.fadeTiming = toBoss ? BOSS_FADE : FLOOR_FADE;
			if (toBoss) this.game.music.stop();
			this.transition = 0;
		}
	}

	/**
	 * Makes a room the current one, building it the first time it's visited.
	 * Visited rooms are kept, so dead enemies stay dead.
	 *
	 * @param {FloorCell} cell Where the room is on the floor map.
	 * @returns {void}
	 */
	enterRoom(cell) {
		const key = cellKey(cell.col, cell.row);
		const room = this.rooms.get(key) ?? this.createRoom(cell);
		this.rooms.set(key, room);

		// Shots still flying would be waiting in mid-air when he comes back.
		this.room.projectiles = [];
		this.room.combatEffects.particles.length = 0;

		this.cell = cell;
		this.moveIn(room);
	}

	/**
	 * Makes a room the current one and puts the player (and his saws) in it.
	 *
	 * @param {Room} room The room to move into.
	 * @returns {void}
	 */
	moveIn(room) {
		this.room = room;
		this.room.player = this.player;
		this.player.room = room;

		// Saws live in the room's projectiles, so they have to come along.
		const { saw } = this.player;
		if (saw && !room.projectiles.includes(saw)) {
			room.spawnProjectile(saw);
		}

		room.onPlayerEnter();
	}

	/**
	 * Floor 3: Satan's arena, the only place he appears. Its exit door locks
	 * until he dies; beating him gives a free upgrade pick, then the exit
	 * leads out of Hell.
	 *
	 * @returns {void}
	 */
	enterArena() {
		const arena = new Room(this.game, {
			layout: SATAN_LAYOUT,
			exitSide: "down",
			// No tileset of its own: the last floor's door trap blocks the exit.
			tileset: FLOOR_TILESETS[FLOOR_TILESETS.length - 1],
			arenaImage: ImageName.Level3Tileset,
		});
		arena.onSoulCollected = () => this.addExp(1);
		arena.onHeartCollected = () => this.player.heal(1);
		// Free pick for beating him, on top of his soul.
		arena.onCleared = () => {
			this.pendingLevelUps += 1;
		};

		// His wing line sits on the edge between the dark top band and the floor.
		this.boss = new Boss(
			this.game,
			CANVAS_WIDTH / 2,
			HUD_HEIGHT + 4 * TILE_SIZE,
		);
		arena.entities.push(this.boss);

		this.room.projectiles = [];
		this.moveIn(arena);
		this.inArena = true;

		const start = arena.getSpawns("p")[0];
		this.player.position.x = start.x;
		this.player.position.y = start.y;
	}

	/**
	 * @param {FloorCell} cell Where the room is on the floor map.
	 * @returns {Room} A new room with its doors and enemies in place.
	 */
	createRoom(cell) {
		// The boss room has one door, so the wall across from it is always free.
		const entrance = DIRECTIONS.find(({ side }) => cell.doors.has(side));
		const room = new Room(this.game, {
			layout: pickLayout(cell.type),
			doorSides: cell.doors,
			exitSide: cell.type === "boss" ? entrance?.opposite : undefined,
			tileset: FLOOR_TILESETS[this.floorIndex],
		});
		room.onSoulCollected = () => this.addExp(1);
		room.onHeartCollected = () => this.player.heal(1);
		room.onCleared = () => this.dropReward(room);

		// Training dummies: a plain Entity draws as a grey box and flashes when hit.
		for (const spot of room.getSpawns("d")) {
			room.entities.push(new Entity(this.game, spot.x, spot.y, 32, 32, 999));
		}
		for (const [marker, EnemyClass] of Object.entries(ENEMY_SPAWNS)) {
			for (const spot of room.getSpawns(marker)) {
				room.entities.push(
					new EnemyClass(this.game, spot.x, spot.y, this.floorIndex),
				);
			}
		}
		if (cell.type === "normal") {
			spawnRandomEnemies(this.game, room, cell.depth, this.floorIndex);
		}

		return room;
	}

	/**
	 * Drops a heart or a bonus soul as close to the middle as there's free floor.
	 * At full health it's always a soul, since a heart would do nothing.
	 *
	 * @param {Room} room The room that was just cleared.
	 * @returns {void}
	 */
	dropReward(room) {
		const middle = { col: room.columns / 2, row: room.rows / 2 };
		const [spot] = room
			.getFreeTiles()
			.sort(
				(a, b) =>
					Math.hypot(a.col - middle.col, a.row - middle.row) -
					Math.hypot(b.col - middle.col, b.row - middle.row),
			);
		const { x, y } = room.gridToWorldCenter(spot.col, spot.row);
		const isHurt = this.player.health < this.player.maxHealth;

		if (isHurt && Math.random() < HEART_CHANCE) {
			room.hearts.push(new Heart(this.game, x, y));
		} else {
			room.spawnSoul(x, y);
		}
	}

	/**
	 * Moves the player on once his feet are in a doorway: to the next room, or
	 * to the next floor if it's the exit.
	 *
	 * @returns {void}
	 */
	checkDoors() {
		const feet = this.player.getHitbox();
		const door = this.room.getDoorAt(
			feet.x + feet.width / 2,
			feet.y + feet.height / 2,
		);
		if (door?.isExit) {
			this.leaveFloor();
			return;
		}

		const direction = DIRECTIONS.find(({ side }) => side === door?.side);

		if (!direction || !this.cell) {
			return;
		}

		const next = this.floor.get(
			cellKey(this.cell.col + direction.col, this.cell.row + direction.row),
		);

		if (next) {
			this.enterRoom(next);
			// Leaving by the right door means coming in by the left one.
			this.room.placeAtDoor(this.player, direction.opposite);
		}
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		// Freeze gameplay and swap floors once, under a fully black screen.
		if (this.transition !== null) {
			const { close, hold, open } = this.fadeTiming;
			const previous = this.transition;
			this.transition += Math.min(dt, 0.05);
			if (previous < close && this.transition >= close) {
				this.floorIndex++;
				this.startFloor();
			}
			if (this.transition >= close + hold + open) this.transition = null;
			return;
		}

		const { debug, input, stateMachine } = this.game;

		if (input.isKeyPressed(DEBUG_TOGGLE_KEY)) {
			debug.setVisible(!debug.isVisible);
		}

		// Debug only: start over on a new floor to see lots of shapes quickly.
		if (debug.isVisible && input.isKeyPressed(Input.KEYS.R)) {
			this.startFloor();
		}

		if (input.isKeyPressed(Input.KEYS.ENTER) || this.player.isDead) {
			this.game.music.stop();
			stateMachine.change(StateName.GameOver);
			return;
		}

		this.player.update(dt);
		this.room.update(dt);

		// A soul was picked up: level up and freeze the game to pick a card.
		if (this.pendingLevelUps > 0) {
			this.pendingLevelUps -= 1;
			this.level += 1;
			stateMachine.change(StateName.Upgrade, {
				playState: this,
				level: this.level,
			});
			return;
		}

		// Last, since leaving the final floor changes state.
		this.checkDoors();
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.room.render(context);
		this.player.render(context);
		this.renderHearts(context);
		this.renderExpBar(context);

		if (this.game.debug.isVisible) {
			this.renderDebug(context);
		}
		if (this.transition !== null)
			this.renderTransition(context, this.transition);
	}

	/**
	 * Each block has a stable threshold so the reveal reverses the dissolve.
	 * @param {CanvasRenderingContext2D} context Game canvas.
	 * @param {number} elapsed Seconds since entering the exit.
	 */
	renderTransition(context, elapsed) {
		const { close, hold, open } = this.fadeTiming;
		const coverage = Math.min(
			elapsed / close,
			(close + hold + open - elapsed) / open,
			1,
		);
		context.save();
		context.fillStyle = "black";
		for (let y = 0; y < CANVAS_HEIGHT; y += BLOCK) {
			for (let x = 0; x < CANVAS_WIDTH; x += BLOCK) {
				const seed = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
				const noise = seed - Math.floor(seed);
				if (this.fadeTiming === BOSS_FADE) {
					// Close from the edges, then reveal the boss first.
					const dx = (x + BLOCK / 2) / CANVAS_WIDTH - 0.5;
					const dy = (y + BLOCK / 2) / CANVAS_HEIGHT - 0.5;
					const distance = Math.hypot(dx, dy) * Math.SQRT2;
					const edge = coverage - (1 - distance) * 0.84 - noise * 0.16;
					if (edge <= 0) continue;
					context.fillStyle = edge < 0.07 && coverage < 1 ? "#a51b21" : "black";
					context.fillRect(x, y, BLOCK, BLOCK);
				} else if (noise < coverage) context.fillRect(x, y, BLOCK, BLOCK);
			}
		}
		context.restore();
	}

	/**
	 * Adds souls to the EXP bar. Every time it fills, the extra souls carry
	 * over and a level up is queued.
	 *
	 * @param {number} amount Souls collected.
	 * @returns {void}
	 */
	addExp(amount) {
		this.exp += amount;

		// The level the bar is filling towards, counting level ups still queued.
		let nextLevel = this.level + this.pendingLevelUps + 1;
		while (this.exp >= expNeededFor(nextLevel)) {
			this.exp -= expNeededFor(nextLevel);
			this.pendingLevelUps += 1;
			nextLevel += 1;
		}
	}

	/**
	 * Draws the level and the EXP bar in the top right corner.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderExpBar(context) {
		const needed = expNeededFor(this.level + this.pendingLevelUps + 1);
		const steps = this.soulBar.length - 1;
		const filled = Math.floor(steps * Math.min(1, this.exp / needed));
		const bar = this.soulBar[steps - filled];
		const left = CANVAS_WIDTH - 48 - bar.width * 2;

		context.save();
		bar.render(context, left, 7, 2);
		context.font = "bold 12px monospace";
		context.textBaseline = "middle";
		context.fillStyle = "#fff0ce";
		context.textAlign = "right";
		context.fillText(`Lv ${this.level}`, left - 6, 16);
		context.fillStyle = "#98d0dc";
		context.fillText(`${this.exp}/${needed}`, CANVAS_WIDTH - 6, 16);
		context.restore();
	}

	/**
	 * Draws the player's health as hearts in the top left corner.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderHearts(context) {
		for (let i = 0; i < this.player.health; i++) {
			this.heart.render(context, 8 + i * HEART_SPACING, 7, HEART_SCALE);
		}

		// Shields start where the hearts end, so they shift when health changes.
		for (let i = 0; i < this.player.shield; i++) {
			const slot = this.player.health + i;
			this.shield.render(context, 8 + slot * HEART_SPACING, 6, SHIELD_SCALE);
		}
	}

	/**
	 * Body boxes (where things can be hit) in green and yellow; damage boxes in red;
	 * Chaser pathfinding routes in cyan.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderDebug(context) {
		drawDebugBox(context, this.player.getHitbox(), "lime");

		for (const enemy of this.room.getEntities()) {
			drawDebugBox(context, enemy.getHitbox(), "yellow");

			if (enemy instanceof Chaser && enemy.path.length > 0) {
				context.save();
				context.strokeStyle = "cyan";
				context.lineWidth = 1;
				context.beginPath();
				const start = enemy.getCenter();
				context.moveTo(start.x, start.y);

				for (const cell of enemy.path) {
					const waypoint = this.room.gridToWorldCenter(cell.col, cell.row);
					context.lineTo(waypoint.x, waypoint.y);
				}
				context.stroke();
				context.restore();
			}
		}

		if (this.player.slash) {
			drawDebugBox(context, this.player.slash.getHitbox(), "red");
		}

		for (const hazard of this.room.hazards) {
			for (const rect of hazard.getDamageRects(this.room)) {
				drawDebugBox(context, rect, "orange");
			}
		}

		this.renderMinimap(context);
	}

	/**
	 * Draws the floor map: green start, grey rooms, red boss, white doorways,
	 * and a yellow outline around the current room.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	renderMinimap(context) {
		const slot = 12; // Pixels from one room to the next.
		const size = 9; // Pixels per room square; the rest is the gap.
		const mapSize = FLOOR_GRID_SIZE * slot;
		const left = CANVAS_WIDTH - mapSize - 8;
		const top = 40;

		context.save();
		context.fillStyle = "rgba(0, 0, 0, 0.6)";
		context.fillRect(left - 4, top - 4, mapSize + 5, mapSize + 5);

		for (const { col, row, type, doors } of this.floor.values()) {
			const x = left + col * slot;
			const y = top + row * slot;
			context.fillStyle = MINIMAP_COLORS[type];
			context.fillRect(x, y, size, size);

			// Two rooms share each doorway, so only draw the right and down ones.
			context.fillStyle = "white";
			if (doors.has("right")) {
				context.fillRect(x + size, y + 3, slot - size, 3);
			}
			if (doors.has("down")) {
				context.fillRect(x + 3, y + size, 3, slot - size);
			}
		}

		if (this.cell) {
			const x = left + this.cell.col * slot;
			const y = top + this.cell.row * slot;
			drawDebugBox(context, { x, y, width: size, height: size }, "yellow");
		}

		context.restore();
	}
}

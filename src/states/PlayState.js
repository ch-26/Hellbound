import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import { CANVAS_WIDTH, DEBUG_TOGGLE_KEY } from "@src/config.js";
import Entity from "@src/entities/Entity.js";
import Charger from "@src/entities/enemies/Charger.js";
import Chaser from "@src/entities/enemies/Chaser.js";
import Shooter from "@src/entities/enemies/Shooter.js";
import Player from "@src/entities/Player.js";
import { ImageName, SoundName, StateName } from "@src/enums.js";
import { drawDebugBox } from "@src/services/DebugDraw.js";
import {
	cellKey,
	DIRECTIONS,
	FLOOR_GRID_SIZE,
	generateFloor,
} from "@src/world/FloorGenerator.js";
import { pickLayout } from "@src/world/layouts.js";
import Room from "@src/world/Room.js";

/** @import { FloorCell, RoomType } from "@src/world/FloorGenerator.js" */

// The heart image is 43x37, so this draws each one about 22x18.
const HEART_SCALE = 0.5;
// The shield image is 39x42.
const SHIELD_SCALE = 0.5;
const HEART_SPACING = 28; // Pixels from one heart or shield to the next.
/**
 * Which layout letter spawns which enemy.
 *
 * @type {Record<string, new (services: GameServices, x: number, y: number) => Entity>}
 */
const ENEMY_SPAWNS = { c: Chaser, s: Shooter, x: Charger };

/**
 * Loops for the whole run, including through the upgrade screen.
 *
 * @type {MusicTrack}
 */
const LEVEL_1_MUSIC = { sound: SoundName.Level1Music };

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

	/** Every room on this floor and how they connect. */
	floor = generateFloor();

	/** @type {FloorCell | undefined} Where the player is on the floor map. */
	cell;

	/** @type {Map<string, Room>} Rooms visited on this floor, keyed by cellKey. */
	rooms = new Map();

	/** Goes up by 1 for every soul picked up. Starts at 0. */
	level = 0;

	/** Souls picked up that haven't opened the upgrade screen yet. */
	pendingLevelUps = 0;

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

		// Already playing (coming back from upgrades) means this does nothing.
		this.game.music.play(LEVEL_1_MUSIC);

		// Coming back from the upgrade screen: keep the run going.
		if (props?.resume) {
			return;
		}

		this.level = 0;
		this.pendingLevelUps = 0;
		this.player = new Player(this.game, this.room, 0, 0);
		this.startFloor();
	}

	/**
	 * Makes a new floor and puts the player in the middle of it.
	 *
	 * @returns {void}
	 */
	startFloor() {
		this.floor = generateFloor();
		this.rooms.clear();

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

		this.cell = cell;
		this.room = room;
		this.room.player = this.player;
		this.player.room = room;
	}

	/**
	 * @param {FloorCell} cell Where the room is on the floor map.
	 * @returns {Room} A new room with its doors and enemies in place.
	 */
	createRoom(cell) {
		const room = new Room(this.game, pickLayout(cell.type), cell.doors);
		room.onSoulCollected = () => {
			this.pendingLevelUps += 1;
		};

		// Training dummies: a plain Entity draws as a grey box and flashes when hit.
		for (const spot of room.getSpawns("d")) {
			room.entities.push(new Entity(this.game, spot.x, spot.y, 32, 32, 999));
		}
		for (const [marker, EnemyClass] of Object.entries(ENEMY_SPAWNS)) {
			for (const spot of room.getSpawns(marker)) {
				room.entities.push(new EnemyClass(this.game, spot.x, spot.y));
			}
		}

		return room;
	}

	/**
	 * Moves the player to the next room once his feet are in a doorway.
	 *
	 * @returns {void}
	 */
	checkDoors() {
		const feet = this.player.getHitbox();
		const side = this.room.getDoorAt(
			feet.x + feet.width / 2,
			feet.y + feet.height / 2,
		);
		const direction = DIRECTIONS.find((option) => option.side === side);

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
		this.checkDoors();
		this.room.update(dt);

		// A soul was picked up: level up and freeze the game to pick a card.
		if (this.pendingLevelUps > 0) {
			this.pendingLevelUps -= 1;
			this.level += 1;
			stateMachine.change(StateName.Upgrade, {
				playState: this,
				level: this.level,
			});
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.room.render(context);
		this.player.render(context);
		this.renderHearts(context);

		if (this.game.debug.isVisible) {
			this.renderDebug(context);
		}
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

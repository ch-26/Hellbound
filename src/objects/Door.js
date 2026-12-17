import { ROOM_COLUMNS, ROOM_ROWS } from "@src/config.js";

/** @import Room from "@src/world/Room.js" */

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

const GLOW_REACH = 110; // Pixels the exit's light spreads into the room.

/**
 * An opening in a room's wall. It leads to the room next to it, or to the next
 * floor if it's the exit. While locked, the floor's own trap blocks it.
 */
export default class Door {
	isLocked = false;

	/** Seconds since the room was first entered, for the exit's pulse. */
	elapsed = 0;

	/**
	 * @param {Facing} side Which wall the door is in.
	 * @param {boolean} [isExit=false] Whether it leads to the next floor.
	 */
	constructor(side, isExit = false) {
		this.side = side;
		this.isExit = isExit;
		this.tiles = DOOR_TILES[side];
	}

	/**
	 * @param {number} col Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether that tile is part of this doorway.
	 */
	coversTile(col, row) {
		return this.tiles.some((tile) => tile.col === col && tile.row === row);
	}

	/**
	 * @param {GridCell} cell Tile to measure from.
	 * @returns {number} Steps from that tile to this door, ignoring obstacles.
	 */
	getDistance(cell) {
		return Math.min(
			...this.tiles.map(
				(tile) => Math.abs(tile.col - cell.col) + Math.abs(tile.row - cell.row),
			),
		);
	}

	/**
	 * @param {number} dt Elapsed seconds.
	 * @returns {void}
	 */
	update(dt) {
		this.elapsed += dt;
	}

	/**
	 * Draws the trap that blocks a locked door, or the light of an open exit.
	 * Any other open door is just floor.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Room} room Room the door is in.
	 * @returns {void}
	 */
	render(context, room) {
		if (this.isLocked) {
			this.renderTrap(context, room);
		} else if (this.isExit) {
			this.renderGlow(context, room);
		}
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Room} room Room the door is in.
	 * @returns {void}
	 */
	renderTrap(context, room) {
		context.save();
		context.filter = `brightness(${room.tileset.doorTrap.brightness})`;

		for (const { col, row } of this.tiles) {
			for (const spot of room.tileset.doorTrap.spots) {
				room.tiles.doorTrap.render(
					context,
					room.offsetX + col * room.tileSize + spot.x,
					room.offsetY + row * room.tileSize + spot.y,
				);
			}
		}

		context.restore();
	}

	/**
	 * Fills the doorway with white light that spills into the room as light
	 * blue, slowly pulsing.
	 *
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @param {Room} room Room the door is in.
	 * @returns {void}
	 */
	renderGlow(context, room) {
		const { offsetX, offsetY, tileSize } = room;
		const first = this.tiles[0];
		const x = offsetX + first.col * tileSize;
		const y = offsetY + first.row * tileSize;
		const width = this.tiles.length * tileSize; // Only top and bottom have two.
		const centerX = x + width / 2;
		const centerY = y + tileSize / 2;
		const pulse = 0.85 + 0.15 * Math.sin(this.elapsed * 3); // 0.7 to 1.

		context.save();
		// Keep the light inside the room, off the hearts above it.
		context.beginPath();
		context.rect(
			offsetX,
			offsetY,
			room.columns * tileSize,
			room.rows * tileSize,
		);
		context.clip();

		const light = context.createRadialGradient(
			centerX,
			centerY,
			0,
			centerX,
			centerY,
			GLOW_REACH * pulse,
		);
		light.addColorStop(0, "rgba(255, 255, 255, 0.95)");
		light.addColorStop(0.3, "rgba(190, 232, 255, 0.6)");
		light.addColorStop(1, "rgba(120, 200, 255, 0)");
		context.fillStyle = light;
		context.fillRect(
			centerX - GLOW_REACH,
			centerY - GLOW_REACH,
			GLOW_REACH * 2,
			GLOW_REACH * 2,
		);

		context.fillStyle = "#f4fcff";
		context.fillRect(x, y, width, tileSize);
		context.restore();
	}
}

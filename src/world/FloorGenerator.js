import { pickRandomElement } from "@lib/Random.js";

export const FLOOR_GRID_SIZE = 9; // The floor map is 9x9 room slots.
const ROOM_COUNT = 9; // Rooms per floor, start and boss included.
const BIAS_CHANCE = 0.5; // How often a floor grows in its favourite direction.
const MAX_ATTEMPTS = 500; // Tries before giving up on a stuck floor.

/** @typedef {"start" | "normal" | "boss"} RoomType */

/**
 * One room slot on the floor map.
 *
 * @typedef {object} FloorCell
 * @property {number} col Column on the floor map.
 * @property {number} row Row on the floor map.
 * @property {number} depth Rooms walked from the start room to reach this one.
 * @property {RoomType} type What this room is for.
 * @property {Set<Facing>} doors Sides that lead to a neighbouring room.
 */

/** @type {readonly { side: Facing; opposite: Facing; col: number; row: number }[]} */
export const DIRECTIONS = [
	{ side: "up", opposite: "down", col: 0, row: -1 },
	{ side: "down", opposite: "up", col: 0, row: 1 },
	{ side: "left", opposite: "right", col: -1, row: 0 },
	{ side: "right", opposite: "left", col: 1, row: 0 },
];

/**
 * @param {number} col Column on the floor map.
 * @param {number} row Row on the floor map.
 * @returns {string} Map key for that room slot.
 */
export function cellKey(col, row) {
	return `${col},${row}`;
}

/**
 * Builds a random floor: branching, connected rooms, with the start room in
 * the middle and the boss in the furthest dead end.
 *
 * @returns {Map<string, FloorCell>} Rooms, keyed by cellKey.
 */
export function generateFloor() {
	let floor = tryGenerateFloor();
	while (!floor) {
		floor = tryGenerateFloor();
	}
	return floor;
}

/** @returns {Map<string, FloorCell> | null} A floor, or null if it got stuck. */
function tryGenerateFloor() {
	const middle = Math.floor(FLOOR_GRID_SIZE / 2);
	/** @type {Map<string, FloorCell>} */
	const cells = new Map();
	cells.set(cellKey(middle, middle), {
		col: middle,
		row: middle,
		depth: 0,
		type: "start",
		doors: new Set(),
	});

	// Each floor leans one way, so some go mostly up, others mostly left...
	const favourite = pickRandomElement(DIRECTIONS);

	for (let i = 0; i < MAX_ATTEMPTS && cells.size < ROOM_COUNT; i++) {
		const from = pickRandomElement([...cells.values()]);
		const direction =
			Math.random() < BIAS_CHANCE ? favourite : pickRandomElement(DIRECTIONS);
		const col = from.col + direction.col;
		const row = from.row + direction.row;

		// Touching only `from` keeps rooms in branches instead of blobs.
		if (
			!isInside(col, row) ||
			cells.has(cellKey(col, row)) ||
			countNeighbours(cells, col, row) > 1
		) {
			continue;
		}

		from.doors.add(direction.side);
		cells.set(cellKey(col, row), {
			col,
			row,
			depth: from.depth + 1,
			type: "normal",
			doors: new Set([direction.opposite]),
		});
	}

	if (cells.size < ROOM_COUNT) {
		return null;
	}

	// The deepest room is always a dead end: a room past it would be deeper.
	const boss = [...cells.values()].reduce((deepest, cell) =>
		cell.depth > deepest.depth ? cell : deepest,
	);
	boss.type = "boss";

	return cells;
}

/**
 * @param {number} col Column on the floor map.
 * @param {number} row Row on the floor map.
 * @returns {boolean} Whether the slot is on the floor map.
 */
function isInside(col, row) {
	return col >= 0 && row >= 0 && col < FLOOR_GRID_SIZE && row < FLOOR_GRID_SIZE;
}

/**
 * @param {Map<string, FloorCell>} cells Rooms placed so far.
 * @param {number} col Column on the floor map.
 * @param {number} row Row on the floor map.
 * @returns {number} How many rooms are directly beside this slot.
 */
function countNeighbours(cells, col, row) {
	return DIRECTIONS.filter((direction) =>
		cells.has(cellKey(col + direction.col, row + direction.row)),
	).length;
}

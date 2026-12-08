/** Four cardinal neighbor offsets on the tile grid. */
const NEIGHBORS = [
	{ col: 1, row: 0 },
	{ col: -1, row: 0 },
	{ col: 0, row: 1 },
	{ col: 0, row: -1 },
];

/**
 * Produces a stable map key for a grid cell.
 *
 * @param {GridCell} cell Tile coordinate.
 * @returns {string} Key string.
 */
function cellKey(cell) {
	return `${cell.col},${cell.row}`;
}

/**
 * Manhattan distance heuristic for 4-way grid movement.
 *
 * @param {GridCell} a First cell.
 * @param {GridCell} b Second cell.
 * @returns {number} Manhattan distance in tiles.
 */
function heuristic(a, b) {
	return Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
}

/**
 * Checks whether a tile is in bounds and passable.
 *
 * @param {RoomContext} room Active room.
 * @param {GridCell} cell Candidate tile.
 * @param {GridCell} goal Goal tile (allowed even if a hazard sits on it).
 * @param {boolean} avoidHazards Whether to treat hazards as impassable.
 * @returns {boolean} True when the tile can be entered.
 */
function isWalkable(room, cell, goal, avoidHazards) {
	if (
		cell.col < 0 ||
		cell.row < 0 ||
		cell.col >= room.columns ||
		cell.row >= room.rows
	) {
		return false;
	}

	if (room.isSolidTile(cell.col, cell.row)) {
		return false;
	}

	const isGoal = cell.col === goal.col && cell.row === goal.row;
	if (avoidHazards && !isGoal && room.isHazardTile(cell.col, cell.row)) {
		return false;
	}

	return true;
}

/**
 * Returns the index of the cell with the smallest f-score in the open list.
 *
 * @param {readonly GridCell[]} openList Candidate cells.
 * @param {Map<string, number>} fScore Estimated total cost per cell key.
 * @returns {number} Index of the best candidate.
 */
function lowestScoreIndex(openList, fScore) {
	let bestIndex = 0;
	let bestScore = fScore.get(cellKey(openList[0])) ?? Infinity;

	for (let i = 1; i < openList.length; i++) {
		const score = fScore.get(cellKey(openList[i])) ?? Infinity;
		if (score < bestScore) {
			bestScore = score;
			bestIndex = i;
		}
	}

	return bestIndex;
}

/**
 * Walks backward through cameFrom to build the forward waypoint list.
 *
 * @param {Map<string, GridCell>} cameFrom Parent links by cell key.
 * @param {GridCell} goal Reached goal cell.
 * @returns {GridCell[]} Waypoints in travel order.
 */
function reconstructPath(cameFrom, goal) {
	/** @type {GridCell[]} */
	const path = [];
	/** @type {GridCell | undefined} */
	let current = goal;

	while (current && cameFrom.has(cellKey(current))) {
		path.push(current);
		current = cameFrom.get(cellKey(current));
	}

	path.reverse();
	return path;
}

/**
 * Runs A* search on the room's tile grid.
 *
 * @param {RoomContext} room Active room.
 * @param {GridCell} start Start cell.
 * @param {GridCell} goal Goal cell.
 * @param {boolean} avoidHazards Whether hazard tiles should be treated as blocked.
 * @returns {GridCell[]} Waypoints from start (exclusive) to goal (inclusive), or empty if unreachable.
 */
function search(room, start, goal, avoidHazards) {
	/** @type {GridCell[]} */
	const openList = [start];
	/** @type {Set<string>} */
	const closedSet = new Set();
	/** @type {Map<string, GridCell>} */
	const cameFrom = new Map();
	/** @type {Map<string, number>} */
	const gScore = new Map([[cellKey(start), 0]]);
	/** @type {Map<string, number>} */
	const fScore = new Map([[cellKey(start), heuristic(start, goal)]]);

	while (openList.length > 0) {
		const currentIndex = lowestScoreIndex(openList, fScore);
		const current = openList.splice(currentIndex, 1)[0];
		const currentKey = cellKey(current);

		if (current.col === goal.col && current.row === goal.row) {
			return reconstructPath(cameFrom, current);
		}

		closedSet.add(currentKey);

		for (const offset of NEIGHBORS) {
			const next = {
				col: current.col + offset.col,
				row: current.row + offset.row,
			};

			if (!isWalkable(room, next, goal, avoidHazards)) {
				continue;
			}

			const nextKey = cellKey(next);
			if (closedSet.has(nextKey)) {
				continue;
			}

			const tentativeG = (gScore.get(currentKey) ?? Infinity) + 1;
			if (tentativeG >= (gScore.get(nextKey) ?? Infinity)) {
				continue;
			}

			cameFrom.set(nextKey, current);
			gScore.set(nextKey, tentativeG);
			fScore.set(nextKey, tentativeG + heuristic(next, goal));

			if (!openList.some((cell) => cellKey(cell) === nextKey)) {
				openList.push(next);
			}
		}
	}

	return [];
}

/**
 * Finds a shortest grid path from start to goal using A*.
 * First tries to avoid all hazard tiles; if no safe route exists (e.g. the
 * player is standing inside a hazard), falls back to routing through hazards.
 *
 * @param {RoomContext} room Active room providing tile walkability.
 * @param {GridCell} start Starting tile coordinate.
 * @param {GridCell} goal Target tile coordinate.
 * @returns {GridCell[]} Ordered waypoints from the step after start to goal.
 */
export function findPath(room, start, goal) {
	if (start.col === goal.col && start.row === goal.row) {
		return [];
	}

	const safePath = search(room, start, goal, true);
	if (safePath.length > 0) {
		return safePath;
	}

	return search(room, start, goal, false);
}

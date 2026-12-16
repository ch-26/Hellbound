import { pickRandomElement } from "@lib/Random.js";

/** @import { RoomType } from "./FloorGenerator.js" */

// Room layouts: 20 columns x 11 rows.
// Tiles:   # wall   I lava pillar   H half pillar   . floor
// Hazards: L lava   T spike trap   ^ v < > fire jet (direction flame shoots)
// Spawns (floor underneath): p player   d training dummy
// Enemies: c chaser   s shooter   x charger

/** The original small test room. */
export const TEST_LAYOUT = [
	"####################",
	"#..................#",
	"#..I...........I...#",
	"#..................#",
	"#.......HH.....LL..#",
	"#.......HH.....LL..#",
	"#..................#",
	"#..I...........I...#",
	"#..................#",
	"#..................#",
	"####################",
];

/**
 * Demo room for testing features:
 * - left: open area with spike traps and a downward fire jet
 * - middle: wall with a one-tile gap, for collision and Charger wall stuns
 * - right: pillars for pathfinding, lava pool, and a leftward fire jet
 */
export const DEMO_LAYOUT = [
	"####################",
	"#p.....v.#.......c.#",
	"#....s...#..H...H..#",
	"#..T.....#.........#",
	"#........H...LLL...#",
	"#.........x...L....#",
	"#..T.....H...LLL...#",
	"#........#........<#",
	"#........#..H...H..#",
	"#........#.........#",
	"####################",
];

// Layouts for generated rooms. Room cuts the doors, so these are walled all
// around. Keep row 5 at both ends and columns 9-10 at the top and bottom clear:
// that's where doors open.

/** Where every floor starts: nothing dangerous. */
const START_LAYOUT = [
	"####################",
	"#..................#",
	"#..................#",
	"#...I..........I...#",
	"#..................#",
	"#........p.........#",
	"#..................#",
	"#...I..........I...#",
	"#..................#",
	"#..................#",
	"####################",
];

/** The boss needs space, so only the corners have cover. */
const BOSS_LAYOUT = [
	"####################",
	"#..................#",
	"#..I............I..#",
	"#..................#",
	"#..................#",
	"#..................#",
	"#..................#",
	"#..................#",
	"#..I............I..#",
	"#..................#",
	"####################",
];

const NORMAL_LAYOUTS = [
	// Pillars to hide behind.
	[
		"####################",
		"#..................#",
		"#..I............I..#",
		"#..................#",
		"#......H....H......#",
		"#.........c........#",
		"#......H....H......#",
		"#..................#",
		"#..I............I..#",
		"#..................#",
		"####################",
	],
	// A lava pool to fight around.
	[
		"####################",
		"#..................#",
		"#....s.............#",
		"#..................#",
		"#.......LLLL.......#",
		"#......LLLLLL......#",
		"#.......LLLL.......#",
		"#..................#",
		"#..............s...#",
		"#..................#",
		"####################",
	],
	// Spikes between two walls of pillars, with room to dodge a Charger.
	[
		"####################",
		"#..................#",
		"#...H..........H...#",
		"#...H...T..T...H...#",
		"#..................#",
		"#.........x........#",
		"#..................#",
		"#...H...T..T...H...#",
		"#...H..........H...#",
		"#..................#",
		"####################",
	],
];

/**
 * Picks what a room looks like inside.
 *
 * @param {RoomType} type What the room is for.
 * @returns {readonly string[]} Rows of tile characters.
 */
export function pickLayout(type) {
	if (type === "start") {
		return START_LAYOUT;
	}
	if (type === "boss") {
		return BOSS_LAYOUT;
	}
	return pickRandomElement(NORMAL_LAYOUTS);
}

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

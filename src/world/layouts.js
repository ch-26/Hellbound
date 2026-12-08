// Room layouts: 20 columns x 11 rows.
// Tiles:  # wall   I lava pillar   H half pillar   L lava   . floor
// Spawns (floor underneath): p player   d training dummy
// Reserved for enemies: c chaser   s shooter   x charger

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
 * - left: open area with dummies for sword combat
 * - middle: wall with a one-tile gap, for collision and Charger wall stuns
 * - right: pillars for pathfinding, and lava with a dummy beside it for hazards
 */
export const DEMO_LAYOUT = [
	"####################",
	"#p.......#.......c.#",
	"#....s...#..H...H..#",
	"#........#.........#",
	"#........H...LLL...#",
	"#.........x...L....#",
	"#........H...LLL...#",
	"#........#.........#",
	"#........#..H...H..#",
	"#........#.........#",
	"####################",
];

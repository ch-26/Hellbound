export const TILE_SIZE = 32;
export const ROOM_OFFSET_Y = 40; // Space for the HUD above the room.

const TEST_LAYOUT = [
	"####################",
	"#..................#",
	"#..R...........R...#",
	"#..................#",
	"#.......RR.........#",
	"#.......RR.........#",
	"#..................#",
	"#..R...........R...#",
	"#..................#",
	"####################",
];

/**
 * One room of a floor: a grid of tiles plus everything inside it.
 */
export default class Room {
	/**
	 * @param {readonly string[]} [layout=TEST_LAYOUT] Rows of tile characters.
	 */
	constructor(layout = TEST_LAYOUT) {
		this.layout = layout;
	}

	/**
	 * Whether the tile at a grid position blocks movement. Outside the grid counts as solid.
	 *
	 * @param {number} column Tile column.
	 * @param {number} row Tile row.
	 * @returns {boolean} Whether the tile is solid.
	 */
	isSolidTile(column, row) {
		const tile = this.layout[row]?.[column];
		return tile === undefined || tile === "#" || tile === "R";
	}

	/**
	 * Whether a rectangle overlaps any solid tile.
	 *
	 * @param {CollisionRectangle} rect Rectangle in canvas pixels.
	 * @returns {boolean} Whether it touches a wall or rock.
	 */
	collidesWithWall(rect) {
		const left = Math.floor(rect.x / TILE_SIZE);
		const right = Math.floor((rect.x + rect.width - 1) / TILE_SIZE);
		const top = Math.floor((rect.y - ROOM_OFFSET_Y) / TILE_SIZE);
		const bottom = Math.floor(
			(rect.y + rect.height - 1 - ROOM_OFFSET_Y) / TILE_SIZE,
		);

		for (let row = top; row <= bottom; row++) {
			for (let column = left; column <= right; column++) {
				if (this.isSolidTile(column, row)) {
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		const colors = { "#": "#4a1c1c", R: "#6b5a55", ".": "#2a0f0f" };

		this.layout.forEach((line, row) => {
			[...line].forEach((tile, column) => {
				context.fillStyle = colors[/** @type {"#" | "R" | "."} */ (tile)];
				context.fillRect(
					column * TILE_SIZE,
					ROOM_OFFSET_Y + row * TILE_SIZE,
					TILE_SIZE,
					TILE_SIZE,
				);
			});
		});
	}
}
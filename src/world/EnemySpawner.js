import { getRandomPositiveInteger, pickRandomElement } from "@lib/Random.js";
import Charger from "@src/entities/enemies/Charger.js";
import Chaser from "@src/entities/enemies/Chaser.js";
import Shooter from "@src/entities/enemies/Shooter.js";

/** @import Room from "@src/world/Room.js" */

/** Every enemy a normal room can hold. List one twice to see it more often. */
const ENEMY_TYPES = [Chaser, Shooter, Charger];

const MIN_DOOR_DISTANCE = 5; // Tiles, so nothing hits you as you walk in.
const MAX_ENEMIES = 5;

/**
 * Fills a room with random enemies in random places. Rooms further from the
 * start hold more of them.
 *
 * @param {GameServices} services Shared game services.
 * @param {Room} room Room to fill.
 * @param {number} depth How many rooms it is from the start.
 * @param {number} [floorIndex] Zero-based floor for sprite selection.
 * @returns {void}
 */
export function spawnRandomEnemies(services, room, depth, floorIndex = 0) {
	const spots = room
		.getFreeTiles()
		.filter((tile) =>
			room.doors.every((door) => door.getDistance(tile) >= MIN_DOOR_DISTANCE),
		);

	const base = 1 + Math.floor(depth / 2);
	const count = Math.min(
		getRandomPositiveInteger(base, base + 1),
		MAX_ENEMIES,
		spots.length,
	);

	for (let i = 0; i < count; i++) {
		const spot = pickRandomElement(spots);
		// Take the spot off the list, so two enemies never share one.
		spots.splice(spots.indexOf(spot), 1);

		const EnemyClass = pickRandomElement(ENEMY_TYPES);
		room.entities.push(
			new EnemyClass(
				services,
				room.offsetX + spot.col * room.tileSize,
				room.offsetY + spot.row * room.tileSize,
				floorIndex,
			),
		);
	}
}

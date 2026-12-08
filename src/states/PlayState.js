import Input from "@lib/Input.js";
import State from "@lib/State.js";
import { DEBUG_TOGGLE_KEY, HUD_HEIGHT, TILE_SIZE } from "@src/config.js";
import Entity from "@src/entities/Entity.js";
import Charger from "@src/entities/enemies/Charger.js";
import Chaser from "@src/entities/enemies/Chaser.js";
import Shooter from "@src/entities/enemies/Shooter.js";
import Player from "@src/entities/Player.js";
import { StateName } from "@src/enums.js";
import { drawDebugBox } from "@src/services/DebugDraw.js";
import Room from "@src/world/Room.js";


/**
 * Which layout letter spawns which enemy.
 *
 * @type {Record<string, new (services: GameServices, x: number, y: number) => Entity>}
 */
const ENEMY_SPAWNS = { c: Chaser, s: Shooter, x: Charger };
/**
 * Runs the game itself.
 *
 * @extends {State<unknown>}
 */
export default class PlayState extends State {
	/** @type {Room} */
	room = new Room(this.game);

	/** @type {Player} */
	player = new Player(this.game, this.room, 64, 120);

	

	/**
	 * @param {unknown} props Transition data.
	 * @returns {void}
	 */
	enter(props) {
		super.enter(props);
		this.room = new Room(this.game);

		const start = this.room.getSpawns("p")[0] ?? { x: 64, y: 96 };
		this.player = new Player(this.game, this.room, start.x, start.y);
		this.room.player = this.player;
		

		// Training dummies: a plain Entity draws as a grey box and flashes when hit.
		for (const spot of this.room.getSpawns("d")) {
			this.room.entities.push(
				new Entity(this.game, spot.x, spot.y, 32, 32, 999),
			);
		}
		for (const [marker, EnemyClass] of Object.entries(ENEMY_SPAWNS)) {
			for (const spot of this.room.getSpawns(marker)) {
				this.room.entities.push(new EnemyClass(this.game, spot.x, spot.y));
			}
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

		if (input.isKeyPressed(Input.KEYS.ENTER) || this.player.isDead) {
			stateMachine.change(StateName.GameOver);
			return;
		}

		this.player.update(dt);
		this.room.update(dt);
	}

	/**
	 * @param {CanvasRenderingContext2D} context Rendering context.
	 * @returns {void}
	 */
	render(context) {
		this.room.render(context);
		this.player.render(context);

		if (this.game.debug.isVisible) {
			this.renderDebug(context);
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
	}
}

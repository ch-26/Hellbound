import Input from "@lib/Input.js";
import Sprite from "@lib/Sprite.js";
import State from "@lib/State.js";
import { DEBUG_TOGGLE_KEY } from "@src/config.js";
import Entity from "@src/entities/Entity.js";
import Charger from "@src/entities/enemies/Charger.js";
import Chaser from "@src/entities/enemies/Chaser.js";
import Shooter from "@src/entities/enemies/Shooter.js";
import Player from "@src/entities/Player.js";
import { ImageName, SoundName, StateName } from "@src/enums.js";
import { drawDebugBox } from "@src/services/DebugDraw.js";
import Room from "@src/world/Room.js";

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
	/** @type {Room} */
	room = new Room(this.game);

	/** @type {Player} */
	player = new Player(this.game, this.room, 64, 120);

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
		this.room = new Room(this.game);
		this.room.onSoulCollected = () => {
			this.pendingLevelUps += 1;
		};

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
			this.game.music.stop();
			stateMachine.change(StateName.GameOver);
			return;
		}

		this.player.update(dt);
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
	}
}

// Every typedef used by more than one file goes in here, so the whole game
// shares one definition. A typedef only one file uses can stay in that file.

import type SpriteValue from "@lib/Sprite.js";
import type VectorValue from "@lib/Vector.js";
import type ChargerEntity from "./entities/enemies/Charger.js";

declare global {
	// Runtime class aliases used by JSDoc across the application.
	type Sprite = SpriteValue;
	type Vector = VectorValue;
	type Charger = ChargerEntity;

	/** One frame's rectangle on a sprite sheet, used by Sprite.loadByConfig(). */
	type SpriteFrameDefinition = {
		x: number;
		y: number;
		width: number;
		height: number;
	};

	/** Where every piece of a floor's look sits on its tileset image. */
	type Tileset = {
		/** Key of the image in ImageName. */
		readonly image: string;
		/** Top-left of the 64x64 ground block. */
		readonly floor: { readonly x: number; readonly y: number };
		/** Top-left of the 64x128 lava block. */
		readonly lava: { readonly x: number; readonly y: number };
		/** Top-left of the 88x32 horizontal wall strip. */
		readonly band: { readonly x: number; readonly y: number };
		/** The thin vertical wall. */
		readonly column: SpriteFrameDefinition;
		/** Obstacles by layout letter. footY is the row of the sprite that touches the ground. */
		readonly obstacles: Record<
			string,
			{ readonly frame: SpriteFrameDefinition; readonly footY: number }
		>;
		/** Stone slab under a spike trap. */
		/** Stone block a fire jet shoots from. */
		readonly jetBase: SpriteFrameDefinition;
		/** What blocks a locked door, and where to draw it inside each door tile. */
		readonly doorTrap: {
			/** 1 draws it as it is on the sheet. */
			readonly brightness: number;
			readonly frame: SpriteFrameDefinition;
			readonly spots: readonly { readonly x: number; readonly y: number }[];
		};
	};

	/** Cardinal facing direction for movement, aiming, and directional hazards. */
	type Facing = "up" | "down" | "left" | "right";

	/** One boss frame: where it is on its sheet and where it goes relative to the boss's anchor. */
	type BossFrameDefinition = {
		x: number;
		y: number;
		width: number;
		height: number;
		offsetX: number;
		offsetY: number;
	};

	/** A tile coordinate in room grid space. */
	type GridCell = {
		readonly col: number;
		readonly row: number;
	};

	/** Owner tag for projectiles so they only damage the opposing side. */
	type ProjectileOwnerType = "player" | "enemy";

	/** Minimal interface shared by anything that can take damage from attacks or hazards. */
	type DamageableEntity = {
		readonly position: Vector;
		readonly width: number;
		readonly height: number;
		readonly isDead: boolean;
		readonly isRemoved: boolean;
		getHitbox(): CollisionRectangle;
		getCenter(): Vector;
		takeDamage(
			amount: number,
			sourcePosition?: Vector,
			hitSound?: string,
		): void;
		update(dt: number, room: RoomContext): void;
		render(context: CanvasRenderingContext2D): void;
	};

	/** Minimal room contract used by entities, projectiles, hazards, and pathfinding. */
	type RoomContext = {
		readonly columns: number;
		readonly rows: number;
		readonly tileSize: number;
		readonly offsetX: number;
		readonly offsetY: number;
		isSolidTile(col: number, row: number): boolean;
		isHazardTile(col: number, row: number): boolean;
		isRectBlocked(rect: CollisionRectangle): boolean;
		worldToGrid(x: number, y: number): GridCell;
		gridToWorldCenter(col: number, row: number): Vector;
		spawnProjectile(projectile: ProjectileLike): void;
		getPlayer(): DamageableEntity;
		hitEnemy(
			target: DamageableEntity,
			damage: number,
			source: Vector,
			hitSound?: string,
		): void;
		getEntities(): readonly DamageableEntity[];
	};

	/** Projectile contract accepted by RoomContext.spawnProjectile(). */
	type ProjectileLike = {
		readonly owner: ProjectileOwnerType;
		readonly isRemoved: boolean;
		update(dt: number, room: RoomContext): void;
		render(context: CanvasRenderingContext2D): void;
	};

	/** Configuration passed when constructing a Projectile. */
	type ProjectileOptions = {
		readonly x: number;
		readonly y: number;
		readonly vx: number;
		readonly vy: number;
		readonly damage: number;
		readonly owner: ProjectileOwnerType;
		readonly size?: number;
		readonly color?: string;
		readonly sprites?: readonly Sprite[];
	};
	/** One upgrade card the player can be offered when they level up. */
	type UpgradeCard = {
		name: string;
		/** Key of the card's image in ImageName. */
		image: string;
		/** What the card does (see UpgradeType). Cards without one do nothing yet. */
		type?: string;
		/** Shown under the card while the mouse is over it. */
		description: string;
	};
}

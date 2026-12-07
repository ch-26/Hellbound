// Stable keys shared by states, asset manifests, and game services.

export const StateName = {
	TitleScreen: "title-screen",
	Instructions: "instructions",
	Play: "play",
	GameOver: "game-over",
};

export const FontName = {};

export const ImageName = {
	Player: "player",
	DemonChaser: "demon-chaser",
	ImpShooter: "imp-shooter",
	SmallSkullCharger: "small-skull-charger",
	Level1Tileset: "level-1-tileset",
};

export const SoundName = {};

export const Direction = /** @type {const} */ ({
	Up: "up",
	Down: "down",
	Left: "left",
	Right: "right",
});

export const EnemyType = /** @type {const} */ ({
	Chaser: "chaser",
	Shooter: "shooter",
	Charger: "charger",
});

export const ChargerStateName = /** @type {const} */ ({
	Idle: "idle",
	Windup: "windup",
	Charging: "charging",
	Stunned: "stunned",
	Dying: "dying",
});

export const HazardType = /** @type {const} */ ({
	SpikeTrap: "spike-trap",
	LavaTile: "lava-tile",
	FireJet: "fire-jet",
});

export const ProjectileOwner = /** @type {const} */ ({
	Player: "player",
	Enemy: "enemy",
});

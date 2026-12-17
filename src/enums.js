// Stable keys shared by states, asset manifests, and game services.

export const StateName = {
	TitleScreen: "title-screen",
	Instructions: "instructions",
	Play: "play",
	GameOver: "game-over",
	Victory: "victory",
	Upgrade: "upgrade",
};

export const FontName = {};

export const ImageName = {
	MenuBackground: "MenuBackground",
	MenuTitle: "MenuTitle",
	MenuButtons: "MenuButtons",
	SoulBar: "SoulBar",
	SoulDrop: "soul-drop",
	Player: "player",
	Heart: "heart",
	Shield: "shield",
	DemonChaser: "demon-chaser",
	FallenAngelChaser: "fallen-angel-chaser",
	DragonShooter: "dragon-shooter",
	LargeSkullCharger: "large-skull-charger",
	Level1Background: "level-1-background",
	Level2Background: "level-2-background",
	Level2Tileset: "level-2-tileset",
	ImpShooter: "imp-shooter",
	SmallSkullCharger: "small-skull-charger",
	Level1Tileset: "level-1-tileset",
	SpeedUpCard: "speed-up-card",
	AttackUpCard: "attack-up-card",
	DefenseUpCard: "defense-up-card",
	HealthUpCard: "health-up-card",
	SawCard: "saw-card",
	Saw: "saw",
	FireballCard: "fireball-card",
	DemonicArmCard: "demonic-arm-card",
	PlaceHolderCard: "place-holder-card",
	BossIdle1: "boss-idle-1",
	BossOpening: "boss-opening",
	BossFireBreath1: "boss-fire-breath-1",
	BossHandSlam1: "boss-hand-slam-1",
	BossTransition: "boss-transition",
	BossIdle2: "boss-idle-2",
	BossFireBreath2: "boss-fire-breath-2",
	BossHandSlam2: "boss-hand-slam-2",
	BossDeath: "boss-death",
	BossFireball: "boss-fireball",
	BossLasers: "boss-lasers",
	Level3Tileset: "level-3-tileset",
};

export const SoundName = {
	Healing: "healing",
	ShieldBlock: "shield-block",
	FleshHit: "flesh-hit",
	PlayerHurt: "player-hurt",
	BurnHurt: "burn-hurt",
	Slash1: "slash1",
	Slash2: "slash2",
	Level1Music: "level-1-music",
	Level2Music: "level-2-music",
	BossMusic: "bossfight",
};

export const Direction = /** @type {const} */ ({
	Up: "up",
	Down: "down",
	Left: "left",
	Right: "right",
});

export const PlayerStateName = {
	Idle: "idle",
	Walking: "walking",
};

/** A room's life, as in the README's Room diagram. */
export const RoomState = /** @type {const} */ ({
	Unvisited: "unvisited",
	Locked: "locked",
	Cleared: "cleared",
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

export const BossStateName = /** @type {const} */ ({
	Intro: "intro",
	Idle: "idle",
	FireBreath: "fire-breath",
	HandSlam: "hand-slam",
	Lasers: "lasers",
	Transition: "transition",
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

export const UpgradeType = /** @type {const} */ ({
	Speed: "speed",
	Attack: "attack",
	Defense: "defense",
	Health: "health",
	Saw: "saw",
	Fireball: "fireball",
	DemonicArm: "demonic-arm",
});

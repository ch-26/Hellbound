// Central manifest passed to Game while it constructs image, font, and sound services.
// Add an entry here for every asset in assets/, using a name from enums.js.

import { ImageName, SoundName } from "./enums.js";

/**
 * Font assets loaded during game initialization.
 *
 * @type {readonly FontDefinition[]}
 */
export const fontDefinitions = [];

/**
 * Image assets loaded during game initialization.
 *
 * @type {readonly ImageDefinition[]}
 */
export const imageDefinitions = [
	{
		name: ImageName.MenuBackground,
		path: "./assets/images/Extra Stuff Part 2/Hell Game Menu Background.png",
		width: 640,
		height: 640,
	},
	{
		name: ImageName.MenuTitle,
		path: "./assets/images/Extra Stuff Part 2/Hell Game Menu Title Card.png",
		width: 640,
		height: 128,
	},
	{
		name: ImageName.MenuButtons,
		path: "./assets/images/Extra Stuff Part 2/Hell Game Menu play and exit buttons.png",
		width: 128,
		height: 128,
	},
	{
		name: ImageName.SoulBar,
		path: "./assets/images/Extra Stuff Part 2/Hell Game Soul Bar.png",
		width: 64,
		height: 272,
	},
	{
		name: ImageName.SoulDrop,
		path: "./assets/images/SoulDrop.png",
		width: 64,
		height: 64,
	},
	{
		name: ImageName.Player,
		path: "./assets/images/player.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.DemonChaser,
		path: "./assets/images/demon-chaser.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.FallenAngelChaser,
		path: "./assets/images/fallen-angel-chaser.png",
		width: 320,
		height: 480,
	},
	{
		name: ImageName.DragonShooter,
		path: "./assets/images/dragon-shooter.png",
		width: 320,
		height: 480,
	},
	{
		name: ImageName.ImpShooter,
		path: "./assets/images/imp-shooter.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.LargeSkullCharger,
		path: "./assets/images/large-skull-charger.png",
		width: 320,
		height: 480,
	},
	{
		name: ImageName.SmallSkullCharger,
		path: "./assets/images/small-skull-charger.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.Level1Background,
		path: "./assets/images/level-1-background.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.Level1Tileset,
		path: "./assets/images/level-1-tileset.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.Level2Background,
		path: "./assets/images/level-2-background.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.Level2Tileset,
		path: "./assets/images/level-2-tileset.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.Heart,
		path: "./assets/images/heart.png",
		width: 43,
		height: 37,
	},
	{
		name: ImageName.SpeedUpCard,
		path: "./assets/images/speed-up-card.png",
		width: 86,
		height: 128,
	},
	{
		name: ImageName.AttackUpCard,
		path: "./assets/images/attack-up-card.png",
		width: 86,
		height: 128,
	},
	{
		name: ImageName.DefenseUpCard,
		path: "./assets/images/defense-up-card.png",
		width: 86,
		height: 128,
	},
	{
		name: ImageName.HealthUpCard,
		path: "./assets/images/health-up-card.png",
		width: 86,
		height: 128,
	},
	{
		name: ImageName.SawCard,
		path: "./assets/images/saw-card.png",
		width: 86,
		height: 128,
	},
	{
		name: ImageName.Saw,
		path: "./assets/images/saw.png",
		width: 27,
		height: 27,
	},
	{
		name: ImageName.FireballCard,
		path: "./assets/images/fireball-card.png",
		width: 86,
		height: 128,
	},
	{
		name: ImageName.DemonicArmCard,
		path: "./assets/images/demonic-arm-card.png",
		width: 86,
		height: 128,
	},
	{
		name: ImageName.PlaceHolderCard,
		path: "./assets/images/place-holder-card.png",
		width: 86,
		height: 128,
	},
	{
		name: ImageName.Shield,
		path: "./assets/images/shield.png",
		width: 39,
		height: 42,
	},
	{
		name: ImageName.BossIdle1,
		path: "./assets/images/boss-idle-1.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.BossOpening,
		path: "./assets/images/boss-opening.png",
		width: 320,
		height: 640,
	},
	{
		name: ImageName.BossFireBreath1,
		path: "./assets/images/boss-fire-breath-1.png",
		width: 320,
		height: 640,
	},
	{
		name: ImageName.BossHandSlam1,
		path: "./assets/images/boss-hand-slam-1.png",
		width: 640,
		height: 640,
	},
	{
		name: ImageName.BossTransition,
		path: "./assets/images/boss-transition.png",
		width: 640,
		height: 640,
	},
	{
		name: ImageName.BossIdle2,
		path: "./assets/images/boss-idle-2.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.BossFireBreath2,
		path: "./assets/images/boss-fire-breath-2.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.BossHandSlam2,
		path: "./assets/images/boss-hand-slam-2.png",
		width: 640,
		height: 640,
	},
	{
		name: ImageName.BossDeath,
		path: "./assets/images/boss-death.png",
		width: 320,
		height: 640,
	},
	{
		name: ImageName.BossFireball,
		path: "./assets/images/boss-fireball.png",
		width: 32,
		height: 64,
	},
	{
		name: ImageName.BossLasers,
		path: "./assets/images/boss-lasers.png",
		width: 64,
		height: 320,
	},
	{
		name: ImageName.Level3Tileset,
		path: "./assets/images/level-3-tileset.png",
		width: 320,
		height: 320,
	},
];

/**
 * Sound assets loaded during game initialization.
 *
 * @type {readonly SoundDefinition[]}
 */
export const soundDefinitions = [
	{
		name: SoundName.Healing,
		path: "./assets/sounds/healing.mp3",
		volume: 0.5,
		size: 2,
	},
	{
		name: SoundName.ShieldBlock,
		path: "./assets/sounds/shield-block.mp3",
		volume: 0.5,
		size: 2,
	},
	{
		name: SoundName.FleshHit,
		path: "./assets/sounds/flesh-hit.mp3",
		volume: 0.5,
		size: 3,
	},
	{
		name: SoundName.PlayerHurt,
		path: "./assets/sounds/player-hurt.mp3",
		volume: 0.5,
		size: 3,
	},
	{
		name: SoundName.BurnHurt,
		path: "./assets/sounds/burn-hurt.mp3",
		volume: 0.5,
		size: 3,
	},
	{
		name: SoundName.Slash1,
		path: "./assets/sounds/slash1.mp3",
		volume: 0.5,
		size: 2,
	},
	{
		name: SoundName.Slash2,
		path: "./assets/sounds/slash2.mp3",
		volume: 0.5,
		size: 2,
	},
	{
		name: SoundName.BossMusic,
		path: "./assets/sounds/bossfight.wav",
		volume: 0.4,
	},
	{
		name: SoundName.Level2Music,
		path: "./assets/sounds/Level2-track.wav",
		volume: 0.4,
	},
	{
		name: SoundName.Level1Music,
		path: "./assets/sounds/level-1-music.wav",
		volume: 0.4,
	},
];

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
];

/**
 * Sound assets loaded during game initialization.
 *
 * @type {readonly SoundDefinition[]}
 */
export const soundDefinitions = [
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
];

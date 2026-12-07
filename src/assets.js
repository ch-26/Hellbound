// Central manifest passed to Game while it constructs image, font, and sound services.
// Add an entry here for every asset in assets/, using a name from enums.js.

import { ImageName } from "./enums.js";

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
		path: "./assets/images/Hell Game Condemned Player.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.DemonChaser,
		path: "./assets/images/Hell Game Demon Chaser.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.ImpShooter,
		path: "./assets/images/Hell Game Imp Shooter.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.SmallSkullCharger,
		path: "./assets/images/Hell Game Small Skull Charger.png",
		width: 320,
		height: 320,
	},
	{
		name: ImageName.Level1Tileset,
		path: "./assets/images/Hell Game Level 1 Tilsets.png",
		width: 320,
		height: 320,
	},
];

/**
 * Sound assets loaded during game initialization.
 *
 * @type {readonly SoundDefinition[]}
 */
export const soundDefinitions = [];

import { ImageName } from "./enums.js";

// Where every boss frame sits on its sprite sheet. The sheets are hand-drawn
// on one canvas each, so frames are not on a regular grid. These numbers were
// measured from the PNGs: x/y/width/height is the frame on the sheet, and
// offsetX/offsetY is where its top-left corner goes relative to the boss's
// anchor (the middle of the teal line along the bottom of his wings), so
// every frame lines up when drawn at the same anchor.
// Fireball and laser offsets are relative to their own center instead.

/** @type {Record<string, { image: string; frames: BossFrameDefinition[] }>} */
export const BOSS_SHEETS = {
	idle1: {
		image: ImageName.BossIdle1,
		frames: [
			{ x: 16, y: 6, width: 291, height: 116, offsetX: -146, offsetY: -108 },
			{ x: 16, y: 152, width: 291, height: 116, offsetX: -146, offsetY: -108 },
		],
	},
	opening: {
		image: ImageName.BossOpening,
		frames: [
			{ x: 10, y: 16, width: 291, height: 154, offsetX: -148, offsetY: -146 },
			{ x: 10, y: 179, width: 291, height: 144, offsetX: -148, offsetY: -136 },
			{ x: 10, y: 346, width: 291, height: 116, offsetX: -146, offsetY: -108 },
		],
	},
	fireBreath1: {
		image: ImageName.BossFireBreath1,
		frames: [
			{ x: 15, y: 6, width: 292, height: 116, offsetX: -147, offsetY: -108 },
			{ x: 15, y: 151, width: 292, height: 116, offsetX: -146, offsetY: -108 },
			{ x: 15, y: 295, width: 292, height: 116, offsetX: -147, offsetY: -108 },
		],
	},
	handSlam1: {
		image: ImageName.BossHandSlam1,
		frames: [
			{ x: 15, y: 14, width: 291, height: 116, offsetX: -146, offsetY: -108 },
			{ x: 329, y: 14, width: 291, height: 116, offsetX: -144, offsetY: -107 },
			{ x: 15, y: 136, width: 291, height: 211, offsetX: -146, offsetY: -203 },
			{ x: 329, y: 136, width: 291, height: 211, offsetX: -144, offsetY: -203 },
			{ x: 15, y: 397, width: 291, height: 223, offsetX: -145, offsetY: -93 },
			{ x: 329, y: 397, width: 291, height: 223, offsetX: -145, offsetY: -93 },
		],
	},
	transition: {
		image: ImageName.BossTransition,
		frames: [
			{ x: 16, y: 6, width: 291, height: 116, offsetX: -146, offsetY: -108 },
			{ x: 334, y: 6, width: 292, height: 116, offsetX: -146, offsetY: -108 },
			{ x: 16, y: 135, width: 291, height: 117, offsetX: -146, offsetY: -109 },
			{ x: 334, y: 135, width: 292, height: 117, offsetX: -147, offsetY: -108 },
			{ x: 16, y: 268, width: 291, height: 122, offsetX: -146, offsetY: -113 },
			{ x: 334, y: 268, width: 292, height: 122, offsetX: -146, offsetY: -114 },
			{ x: 16, y: 406, width: 291, height: 121, offsetX: -146, offsetY: -113 },
			{ x: 334, y: 406, width: 292, height: 121, offsetX: -146, offsetY: -113 },
		],
	},
	idle2: {
		image: ImageName.BossIdle2,
		frames: [
			{ x: 10, y: 1, width: 291, height: 121, offsetX: -146, offsetY: -113 },
			{ x: 10, y: 145, width: 291, height: 121, offsetX: -146, offsetY: -113 },
		],
	},
	fireBreath2: {
		image: ImageName.BossFireBreath2,
		frames: [
			{ x: 10, y: 4, width: 291, height: 118, offsetX: -146, offsetY: -110 },
			{ x: 10, y: 145, width: 291, height: 121, offsetX: -146, offsetY: -113 },
		],
	},
	handSlam2: {
		image: ImageName.BossHandSlam2,
		frames: [
			{ x: 15, y: 14, width: 291, height: 116, offsetX: -146, offsetY: -108 },
			{ x: 329, y: 14, width: 291, height: 116, offsetX: -144, offsetY: -107 },
			{ x: 15, y: 136, width: 291, height: 211, offsetX: -146, offsetY: -203 },
			{ x: 329, y: 136, width: 291, height: 211, offsetX: -144, offsetY: -203 },
			{ x: 15, y: 397, width: 291, height: 223, offsetX: -145, offsetY: -93 },
			{ x: 329, y: 397, width: 291, height: 223, offsetX: -145, offsetY: -93 },
		],
	},
	death: {
		image: ImageName.BossDeath,
		frames: [
			{ x: 13, y: 10, width: 292, height: 121, offsetX: -146, offsetY: -113 },
			{ x: 13, y: 146, width: 292, height: 122, offsetX: -146, offsetY: -114 },
			{ x: 13, y: 291, width: 292, height: 116, offsetX: -146, offsetY: -108 },
			{ x: 13, y: 450, width: 292, height: 116, offsetX: -146, offsetY: -108 },
		],
	},
	fireball: {
		image: ImageName.BossFireball,
		frames: [
			{ x: 8, y: 2, width: 15, height: 16, offsetX: -7, offsetY: -8 },
			{ x: 8, y: 21, width: 15, height: 18, offsetX: -7, offsetY: -8 },
			{ x: 8, y: 42, width: 15, height: 18, offsetX: -7, offsetY: -8 },
		],
	},
	lasers: {
		image: ImageName.BossLasers,
		frames: [
			{ x: 7, y: 7, width: 16, height: 308, offsetX: -8, offsetY: -154 },
			{ x: 33, y: 7, width: 7, height: 308, offsetX: -3, offsetY: -154 },
			{ x: 50, y: 7, width: 7, height: 308, offsetX: -3, offsetY: -154 },
		],
	},
};

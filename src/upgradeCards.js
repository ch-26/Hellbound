import { ImageName } from "./enums.js";

/** Stat cards, offered on odd levels (1, 3, 5, ...). */
export const STAT_CARDS = [
	{ name: "Speed Up", image: ImageName.SpeedUpCard },
	{ name: "Attack Up", image: ImageName.AttackUpCard },
	{ name: "Defense Up", image: ImageName.DefenseUpCard },
	{ name: "Health Up", image: ImageName.HealthUpCard },
];

/** Ability cards, offered on even levels (2, 4, 6, ...). */
export const ABILITY_CARDS = [
	{ name: "Saw", image: ImageName.SawCard },
	{ name: "Demonic Arm", image: ImageName.DemonicArmCard },
	{ name: "Place Holder", image: ImageName.PlaceHolderCard },
];

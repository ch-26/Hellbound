import { ImageName, UpgradeType } from "./enums.js";
/** Stat cards, offered on odd levels (1, 3, 5, ...). */
export const STAT_CARDS = [
	{ name: "Speed Up", image: ImageName.SpeedUpCard, type: UpgradeType.Speed },
	{
		name: "Attack Up",
		image: ImageName.AttackUpCard,
		type: UpgradeType.Attack,
	},
	{
		name: "Defense Up",
		image: ImageName.DefenseUpCard,
		type: UpgradeType.Defense,
	},
	{
		name: "Health Up",
		image: ImageName.HealthUpCard,
		type: UpgradeType.Health,
	},
];

/** Ability cards, offered on even levels (2, 4, 6, ...). */
export const ABILITY_CARDS = [
	{ name: "Saw", image: ImageName.SawCard, type: UpgradeType.Saw },
	{
		name: "Demonic Arm",
		image: ImageName.DemonicArmCard,
		type: UpgradeType.DemonicArm,
	},
	{
		name: "Fireball",
		image: ImageName.FireballCard,
		type: UpgradeType.Fireball,
	},
];

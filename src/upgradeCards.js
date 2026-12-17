import { ImageName, UpgradeType } from "./enums.js";

/** Common stat cards: each card slot is one of these when the rare roll fails. */
export const STAT_CARDS = [
	{
		name: "Speed Up",
		image: ImageName.SpeedUpCard,
		type: UpgradeType.Speed,
		description: "Move 20% faster.",
	},
	{
		name: "Attack Up",
		image: ImageName.AttackUpCard,
		type: UpgradeType.Attack,
		description: "Your sword deals 20% more damage.",
	},
	{
		name: "Defense Up",
		image: ImageName.DefenseUpCard,
		type: UpgradeType.Defense,
		description: "Gain a shield that blocks one hit.",
	},
	{
		name: "Health Up",
		image: ImageName.HealthUpCard,
		type: UpgradeType.Health,
		description: "Heal one heart.",
	},
];

/** Rare ability cards: each card slot has ABILITY_CARD_CHANCE to be one of these. */
export const ABILITY_CARDS = [
	{
		name: "Saw",
		image: ImageName.SawCard,
		type: UpgradeType.Saw,
		description: "A saw circles you and cuts enemies. Pick again for one more.",
	},
	{
		name: "Demonic Arm",
		image: ImageName.DemonicArmCard,
		type: UpgradeType.DemonicArm,
		description: "Your sword turns black and grows 33% bigger. Stacks.",
	},
	{
		name: "Fireball",
		image: ImageName.FireballCard,
		type: UpgradeType.Fireball,
		description:
			"Hold Space to shoot fireballs where you face. Pick again for one more.",
	},
];

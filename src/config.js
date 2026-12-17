// The fixed logical resolution of the game (20 x 12 tiles at 32px each).
export const CANVAS_WIDTH = 640;
export const CANVAS_HEIGHT = 384;

// Keep pixel-art sprites crisp when the canvas scales.
export const PIXEL_ART = true;

// Press this key in game to show or hide the debug panel.
export const DEBUG_TOGGLE_KEY = "B";

// Tile and room layout dimensions.
export const TILE_SIZE = 32;
export const HUD_HEIGHT = 32;
export const ROOM_COLUMNS = 20;
export const ROOM_ROWS = 11;

// Entity combat and feedback defaults.
export const ENTITY_FLASH_DURATION = 0.12;
export const ENEMY_KNOCKBACK_SPEED = 180;
export const ENEMY_KNOCKBACK_DURATION = 0.14;
export const ENEMY_DEATH_DURATION = 0.35;

// Chaser enemy tuning.
export const CHASER_HEALTH = 3;
export const CHASER_SPEED = 68;
export const CHASER_DAMAGE = 1;
export const CHASER_SOUL_VALUE = 1;
export const CHASER_REPATH_INTERVAL = 0.25;

// Shooter enemy tuning.
export const SHOOTER_HEALTH = 3;
export const SHOOTER_DAMAGE = 1;
export const SHOOTER_SOUL_VALUE = 2;
export const SHOOTER_FIRE_INTERVAL = 2.0;
export const SHOOTER_PROJECTILE_SPEED = 150;
export const SHOOTER_PROJECTILE_DAMAGE = 1;

// Charger enemy tuning (matches README state diagram timers).
export const CHARGER_HEALTH = 4;
export const CHARGER_DAMAGE = 1;
export const CHARGER_SOUL_VALUE = 2;
export const CHARGER_WINDUP_DURATION = 0.5;
export const CHARGER_CHARGE_SPEED = 240;
export const CHARGER_STUN_DURATION = 1.5;
export const CHARGER_ALIGNMENT_TOLERANCE = 18;

// Hazard tuning.
export const HAZARD_DAMAGE_COOLDOWN = 0.6;
export const SPIKE_TRAP_DAMAGE = 1;
export const SPIKE_TRAP_RETRACTED_DURATION = 1.8;
export const SPIKE_TRAP_WARNING_DURATION = 0.45;
export const SPIKE_TRAP_ACTIVE_DURATION = 1.0;

export const LAVA_TILE_DAMAGE = 1;

export const FIRE_JET_DAMAGE = 1;
export const FIRE_JET_IDLE_DURATION = 2.0;
export const FIRE_JET_WARNING_DURATION = 0.5;
export const FIRE_JET_ACTIVE_DURATION = 1.2;
export const FIRE_JET_MAX_TILES = 4;

// Chance for each upgrade card to be a rare ability card instead of a stat card.
export const ABILITY_CARD_CHANCE = 0.24;

// Each stat upgrade adds this much of the base value (0.2 = +20%).
export const UPGRADE_BONUS = 0.2;

// Saw upgrade: a saw that circles the player.
export const SAW_ORBIT_RADIUS = 36; // Pixels from the player's center.
export const SAW_ORBIT_DURATION = 1.2; // Seconds for one full circle.
export const SAW_DAMAGE = 1;
export const SAW_SIZE = 22; // Hitbox size in pixels (the sprite is 27x27).
export const SAW_HIT_COOLDOWN = 0.5; // Seconds before it can hurt the same enemy again.

// Fireball upgrade: press Space to shoot a fireball where the player is facing.
export const FIREBALL_SPEED = 220; // Pixels per second.
export const FIREBALL_DAMAGE = 1;

// Demonic Arm upgrade: the sword turns black and each pick makes it this much bigger.
export const DEMONIC_ARM_BONUS = 0.33;

// Boss (Satan) tuning.
export const BOSS_HEALTH = 50; // He can only be hurt on his slammed-down arm.
export const BOSS_ATTACK_DELAY = [1.6, 1.0]; // Seconds of idle between attacks, phase 1 / phase 2.
export const BOSS_FIREBALL_COUNT = [3, 5]; // Fireballs per fire breath, phase 1 / phase 2.
export const BOSS_FIREBALL_SPEED = [140, 175]; // Pixels per second, phase 1 / phase 2.
export const BOSS_FIREBALL_SPREAD = 0.3; // Radians between fireballs in one breath.
export const BOSS_SLAM_DAMAGE = 1;
export const BOSS_LASER_WARNING = 0.8; // Seconds the faint warning beams blink.
export const BOSS_LASER_DURATION = 0.5; // Seconds the real beams hurt.
export const BOSS_LASER_DAMAGE = 1;

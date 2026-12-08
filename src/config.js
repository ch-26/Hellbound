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

// Each stat upgrade adds this much of the base value (0.2 = +20%).
export const UPGRADE_BONUS = 0.2;

import { Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

export const SCREEN_WIDTH = width;
export const SCREEN_HEIGHT = height;

// Lane layout — 3 lanes centered on screen
export const LANE_COUNT = 3;
export const LANE_WIDTH = width / LANE_COUNT;
export const LANE_CENTERS: readonly number[] = [
  LANE_WIDTH * 0.5,
  LANE_WIDTH * 1.5,
  LANE_WIDTH * 2.5,
] as const;

// Player
export const PLAYER_SIZE = 44;
export const PLAYER_Y = height * 0.72; // fixed vertical position
export const PLAYER_LANE_ANIM_MS = 180; // swipe-to-lane transition duration

// Obstacles
export const OBSTACLE_WIDTH = 52;
export const OBSTACLE_HEIGHT = 52;
export const OBSTACLE_SPAWN_Y = -OBSTACLE_HEIGHT - 20;

// Physics — speed in px/tick, tick = ~16ms (60fps)
export const BASE_SPEED = 7; // px per frame at start
export const MAX_SPEED = 22;
export const SPEED_INCREMENT = 0.003; // added each frame

// Difficulty
export const INITIAL_SPAWN_INTERVAL_MS = 1400;
export const MIN_SPAWN_INTERVAL_MS = 600;
export const SPAWN_INTERVAL_DECREMENT = 0.4; // ms per frame reduction

// Scoring
export const SCORE_PER_FRAME = 1;
export const COMBO_THRESHOLD = 5; // dodges before combo activates
export const COMBO_MULTIPLIER = 2;

// Lives
export const INITIAL_LIVES = 3;

// Collision — shrink hitbox for forgiving feel
export const COLLISION_SHRINK = 10;

// Ground
export const GROUND_Y = height * 0.8;
export const GROUND_STRIPE_COUNT = 8;

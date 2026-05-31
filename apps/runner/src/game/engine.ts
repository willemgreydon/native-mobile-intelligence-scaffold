import {
  BASE_SPEED,
  COLLISION_SHRINK,
  COMBO_THRESHOLD,
  INITIAL_LIVES,
  INITIAL_SPAWN_INTERVAL_MS,
  LANE_CENTERS,
  MAX_SPEED,
  MIN_SPAWN_INTERVAL_MS,
  OBSTACLE_HEIGHT,
  OBSTACLE_WIDTH,
  PLAYER_SIZE,
  PLAYER_Y,
  SCORE_PER_FRAME,
  SPAWN_INTERVAL_DECREMENT,
  SPEED_INCREMENT,
} from "./constants";
import type { GameState, Lane, Obstacle, ObstacleShape } from "./types";

let obstacleIdCounter = 0;

export function makeInitialState(highscore: number): GameState {
  obstacleIdCounter = 0;
  return {
    phase: "idle",
    playerLane: 1,
    obstacles: [],
    score: 0,
    highscore,
    lives: INITIAL_LIVES,
    combo: 1,
    dodgeStreak: 0,
    speed: BASE_SPEED,
    spawnIntervalMs: INITIAL_SPAWN_INTERVAL_MS,
    frameCount: 0,
  };
}

export function startGame(state: GameState): GameState {
  return { ...state, phase: "countdown" };
}

export function beginPlaying(state: GameState): GameState {
  return { ...state, phase: "playing" };
}

const SHAPES: ObstacleShape[] = ["block", "spike", "wall"];

function pickShape(speed: number): ObstacleShape {
  if (speed < 12) return "block";
  if (speed < 17) return SHAPES[Math.floor(Math.random() * 2)] as ObstacleShape;
  return SHAPES[Math.floor(Math.random() * 3)] as ObstacleShape;
}

function spawnObstacle(state: GameState): GameState {
  // "wall" blocks two lanes — pick open lane for player guaranteed gap
  const shape = pickShape(state.speed);
  let lanes: Lane[];

  if (shape === "wall") {
    // block 2 random lanes, leave exactly 1 open
    const openLane = Math.floor(Math.random() * 3) as Lane;
    lanes = ([0, 1, 2] as Lane[]).filter((l) => l !== openLane);
  } else {
    // 1 obstacle in a random lane
    const lane = Math.floor(Math.random() * 3) as Lane;
    lanes = [lane];
  }

  const newObstacles: Obstacle[] = lanes.map((lane) => ({
    id: `obs_${obstacleIdCounter++}`,
    lane,
    y: -OBSTACLE_HEIGHT - 20,
    shape,
    dodged: false,
  }));

  return { ...state, obstacles: [...state.obstacles, ...newObstacles] };
}

function checkCollision(playerLane: Lane, obs: Obstacle): boolean {
  if (obs.lane !== playerLane) return false;
  if (obs.dodged) return false;

  // Player hitbox center
  const playerTop = PLAYER_Y - PLAYER_SIZE / 2 + COLLISION_SHRINK;
  const playerBottom = PLAYER_Y + PLAYER_SIZE / 2 - COLLISION_SHRINK;

  // Obstacle hitbox — LANE_CENTERS gives x, y is obs.y
  const obsTop = obs.y + COLLISION_SHRINK;
  const obsBottom = obs.y + OBSTACLE_HEIGHT - COLLISION_SHRINK;

  return playerBottom >= obsTop && playerTop <= obsBottom;
}

export interface TickResult {
  state: GameState;
  hitObstacleIds: string[];
  dodgedObstacleIds: string[];
  shouldHapticDodge: boolean;
  shouldHapticHit: boolean;
}

export function tick(
  state: GameState,
  elapsedMs: number,
  lastSpawnMs: number,
): { result: TickResult; nextSpawnMs: number } {
  if (state.phase !== "playing") {
    return { result: { state, hitObstacleIds: [], dodgedObstacleIds: [], shouldHapticDodge: false, shouldHapticHit: false }, nextSpawnMs: lastSpawnMs };
  }

  const frameCount = state.frameCount + 1;

  // Ramp speed
  const speed = Math.min(state.speed + SPEED_INCREMENT, MAX_SPEED);

  // Ramp spawn interval (make it harder)
  const spawnIntervalMs = Math.max(
    state.spawnIntervalMs - SPAWN_INTERVAL_DECREMENT,
    MIN_SPAWN_INTERVAL_MS,
  );

  // Move obstacles downward
  const movedObstacles = state.obstacles.map((obs) => ({
    ...obs,
    y: obs.y + speed,
  }));

  // Detect hits and dodges
  const hitObstacleIds: string[] = [];
  const dodgedObstacleIds: string[] = [];

  const processedObstacles = movedObstacles.map((obs) => {
    if (obs.dodged) return obs;

    // Passed player y = successfully dodged
    const playerBottom = PLAYER_Y + PLAYER_SIZE / 2;
    if (obs.y > playerBottom && !obs.dodged) {
      dodgedObstacleIds.push(obs.id);
      return { ...obs, dodged: true };
    }

    if (checkCollision(state.playerLane, obs)) {
      hitObstacleIds.push(obs.id);
      return { ...obs, dodged: true };
    }

    return obs;
  });

  // Cull off-screen obstacles
  const activeObstacles = processedObstacles.filter(
    (obs) => obs.y < PLAYER_Y + OBSTACLE_HEIGHT + 80,
  );

  // Score
  const score = state.score + SCORE_PER_FRAME * state.combo;

  // Lives & streak
  let lives = state.lives;
  let dodgeStreak = state.dodgeStreak;
  let combo = state.combo;

  if (hitObstacleIds.length > 0) {
    lives = Math.max(0, lives - 1);
    dodgeStreak = 0;
    combo = 1;
  }

  if (dodgedObstacleIds.length > 0) {
    dodgeStreak += 1;
    if (dodgeStreak >= COMBO_THRESHOLD) {
      combo = 2;
    }
  }

  const phase = lives === 0 ? "dead" : "playing";
  const highscore = Math.max(state.highscore, Math.floor(score));

  // Spawn check
  let nextSpawnMs = lastSpawnMs;
  let nextObstacles = activeObstacles;
  if (elapsedMs - lastSpawnMs >= spawnIntervalMs) {
    const spawned = spawnObstacle({ ...state, obstacles: activeObstacles });
    nextObstacles = spawned.obstacles;
    nextSpawnMs = elapsedMs;
  }

  const nextState: GameState = {
    ...state,
    phase,
    obstacles: nextObstacles,
    score,
    highscore,
    lives,
    combo,
    dodgeStreak,
    speed,
    spawnIntervalMs,
    frameCount,
  };

  return {
    result: {
      state: nextState,
      hitObstacleIds,
      dodgedObstacleIds,
      shouldHapticDodge: dodgedObstacleIds.length > 0,
      shouldHapticHit: hitObstacleIds.length > 0,
    },
    nextSpawnMs,
  };
}

export function swipeLane(state: GameState, direction: "left" | "right"): GameState {
  if (state.phase !== "playing") return state;
  const current = state.playerLane;
  const next: Lane =
    direction === "left"
      ? (Math.max(0, current - 1) as Lane)
      : (Math.min(2, current + 1) as Lane);
  if (next === current) return state;
  return { ...state, playerLane: next };
}

export function pauseGame(state: GameState): GameState {
  if (state.phase !== "playing") return state;
  return { ...state, phase: "paused" };
}

export function resumeGame(state: GameState): GameState {
  if (state.phase !== "paused") return state;
  return { ...state, phase: "playing" };
}

export type Lane = 0 | 1 | 2;

export type ObstacleShape = "block" | "spike" | "wall";

export interface Obstacle {
  id: string;
  lane: Lane;
  y: number;
  shape: ObstacleShape;
  dodged: boolean;
}

export type GamePhase = "idle" | "countdown" | "playing" | "dead" | "paused";

export interface GameState {
  phase: GamePhase;
  playerLane: Lane;
  obstacles: Obstacle[];
  score: number;
  highscore: number;
  lives: number;
  combo: number;
  dodgeStreak: number;
  speed: number;
  spawnIntervalMs: number;
  frameCount: number;
}

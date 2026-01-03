export interface Vector2 {
  x: number;
  y: number;
}

export interface Rectangle {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface Entity {
  position: Vector2;
  velocity: Vector2;
  width: number;
  height: number;
}

export interface PlayerState {
  isJumping: boolean;
  isGrounded: boolean;
  facingRight: boolean;
  animationFrame: number;
}

export interface PlatformData {
  x: number;
  y: number;
  width: number;
  height: number;
  type: 'ground' | 'floating' | 'cookie';
}

export interface CollectibleData {
  x: number;
  y: number;
  type: 'candy' | 'lollipop' | 'star';
  collected: boolean;
}

export interface LevelData {
  width: number;
  height: number;
  playerStart: Vector2;
  platforms: PlatformData[];
  collectibles: CollectibleData[];
  backgroundColor: string;
}

export interface GameState {
  screen: 'title' | 'playing' | 'gameover';
  lives: number;
  score: number;
  time: number;
}

export interface InputState {
  left: boolean;
  right: boolean;
  jump: boolean;
}

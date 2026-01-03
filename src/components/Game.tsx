import { useEffect, useRef, useCallback } from 'react';
import { GameLoop } from '../engine/GameLoop';
import { InputManager } from '../engine/InputManager';
import { Renderer } from '../engine/Renderer';
import { Player } from '../entities/Player';
import { Platform } from '../entities/Platform';
import { Collectible } from '../entities/Collectible';
import { Level1 } from '../levels/Level1';
import { drawBackground } from '../assets/sprites';
import { getEntityRect, checkCollectibleCollision } from '../engine/Physics';
import { LevelData } from '../types/game';
import GameUI from './GameUI';

interface GameProps {
  onGameOver: () => void;
}

export default function Game({ onGameOver }: GameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<GameLoop | null>(null);
  const inputManagerRef = useRef<InputManager | null>(null);
  const playerRef = useRef<Player | null>(null);
  const platformsRef = useRef<Platform[]>([]);
  const collectiblesRef = useRef<Collectible[]>([]);
  const rendererRef = useRef<Renderer | null>(null);
  const cameraRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);
  const scoreRef = useRef(0);
  const livesRef = useRef(3);
  const gameTimeRef = useRef(0);
  const levelRef = useRef<LevelData>(Level1);

  // Force re-render for UI updates
  const forceUpdate = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.setAttribute('data-score', String(scoreRef.current));
      canvas.setAttribute('data-lives', String(livesRef.current));
      canvas.setAttribute('data-time', String(Math.floor(gameTimeRef.current / 1000)));
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Initialize
    const renderer = new Renderer(canvas);
    rendererRef.current = renderer;

    const inputManager = new InputManager();
    inputManagerRef.current = inputManager;
    inputManager.start();

    // Load level
    const level = levelRef.current;
    const player = new Player(level.playerStart);
    playerRef.current = player;

    const platforms = level.platforms.map((p) => new Platform(p));
    platformsRef.current = platforms;

    const collectibles = level.collectibles.map((c) => new Collectible({ ...c }));
    collectiblesRef.current = collectibles;

    // Game update
    const update = (deltaTime: number) => {
      if (!playerRef.current || !inputManagerRef.current) return;

      timeRef.current += deltaTime;
      gameTimeRef.current += deltaTime;

      const input = inputManagerRef.current.getState();
      const platformData = platformsRef.current.map((p) => p.data);

      // Update player
      playerRef.current.update(input, platformData, deltaTime);

      // Update collectibles
      collectiblesRef.current.forEach((c) => c.update(deltaTime));

      // Check collectible collisions
      const playerRect = getEntityRect(playerRef.current);
      collectiblesRef.current.forEach((c) => {
        if (!c.data.collected && checkCollectibleCollision(playerRect, c.data)) {
          scoreRef.current += c.collect();
        }
      });

      // Update camera to follow player
      const targetCameraX = playerRef.current.position.x - renderer.width / 2 + playerRef.current.width / 2;
      cameraRef.current.x += (targetCameraX - cameraRef.current.x) * 0.1;

      // Clamp camera
      cameraRef.current.x = Math.max(0, Math.min(cameraRef.current.x, level.width - renderer.width));

      // Check if player fell off
      if (playerRef.current.position.y > level.height + 100) {
        livesRef.current--;
        if (livesRef.current <= 0) {
          onGameOver();
        } else {
          playerRef.current.reset(level.playerStart);
          cameraRef.current.x = 0;
        }
      }

      // Keep player in bounds
      if (playerRef.current.position.x < 0) {
        playerRef.current.position.x = 0;
        playerRef.current.velocity.x = 0;
      }
      if (playerRef.current.position.x + playerRef.current.width > level.width) {
        playerRef.current.position.x = level.width - playerRef.current.width;
        playerRef.current.velocity.x = 0;
      }

      forceUpdate();
    };

    // Game render
    const render = () => {
      if (!rendererRef.current || !playerRef.current) return;

      const ctx = canvas.getContext('2d')!;
      ctx.save();

      // Draw background (no camera offset for parallax effect)
      drawBackground(rendererRef.current, timeRef.current);

      // Apply camera transform
      ctx.translate(-cameraRef.current.x, -cameraRef.current.y);

      // Draw platforms
      platformsRef.current.forEach((p) => p.render(rendererRef.current!));

      // Draw collectibles
      collectiblesRef.current.forEach((c) => c.render(rendererRef.current!));

      // Draw player
      playerRef.current.render(rendererRef.current);

      ctx.restore();
    };

    // Start game loop
    const gameLoop = new GameLoop(update, render);
    gameLoopRef.current = gameLoop;
    gameLoop.start();

    return () => {
      gameLoop.stop();
      inputManager.stop();
    };
  }, [onGameOver, forceUpdate]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="block border-4 border-pink-400 rounded-lg shadow-2xl"
      />
      <GameUI
        lives={livesRef.current}
        score={scoreRef.current}
        time={Math.floor(gameTimeRef.current / 1000)}
      />
    </div>
  );
}

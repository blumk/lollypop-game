// Canvas-based sprite drawing utilities
// All sprites are drawn procedurally to avoid external assets

import { Renderer } from '../engine/Renderer';

export function drawCloud(renderer: Renderer, x: number, y: number, scale: number = 1): void {
  const s = scale;
  renderer.drawCircle(x, y, 20 * s, '#FFF');
  renderer.drawCircle(x - 20 * s, y + 5 * s, 15 * s, '#FFF');
  renderer.drawCircle(x + 20 * s, y + 5 * s, 15 * s, '#FFF');
  renderer.drawCircle(x - 10 * s, y - 5 * s, 12 * s, '#FFF');
  renderer.drawCircle(x + 10 * s, y - 5 * s, 12 * s, '#FFF');
}

export function drawCandyCane(renderer: Renderer, x: number, y: number): void {
  // Vertical part
  for (let i = 0; i < 5; i++) {
    const color = i % 2 === 0 ? '#FF0000' : '#FFF';
    renderer.drawRect(x, y + i * 10, 10, 10, color);
  }
  // Hook part
  renderer.drawCircle(x + 15, y, 10, '#FF0000');
  renderer.drawCircle(x + 15, y, 5, '#FFF');
}

export function drawHeart(renderer: Renderer, x: number, y: number, size: number = 16): void {
  const s = size / 16;
  renderer.drawCircle(x - 4 * s, y, 5 * s, '#FF1493');
  renderer.drawCircle(x + 4 * s, y, 5 * s, '#FF1493');
  // Triangle bottom
  renderer.drawCircle(x, y + 6 * s, 6 * s, '#FF1493');
}

export function drawBackground(renderer: Renderer, time: number): void {
  // Gradient sky
  renderer.drawGradientBackground('#87CEEB', '#E0F6FF');

  // Animated clouds
  const cloudOffset = (time / 50) % renderer.width;
  drawCloud(renderer, (100 + cloudOffset) % (renderer.width + 100) - 50, 80, 1);
  drawCloud(renderer, (350 + cloudOffset * 0.7) % (renderer.width + 100) - 50, 120, 0.8);
  drawCloud(renderer, (600 + cloudOffset * 0.5) % (renderer.width + 100) - 50, 60, 1.2);
  drawCloud(renderer, (900 + cloudOffset * 0.6) % (renderer.width + 100) - 50, 100, 0.9);

  // Decorative candy canes in background
  drawCandyCane(renderer, 50, 500);
  drawCandyCane(renderer, 800, 480);
  drawCandyCane(renderer, 1100, 490);
}

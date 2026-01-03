import { CollectibleData } from '../types/game';
import { Renderer } from '../engine/Renderer';

export class Collectible {
  data: CollectibleData;
  private animationTimer: number = 0;
  private bobOffset: number = 0;

  constructor(data: CollectibleData) {
    this.data = data;
  }

  update(deltaTime: number): void {
    if (this.data.collected) return;

    this.animationTimer += deltaTime;
    this.bobOffset = Math.sin(this.animationTimer / 200) * 3;
  }

  render(renderer: Renderer): void {
    if (this.data.collected) return;

    const { x, y, type } = this.data;
    const adjustedY = y + this.bobOffset;

    switch (type) {
      case 'candy':
        this.drawCandy(renderer, x, adjustedY);
        break;
      case 'lollipop':
        this.drawLollipop(renderer, x, adjustedY);
        break;
      case 'star':
        this.drawStar(renderer, x, adjustedY);
        break;
    }
  }

  private drawCandy(renderer: Renderer, x: number, y: number): void {
    // Wrapped candy
    renderer.drawEllipse(x + 12, y + 12, 10, 8, '#FF6B6B');
    // Wrapper ends
    renderer.drawEllipse(x + 2, y + 12, 4, 6, '#FFD93D');
    renderer.drawEllipse(x + 22, y + 12, 4, 6, '#FFD93D');
    // Shine
    renderer.drawCircle(x + 10, y + 9, 2, '#FFF');
  }

  private drawLollipop(renderer: Renderer, x: number, y: number): void {
    // Stick
    renderer.drawRect(x + 10, y + 14, 4, 12, '#DEB887');
    // Swirl candy top
    renderer.drawCircle(x + 12, y + 10, 10, '#FF69B4');
    renderer.drawCircle(x + 12, y + 10, 7, '#FFF');
    renderer.drawCircle(x + 12, y + 10, 4, '#FF69B4');
    // Shine
    renderer.drawCircle(x + 8, y + 6, 2, '#FFF');
  }

  private drawStar(renderer: Renderer, x: number, y: number): void {
    // Simple star using circles
    renderer.drawCircle(x + 12, y + 12, 8, '#FFD700');
    renderer.drawCircle(x + 12, y + 4, 4, '#FFD700');
    renderer.drawCircle(x + 12, y + 20, 4, '#FFD700');
    renderer.drawCircle(x + 4, y + 12, 4, '#FFD700');
    renderer.drawCircle(x + 20, y + 12, 4, '#FFD700');
    // Shine
    renderer.drawCircle(x + 10, y + 10, 2, '#FFF');
  }

  collect(): number {
    if (this.data.collected) return 0;
    this.data.collected = true;

    switch (this.data.type) {
      case 'candy': return 10;
      case 'lollipop': return 25;
      case 'star': return 100;
      default: return 10;
    }
  }
}

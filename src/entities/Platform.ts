import { PlatformData } from '../types/game';
import { Renderer } from '../engine/Renderer';

export class Platform {
  data: PlatformData;

  constructor(data: PlatformData) {
    this.data = data;
  }

  render(renderer: Renderer): void {
    const { x, y, width, height, type } = this.data;

    switch (type) {
      case 'ground':
        renderer.drawGroundPlatform(x, y, width, height);
        break;
      case 'floating':
        renderer.drawCandyPlatform(x, y, width, height);
        break;
      case 'cookie':
        renderer.drawCookiePlatform(x, y, width, height);
        break;
      default:
        renderer.drawRect(x, y, width, height, '#8B4513');
    }
  }
}

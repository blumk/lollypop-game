export class Renderer {
  private ctx: CanvasRenderingContext2D;
  public width: number;
  public height: number;

  constructor(canvas: HTMLCanvasElement) {
    this.ctx = canvas.getContext('2d')!;
    this.width = canvas.width;
    this.height = canvas.height;
    this.ctx.imageSmoothingEnabled = false;
  }

  clear(color: string = '#87CEEB'): void {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  drawGradientBackground(topColor: string, bottomColor: string): void {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
    gradient.addColorStop(0, topColor);
    gradient.addColorStop(1, bottomColor);
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  drawRect(x: number, y: number, width: number, height: number, color: string): void {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(Math.floor(x), Math.floor(y), width, height);
  }

  drawRoundedRect(x: number, y: number, width: number, height: number, radius: number, color: string): void {
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.roundRect(Math.floor(x), Math.floor(y), width, height, radius);
    this.ctx.fill();
  }

  drawCircle(x: number, y: number, radius: number, color: string): void {
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.arc(Math.floor(x), Math.floor(y), radius, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawEllipse(x: number, y: number, radiusX: number, radiusY: number, color: string): void {
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.ellipse(Math.floor(x), Math.floor(y), radiusX, radiusY, 0, 0, Math.PI * 2);
    this.ctx.fill();
  }

  drawLine(x1: number, y1: number, x2: number, y2: number, color: string, width: number = 1): void {
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = width;
    this.ctx.beginPath();
    this.ctx.moveTo(x1, y1);
    this.ctx.lineTo(x2, y2);
    this.ctx.stroke();
  }

  drawText(text: string, x: number, y: number, color: string, size: number = 16): void {
    this.ctx.fillStyle = color;
    this.ctx.font = `${size}px 'Press Start 2P', monospace`;
    this.ctx.fillText(text, x, y);
  }

  // Draw a cookie-style platform
  drawCookiePlatform(x: number, y: number, width: number, height: number): void {
    // Cookie base
    this.drawRoundedRect(x, y, width, height, 8, '#D2691E');
    // Chocolate chips
    const chipColor = '#4A2C0A';
    for (let i = 0; i < width / 30; i++) {
      const chipX = x + 15 + i * 30 + Math.sin(i) * 5;
      const chipY = y + height / 2 + Math.cos(i * 2) * 3;
      this.drawCircle(chipX, chipY, 4, chipColor);
    }
  }

  // Draw a candy-style floating platform
  drawCandyPlatform(x: number, y: number, width: number, height: number): void {
    // Striped candy
    this.drawRoundedRect(x, y, width, height, 6, '#FFB6C1');
    // Stripes
    const stripeWidth = 12;
    this.ctx.save();
    this.ctx.beginPath();
    this.ctx.roundRect(x, y, width, height, 6);
    this.ctx.clip();
    for (let i = 0; i < width / stripeWidth + 2; i++) {
      if (i % 2 === 0) {
        this.ctx.fillStyle = '#FF69B4';
        this.ctx.fillRect(x + i * stripeWidth - 5, y, stripeWidth, height);
      }
    }
    this.ctx.restore();
  }

  // Draw ground platform
  drawGroundPlatform(x: number, y: number, width: number, height: number): void {
    // Grass top
    this.drawRect(x, y, width, 8, '#90EE90');
    // Dirt
    this.drawRect(x, y + 8, width, height - 8, '#8B4513');
  }
}

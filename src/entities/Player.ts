import { Entity, PlayerState, InputState, PlatformData, Vector2 } from '../types/game';
import { Renderer } from '../engine/Renderer';
import {
  applyGravity,
  applyVelocity,
  checkPlatformCollision,
  JUMP_FORCE,
  MOVE_SPEED,
  FRICTION,
} from '../engine/Physics';

export class Player implements Entity {
  position: Vector2;
  velocity: Vector2 = { x: 0, y: 0 };
  width: number = 32;
  height: number = 48;
  state: PlayerState = {
    isJumping: false,
    isGrounded: false,
    facingRight: true,
    animationFrame: 0,
  };
  private animationTimer: number = 0;
  private jumpBufferTimer: number = 0;
  private coyoteTimer: number = 0;
  private readonly JUMP_BUFFER_TIME = 100;
  private readonly COYOTE_TIME = 80;

  constructor(startPosition: Vector2) {
    this.position = { ...startPosition };
  }

  update(input: InputState, platforms: PlatformData[], deltaTime: number): void {
    // Horizontal movement
    if (input.left) {
      this.velocity.x = -MOVE_SPEED;
      this.state.facingRight = false;
    } else if (input.right) {
      this.velocity.x = MOVE_SPEED;
      this.state.facingRight = true;
    } else {
      this.velocity.x *= FRICTION;
      if (Math.abs(this.velocity.x) < 0.1) {
        this.velocity.x = 0;
      }
    }

    // Jump buffer
    if (input.jump) {
      this.jumpBufferTimer = this.JUMP_BUFFER_TIME;
    } else {
      this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - deltaTime);
    }

    // Coyote time
    if (this.state.isGrounded) {
      this.coyoteTimer = this.COYOTE_TIME;
    } else {
      this.coyoteTimer = Math.max(0, this.coyoteTimer - deltaTime);
    }

    // Jump
    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0 && !this.state.isJumping) {
      this.velocity.y = JUMP_FORCE;
      this.state.isJumping = true;
      this.state.isGrounded = false;
      this.jumpBufferTimer = 0;
      this.coyoteTimer = 0;
    }

    // Variable jump height
    if (!input.jump && this.velocity.y < JUMP_FORCE / 2) {
      this.velocity.y = JUMP_FORCE / 2;
    }

    // Apply gravity
    applyGravity(this);

    // Apply velocity
    applyVelocity(this);

    // Check platform collisions
    const { grounded } = checkPlatformCollision(this, platforms);
    this.state.isGrounded = grounded;
    if (grounded) {
      this.state.isJumping = false;
    }

    // Animation
    this.animationTimer += deltaTime;
    if (this.animationTimer > 150) {
      this.animationTimer = 0;
      this.state.animationFrame = (this.state.animationFrame + 1) % 4;
    }
  }

  render(renderer: Renderer): void {
    const x = Math.floor(this.position.x);
    const y = Math.floor(this.position.y);
    const flip = this.state.facingRight ? 1 : -1;
    const centerX = x + this.width / 2;

    // Draw Lolly the doll
    this.drawLolly(renderer, centerX, y, flip);
  }

  private drawLolly(renderer: Renderer, centerX: number, y: number, flip: number): void {
    // Bobbing animation when walking
    const bobOffset = this.velocity.x !== 0 && this.state.isGrounded
      ? Math.sin(this.state.animationFrame * Math.PI / 2) * 2
      : 0;
    const adjustedY = y + bobOffset;

    // Dress (trapezoid-ish)
    renderer.drawEllipse(centerX, adjustedY + 38, 14, 10, '#FF69B4'); // Pink dress bottom
    renderer.drawRect(centerX - 10, adjustedY + 22, 20, 18, '#FF69B4'); // Dress body

    // Dress details
    renderer.drawRect(centerX - 8, adjustedY + 30, 16, 2, '#FF1493'); // Belt

    // Arms
    const armAngle = this.state.isJumping ? -20 : (this.velocity.x !== 0 ? Math.sin(this.state.animationFrame * Math.PI / 2) * 15 : 0);
    renderer.drawEllipse(centerX - 12 * flip, adjustedY + 26 + armAngle * 0.1, 4, 8, '#FFE4C4'); // Left arm
    renderer.drawEllipse(centerX + 12 * flip, adjustedY + 26 - armAngle * 0.1, 4, 8, '#FFE4C4'); // Right arm

    // Head
    renderer.drawCircle(centerX, adjustedY + 12, 12, '#FFE4C4'); // Face

    // Hair (pigtails)
    renderer.drawCircle(centerX - 14, adjustedY + 8, 6, '#FFD700'); // Left pigtail
    renderer.drawCircle(centerX + 14, adjustedY + 8, 6, '#FFD700'); // Right pigtail
    renderer.drawEllipse(centerX, adjustedY + 4, 12, 6, '#FFD700'); // Top hair

    // Hair bows
    renderer.drawCircle(centerX - 14, adjustedY + 2, 3, '#FF69B4');
    renderer.drawCircle(centerX + 14, adjustedY + 2, 3, '#FF69B4');

    // Face
    const eyeX = 4 * flip;
    renderer.drawCircle(centerX - 4, adjustedY + 10, 2, '#000'); // Left eye
    renderer.drawCircle(centerX + 4, adjustedY + 10, 2, '#000'); // Right eye
    renderer.drawCircle(centerX - 4 + eyeX * 0.3, adjustedY + 9, 1, '#FFF'); // Eye highlight
    renderer.drawCircle(centerX + 4 + eyeX * 0.3, adjustedY + 9, 1, '#FFF'); // Eye highlight

    // Blush
    renderer.drawEllipse(centerX - 7, adjustedY + 13, 3, 2, '#FFB6C1');
    renderer.drawEllipse(centerX + 7, adjustedY + 13, 3, 2, '#FFB6C1');

    // Smile
    if (!this.state.isJumping) {
      renderer.drawCircle(centerX, adjustedY + 15, 2, '#FF69B4');
    }

    // Legs
    const legOffset = this.velocity.x !== 0 && this.state.isGrounded
      ? Math.sin(this.state.animationFrame * Math.PI / 2) * 4
      : 0;
    renderer.drawRect(centerX - 6, adjustedY + 40, 5, 8, '#FFE4C4'); // Left leg
    renderer.drawRect(centerX + 1, adjustedY + 40, 5, 8, '#FFE4C4'); // Right leg

    // Shoes
    renderer.drawEllipse(centerX - 4, adjustedY + 47 + (legOffset > 0 ? 1 : 0), 5, 3, '#FF1493');
    renderer.drawEllipse(centerX + 4, adjustedY + 47 + (legOffset < 0 ? 1 : 0), 5, 3, '#FF1493');
  }

  reset(position: Vector2): void {
    this.position = { ...position };
    this.velocity = { x: 0, y: 0 };
    this.state = {
      isJumping: false,
      isGrounded: false,
      facingRight: true,
      animationFrame: 0,
    };
  }
}

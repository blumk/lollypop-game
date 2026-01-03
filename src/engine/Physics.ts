import { Entity, Rectangle, PlatformData } from '../types/game';

export const GRAVITY = 0.6;
export const MAX_FALL_SPEED = 12;
export const JUMP_FORCE = -14;
export const MOVE_SPEED = 5;
export const FRICTION = 0.85;

export function applyGravity(entity: Entity): void {
  entity.velocity.y += GRAVITY;
  if (entity.velocity.y > MAX_FALL_SPEED) {
    entity.velocity.y = MAX_FALL_SPEED;
  }
}

export function applyVelocity(entity: Entity): void {
  entity.position.x += entity.velocity.x;
  entity.position.y += entity.velocity.y;
}

export function getEntityRect(entity: Entity): Rectangle {
  return {
    x: entity.position.x,
    y: entity.position.y,
    width: entity.width,
    height: entity.height,
  };
}

export function rectsOverlap(a: Rectangle, b: Rectangle): boolean {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export function checkPlatformCollision(
  entity: Entity,
  platforms: PlatformData[]
): { grounded: boolean; collidedPlatform: PlatformData | null } {
  let grounded = false;
  let collidedPlatform: PlatformData | null = null;

  const entityRect = getEntityRect(entity);

  for (const platform of platforms) {
    const platformRect: Rectangle = {
      x: platform.x,
      y: platform.y,
      width: platform.width,
      height: platform.height,
    };

    if (rectsOverlap(entityRect, platformRect)) {
      // Check if landing on top
      const prevBottom = entity.position.y + entity.height - entity.velocity.y;
      const platformTop = platform.y;

      if (prevBottom <= platformTop && entity.velocity.y >= 0) {
        // Landing on platform
        entity.position.y = platform.y - entity.height;
        entity.velocity.y = 0;
        grounded = true;
        collidedPlatform = platform;
      } else if (entity.velocity.y < 0) {
        // Hitting head on bottom of platform
        const entityTop = entity.position.y;
        const platformBottom = platform.y + platform.height;
        if (entityTop < platformBottom) {
          entity.position.y = platformBottom;
          entity.velocity.y = 0;
        }
      } else {
        // Side collision
        const entityCenterX = entity.position.x + entity.width / 2;
        const platformCenterX = platform.x + platform.width / 2;

        if (entityCenterX < platformCenterX) {
          entity.position.x = platform.x - entity.width;
        } else {
          entity.position.x = platform.x + platform.width;
        }
        entity.velocity.x = 0;
      }
    }
  }

  return { grounded, collidedPlatform };
}

export function checkCollectibleCollision(
  entityRect: Rectangle,
  collectible: { x: number; y: number; width?: number; height?: number }
): boolean {
  const collectibleRect: Rectangle = {
    x: collectible.x,
    y: collectible.y,
    width: collectible.width || 24,
    height: collectible.height || 24,
  };
  return rectsOverlap(entityRect, collectibleRect);
}

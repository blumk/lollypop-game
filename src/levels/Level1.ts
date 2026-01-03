import { LevelData } from '../types/game';

export const Level1: LevelData = {
  width: 1200,
  height: 600,
  playerStart: { x: 50, y: 400 },
  backgroundColor: '#87CEEB',
  platforms: [
    // Ground level
    { x: 0, y: 550, width: 300, height: 50, type: 'ground' },
    { x: 350, y: 550, width: 200, height: 50, type: 'ground' },
    { x: 600, y: 550, width: 400, height: 50, type: 'ground' },
    { x: 1050, y: 550, width: 150, height: 50, type: 'ground' },

    // Floating platforms - tier 1
    { x: 150, y: 450, width: 100, height: 20, type: 'floating' },
    { x: 320, y: 420, width: 120, height: 20, type: 'cookie' },
    { x: 500, y: 470, width: 80, height: 20, type: 'floating' },

    // Floating platforms - tier 2
    { x: 50, y: 350, width: 100, height: 20, type: 'cookie' },
    { x: 200, y: 320, width: 100, height: 20, type: 'floating' },
    { x: 380, y: 300, width: 100, height: 20, type: 'cookie' },
    { x: 550, y: 350, width: 120, height: 20, type: 'floating' },

    // Floating platforms - tier 3
    { x: 100, y: 220, width: 80, height: 20, type: 'floating' },
    { x: 250, y: 200, width: 100, height: 20, type: 'cookie' },
    { x: 420, y: 180, width: 100, height: 20, type: 'floating' },

    // High platforms
    { x: 300, y: 100, width: 150, height: 20, type: 'cookie' },

    // Right side platforms
    { x: 700, y: 430, width: 100, height: 20, type: 'floating' },
    { x: 850, y: 380, width: 100, height: 20, type: 'cookie' },
    { x: 1000, y: 330, width: 100, height: 20, type: 'floating' },
    { x: 850, y: 250, width: 120, height: 20, type: 'cookie' },
    { x: 700, y: 200, width: 100, height: 20, type: 'floating' },
    { x: 900, y: 150, width: 100, height: 20, type: 'cookie' },
  ],
  collectibles: [
    // Ground level candies
    { x: 100, y: 520, type: 'candy', collected: false },
    { x: 150, y: 520, type: 'candy', collected: false },
    { x: 400, y: 520, type: 'lollipop', collected: false },
    { x: 700, y: 520, type: 'candy', collected: false },
    { x: 800, y: 520, type: 'candy', collected: false },

    // Tier 1 platforms
    { x: 180, y: 420, type: 'candy', collected: false },
    { x: 360, y: 390, type: 'lollipop', collected: false },
    { x: 520, y: 440, type: 'candy', collected: false },

    // Tier 2 platforms
    { x: 80, y: 320, type: 'candy', collected: false },
    { x: 230, y: 290, type: 'lollipop', collected: false },
    { x: 410, y: 270, type: 'candy', collected: false },
    { x: 590, y: 320, type: 'candy', collected: false },

    // Tier 3 platforms
    { x: 120, y: 190, type: 'lollipop', collected: false },
    { x: 280, y: 170, type: 'candy', collected: false },
    { x: 450, y: 150, type: 'candy', collected: false },

    // Star on highest platform
    { x: 355, y: 65, type: 'star', collected: false },

    // Right side
    { x: 730, y: 400, type: 'candy', collected: false },
    { x: 880, y: 350, type: 'lollipop', collected: false },
    { x: 1030, y: 300, type: 'candy', collected: false },
    { x: 890, y: 220, type: 'candy', collected: false },
    { x: 730, y: 170, type: 'lollipop', collected: false },
    { x: 930, y: 115, type: 'star', collected: false },
  ],
};

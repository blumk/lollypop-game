import { useEffect, useState } from 'react';

interface TitleScreenProps {
  onStart: () => void;
}

export default function TitleScreen({ onStart }: TitleScreenProps) {
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowPrompt((prev) => !prev);
    }, 500);

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        onStart();
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [onStart]);

  return (
    <div className="w-[800px] h-[600px] bg-gradient-to-b from-sky-400 to-pink-200 rounded-lg border-4 border-pink-400 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Decorative candy background */}
      <div className="absolute inset-0 opacity-20">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl"
            style={{
              left: `${(i * 17) % 100}%`,
              top: `${(i * 23) % 100}%`,
              transform: `rotate(${i * 30}deg)`,
            }}
          >
            {['🍬', '🍭', '🍫', '🍪', '🧁'][i % 5]}
          </div>
        ))}
      </div>

      {/* Title */}
      <div className="relative z-10 text-center">
        <h1 className="text-6xl font-bold text-white mb-2 drop-shadow-[0_4px_0_#FF1493]">
          LOLLYPOP
        </h1>
        <p className="text-2xl text-pink-600 font-bold mb-8">
          A Sweet Adventure
        </p>

        {/* Lolly character preview */}
        <div className="w-32 h-32 mx-auto mb-8 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <svg width="64" height="96" viewBox="0 0 64 96">
              {/* Dress */}
              <ellipse cx="32" cy="76" rx="14" ry="10" fill="#FF69B4" />
              <rect x="22" y="44" width="20" height="36" fill="#FF69B4" />
              <rect x="24" y="60" width="16" height="2" fill="#FF1493" />
              {/* Arms */}
              <ellipse cx="14" cy="52" rx="4" ry="8" fill="#FFE4C4" />
              <ellipse cx="50" cy="52" rx="4" ry="8" fill="#FFE4C4" />
              {/* Head */}
              <circle cx="32" cy="24" r="16" fill="#FFE4C4" />
              {/* Hair */}
              <circle cx="14" cy="18" r="8" fill="#FFD700" />
              <circle cx="50" cy="18" r="8" fill="#FFD700" />
              <ellipse cx="32" cy="10" rx="14" ry="8" fill="#FFD700" />
              {/* Bows */}
              <circle cx="14" cy="8" r="4" fill="#FF69B4" />
              <circle cx="50" cy="8" r="4" fill="#FF69B4" />
              {/* Eyes */}
              <circle cx="26" cy="22" r="3" fill="black" />
              <circle cx="38" cy="22" r="3" fill="black" />
              <circle cx="25" cy="20" r="1" fill="white" />
              <circle cx="37" cy="20" r="1" fill="white" />
              {/* Blush */}
              <ellipse cx="20" cy="28" rx="4" ry="2" fill="#FFB6C1" />
              <ellipse cx="44" cy="28" rx="4" ry="2" fill="#FFB6C1" />
              {/* Smile */}
              <circle cx="32" cy="32" r="2" fill="#FF69B4" />
              {/* Legs */}
              <rect x="26" y="80" width="5" height="10" fill="#FFE4C4" />
              <rect x="33" y="80" width="5" height="10" fill="#FFE4C4" />
              {/* Shoes */}
              <ellipse cx="28" cy="92" rx="5" ry="3" fill="#FF1493" />
              <ellipse cx="36" cy="92" rx="5" ry="3" fill="#FF1493" />
            </svg>
          </div>
        </div>

        {/* Start prompt */}
        <p
          className={`text-xl text-white font-bold transition-opacity ${
            showPrompt ? 'opacity-100' : 'opacity-0'
          }`}
        >
          PRESS SPACE TO START
        </p>

        {/* Controls */}
        <div className="mt-8 text-sm text-pink-700">
          <p className="mb-2">CONTROLS:</p>
          <p>← → Arrow Keys to Move</p>
          <p>Space / ↑ to Jump</p>
        </div>
      </div>

      {/* Credits */}
      <div className="absolute bottom-4 text-xs text-pink-600">
        Inspired by Lollypop (1994) by Brain Bug
      </div>
    </div>
  );
}

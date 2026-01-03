import { useEffect, useState } from 'react';

interface GameOverProps {
  score: number;
  onRestart: () => void;
  onQuit: () => void;
}

export default function GameOver({ score, onRestart, onQuit }: GameOverProps) {
  const [showPrompt, setShowPrompt] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowPrompt((prev) => !prev);
    }, 500);

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        onRestart();
      } else if (e.code === 'Escape') {
        onQuit();
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      clearInterval(interval);
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [onRestart, onQuit]);

  return (
    <div className="w-[800px] h-[600px] bg-gradient-to-b from-purple-900 to-pink-900 rounded-lg border-4 border-pink-400 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Sad candy background */}
      <div className="absolute inset-0 opacity-10">
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute text-4xl grayscale"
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

      <div className="relative z-10 text-center">
        <h1 className="text-5xl font-bold text-red-400 mb-4 drop-shadow-[0_4px_0_#8B0000]">
          GAME OVER
        </h1>

        <div className="bg-black/50 rounded-lg px-8 py-4 mb-8">
          <p className="text-2xl text-yellow-400 font-bold">
            FINAL SCORE: {score.toString().padStart(6, '0')}
          </p>
        </div>

        <p
          className={`text-xl text-white font-bold mb-4 transition-opacity ${
            showPrompt ? 'opacity-100' : 'opacity-0'
          }`}
        >
          PRESS SPACE TO TRY AGAIN
        </p>

        <p className="text-sm text-gray-400">
          or press ESC to return to title
        </p>
      </div>
    </div>
  );
}

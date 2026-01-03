interface GameUIProps {
  lives: number;
  score: number;
  time: number;
}

export default function GameUI({ lives, score, time }: GameUIProps) {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center pointer-events-none">
      {/* Lives */}
      <div className="flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full">
        <span className="text-white text-sm font-bold">LIVES:</span>
        <div className="flex gap-1">
          {Array.from({ length: 3 }).map((_, i) => (
            <svg
              key={i}
              width="20"
              height="20"
              viewBox="0 0 20 20"
              className={i < lives ? 'text-pink-500' : 'text-gray-600'}
            >
              <path
                fill="currentColor"
                d="M10 18l-1.45-1.32C3.4 12.36 0 9.28 0 5.5 0 2.42 2.42 0 5.5 0 7.24 0 8.91.81 10 2.09 11.09.81 12.76 0 14.5 0 17.58 0 20 2.42 20 5.5c0 3.78-3.4 6.86-8.55 11.18L10 18z"
              />
            </svg>
          ))}
        </div>
      </div>

      {/* Score */}
      <div className="bg-black/50 px-4 py-2 rounded-full">
        <span className="text-yellow-400 text-sm font-bold">
          SCORE: {score.toString().padStart(6, '0')}
        </span>
      </div>

      {/* Time */}
      <div className="bg-black/50 px-4 py-2 rounded-full">
        <span className="text-cyan-400 text-sm font-bold">
          TIME: {formatTime(time)}
        </span>
      </div>
    </div>
  );
}

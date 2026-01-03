import { useState, useCallback } from 'react';
import TitleScreen from './components/TitleScreen';
import Game from './components/Game';
import GameOver from './components/GameOver';

type GameScreen = 'title' | 'playing' | 'gameover';

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('title');
  const [finalScore, setFinalScore] = useState(0);

  const handleStart = useCallback(() => {
    setFinalScore(0);
    setScreen('playing');
  }, []);

  const handleGameOver = useCallback(() => {
    // Get score from canvas attribute (hacky but works for now)
    const canvas = document.querySelector('canvas');
    const score = canvas ? parseInt(canvas.getAttribute('data-score') || '0', 10) : 0;
    setFinalScore(score);
    setScreen('gameover');
  }, []);

  const handleRestart = useCallback(() => {
    setFinalScore(0);
    setScreen('playing');
  }, []);

  const handleQuit = useCallback(() => {
    setScreen('title');
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      {screen === 'title' && <TitleScreen onStart={handleStart} />}
      {screen === 'playing' && <Game onGameOver={handleGameOver} />}
      {screen === 'gameover' && (
        <GameOver score={finalScore} onRestart={handleRestart} onQuit={handleQuit} />
      )}
    </div>
  );
}

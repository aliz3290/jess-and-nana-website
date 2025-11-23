'use client';

import { useState, useEffect, useCallback } from 'react';

const moles = 9;
const gameDuration = 30; // seconds

export default function WhackAMole() {
  const [activeMoles, setActiveMoles] = useState<Set<number>>(new Set());
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(gameDuration);
  const [gameActive, setGameActive] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    if (!gameActive || gameOver) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameOver(true);
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive, gameOver]);

  useEffect(() => {
    if (!gameActive || gameOver) return;

    const moleInterval = setInterval(() => {
      const randomMole = Math.floor(Math.random() * moles);
      setActiveMoles(prev => new Set([...prev, randomMole]));

      setTimeout(() => {
        setActiveMoles(prev => {
          const newSet = new Set(prev);
          newSet.delete(randomMole);
          return newSet;
        });
      }, 1500);
    }, 800);

    return () => clearInterval(moleInterval);
  }, [gameActive, gameOver]);

  const whackMole = (index: number) => {
    if (!gameActive || !activeMoles.has(index)) return;

    setActiveMoles(prev => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
    setScore(score + 10);
  };

  const startGame = () => {
    setGameActive(true);
    setGameOver(false);
    setScore(0);
    setTimeLeft(gameDuration);
    setActiveMoles(new Set());
  };

  return (
    <div className="glass-strong rounded-3xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-3xl font-bold text-white text-glow">Whack-a-Mole</h3>
        <div className="flex gap-4">
          <div className="glass px-4 py-2 rounded-lg">
            <span className="text-white font-semibold">Score: {score}</span>
          </div>
          <div className="glass px-4 py-2 rounded-lg">
            <span className="text-white font-semibold">Time: {timeLeft}s</span>
          </div>
        </div>
      </div>

      {!gameActive && !gameOver && (
        <div className="text-center mb-6">
          <p className="text-xl text-white mb-4">Click the moles as they appear!</p>
          <button
            onClick={startGame}
            className="glossy-button px-8 py-4 rounded-lg text-white font-bold text-xl"
          >
            Start Game
          </button>
        </div>
      )}

      {gameOver && (
        <div className="mb-6 glass px-6 py-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-white text-glow mb-2">Game Over!</p>
          <p className="text-xl text-white">Final Score: {score}</p>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-6">
        {Array.from({ length: moles }).map((_, index) => {
          const isActive = activeMoles.has(index);
          return (
            <button
              key={index}
              onClick={() => whackMole(index)}
              disabled={!gameActive || !isActive}
              className={`aspect-square rounded-xl glass glossy-button text-6xl transition-all duration-200 ${
                isActive 
                  ? 'bg-yellow-400 scale-110 animate-bounce cursor-pointer' 
                  : 'opacity-50 cursor-not-allowed'
              }`}
            >
              {isActive ? '🦫' : '🕳️'}
            </button>
          );
        })}
      </div>

      {gameOver && (
        <button
          onClick={startGame}
          className="glossy-button px-6 py-3 rounded-lg text-white font-semibold w-full"
        >
          Play Again
        </button>
      )}
    </div>
  );
}



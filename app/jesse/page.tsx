'use client';

import { useState } from 'react';
import WhackAMole from '@/components/games/WhackAMole';
import Jigsaw from '@/components/games/Jigsaw';
import NumberPuzzle from '@/components/games/NumberPuzzle';
import Image from 'next/image';

export default function JessePage() {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  return (
    <div className="min-h-screen py-12 px-4 page-transition">
      <div className="max-w-7xl mx-auto">
        {/* Profile Section */}
        <div className="glass-strong rounded-3xl p-8 mb-8 water-effect">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-48 h-48 rounded-full overflow-hidden reflective">
              <Image
                src="/3c63405ce173a1a63f93749e6c65fb2c.jpg"
                alt="Jesse"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl font-bold text-white text-glow mb-4">Jesse</h1>
              <p className="text-xl text-white mb-4">
                Welcome to Jesse's action-packed zone! Get ready for fast-paced games, 
                challenging puzzles, and exciting adventures. Test your reflexes and problem-solving skills!
              </p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="glass px-4 py-2 rounded-full text-white">🎯 Action Hero</span>
                <span className="glass px-4 py-2 rounded-full text-white">🧩 Puzzle Master</span>
                <span className="glass px-4 py-2 rounded-full text-white">⚡ Fast & Furious</span>
              </div>
            </div>
          </div>
        </div>

        {/* Game Selection */}
        {!activeGame && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <button
              onClick={() => setActiveGame('whackamole')}
              className="card-3d glass-strong rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center hover-lift glow-on-hover interactive"
            >
              <div className="text-6xl mb-4">🦫</div>
              <h2 className="text-3xl font-bold text-white text-glow mb-2">Whack-a-Mole</h2>
              <p className="text-white">Quick reflexes needed!</p>
            </button>

            <button
              onClick={() => setActiveGame('jigsaw')}
              className="card-3d glass-strong rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center hover-lift glow-on-hover interactive"
            >
              <div className="text-6xl mb-4">🧩</div>
              <h2 className="text-3xl font-bold text-white text-glow mb-2">Jigsaw Puzzle</h2>
              <p className="text-white">Slide and solve</p>
            </button>

            <button
              onClick={() => setActiveGame('numberpuzzle')}
              className="card-3d glass-strong rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center hover-lift glow-on-hover interactive"
            >
              <div className="text-6xl mb-4">🔢</div>
              <h2 className="text-3xl font-bold text-white text-glow mb-2">Number Puzzle</h2>
              <p className="text-white">Arrange the numbers</p>
            </button>
          </div>
        )}

        {/* Active Game Display */}
        {activeGame && (
          <div className="mb-8">
            <button
              onClick={() => setActiveGame(null)}
              className="glossy-button px-6 py-3 rounded-lg text-white font-semibold mb-4"
            >
              ← Back to Games
            </button>
            {activeGame === 'whackamole' && <WhackAMole />}
            {activeGame === 'jigsaw' && <Jigsaw />}
            {activeGame === 'numberpuzzle' && <NumberPuzzle />}
          </div>
        )}

        {/* Vibrant Decorations */}
        <div className="flex justify-center gap-8 mt-12">
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '2s' }}>🎨</div>
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '3s', animationDelay: '0.5s' }}>🎭</div>
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '2.5s', animationDelay: '1s' }}>🎪</div>
        </div>
      </div>
    </div>
  );
}


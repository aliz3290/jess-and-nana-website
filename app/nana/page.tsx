'use client';

import { useState } from 'react';
import MemoryGame from '@/components/games/MemoryGame';
import WordSearch from '@/components/games/WordSearch';
import Trivia from '@/components/games/Trivia';
import Image from 'next/image';

export default function NanaPage() {
  const [activeGame, setActiveGame] = useState<string | null>(null);

  return (
    <div className="min-h-screen py-12 px-4 page-transition">
      <div className="max-w-7xl mx-auto">
        {/* Profile Section */}
        <div className="glass-strong rounded-3xl p-8 mb-8 water-effect">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-48 h-48 rounded-full overflow-hidden reflective">
              <Image
                src="/2a15874f847c9ee387d693fb0c93d1d6.jpg"
                alt="Nana"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-5xl font-bold text-white text-glow mb-4">Nana</h1>
              <p className="text-xl text-white mb-4">
                Welcome to Nana's corner of the amusement park! Here you'll find exciting games 
                that test your memory, word skills, and knowledge. Challenge yourself and have fun!
              </p>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <span className="glass px-4 py-2 rounded-full text-white">🎮 Gamer</span>
                <span className="glass px-4 py-2 rounded-full text-white">🧩 Puzzle Lover</span>
                <span className="glass px-4 py-2 rounded-full text-white">✨ Creative</span>
              </div>
            </div>
          </div>
        </div>

        {/* Game Selection */}
        {!activeGame && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <button
              onClick={() => setActiveGame('memory')}
              className="card-3d glass-strong rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center hover-lift glow-on-hover interactive"
            >
              <div className="text-6xl mb-4">🧠</div>
              <h2 className="text-3xl font-bold text-white text-glow mb-2">Memory Game</h2>
              <p className="text-white">Match pairs of cards</p>
            </button>

            <button
              onClick={() => setActiveGame('wordsearch')}
              className="card-3d glass-strong rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center hover-lift glow-on-hover interactive"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h2 className="text-3xl font-bold text-white text-glow mb-2">Word Search</h2>
              <p className="text-white">Find hidden words</p>
            </button>

            <button
              onClick={() => setActiveGame('trivia')}
              className="card-3d glass-strong rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center hover-lift glow-on-hover interactive"
            >
              <div className="text-6xl mb-4">❓</div>
              <h2 className="text-3xl font-bold text-white text-glow mb-2">Trivia Quiz</h2>
              <p className="text-white">Test your knowledge</p>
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
            {activeGame === 'memory' && <MemoryGame />}
            {activeGame === 'wordsearch' && <WordSearch />}
            {activeGame === 'trivia' && <Trivia />}
          </div>
        )}

        {/* Nature Decoration */}
        <div className="flex justify-center gap-8 mt-12">
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '3s' }}>🌿</div>
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '4s', animationDelay: '1s' }}>🌸</div>
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '5s', animationDelay: '2s' }}>🌺</div>
        </div>
      </div>
    </div>
  );
}


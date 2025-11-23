'use client';

import { useState } from 'react';
import Trivia from '@/components/games/Trivia';
import MemoryGame from '@/components/games/MemoryGame';
import Image from 'next/image';

export default function DuoPage() {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [player1Score, setPlayer1Score] = useState(0);
  const [player2Score, setPlayer2Score] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(1);

  return (
    <div className="min-h-screen py-12 px-4 page-transition">
      <div className="max-w-7xl mx-auto">
        {/* Combined Profile Section */}
        <div className="glass-strong rounded-3xl p-8 mb-8 water-effect">
          <div className="text-center mb-8">
            <h1 className="text-6xl font-bold text-white text-glow mb-4">Nana & Jesse</h1>
            <p className="text-2xl text-white mb-6">Together We Create Magic! ✨</p>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-8">
            <div className="relative w-40 h-40 rounded-full overflow-hidden reflective">
              <Image
                src="/2a15874f847c9ee387d693fb0c93d1d6.jpg"
                alt="Nana"
                fill
                className="object-cover"
              />
            </div>
            <div className="text-6xl text-white">+</div>
            <div className="relative w-40 h-40 rounded-full overflow-hidden reflective">
              <Image
                src="/3c63405ce173a1a63f93749e6c65fb2c.jpg"
                alt="Jesse"
                fill
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-8 text-center">
            <p className="text-xl text-white mb-4">
              Welcome to our collaborative space! Here you can play games together, 
              compete, or just have fun exploring what we've built together.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="glass px-4 py-2 rounded-full text-white">🎪 Best Friends</span>
              <span className="glass px-4 py-2 rounded-full text-white">🎮 Game Creators</span>
              <span className="glass px-4 py-2 rounded-full text-white">✨ Team Players</span>
            </div>
          </div>
        </div>

        {/* Score Board */}
        <div className="glass-strong rounded-3xl p-6 mb-8">
          <div className="flex justify-around items-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Nana</div>
              <div className="text-5xl font-bold text-white text-glow">{player1Score}</div>
            </div>
            <div className="text-4xl text-white">VS</div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">Jesse</div>
              <div className="text-5xl font-bold text-white text-glow">{player2Score}</div>
            </div>
          </div>
        </div>

        {/* Game Selection */}
        {!activeGame && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <button
              onClick={() => setActiveGame('trivia')}
              className="card-3d glass-strong rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center hover-lift glow-on-hover interactive"
            >
              <div className="text-6xl mb-4">❓</div>
              <h2 className="text-3xl font-bold text-white text-glow mb-2">Duo Trivia</h2>
              <p className="text-white">Test your knowledge together</p>
            </button>

            <button
              onClick={() => setActiveGame('memory')}
              className="card-3d glass-strong rounded-3xl p-8 h-64 flex flex-col items-center justify-center text-center hover-lift glow-on-hover interactive"
            >
              <div className="text-6xl mb-4">🧠</div>
              <h2 className="text-3xl font-bold text-white text-glow mb-2">Memory Challenge</h2>
              <p className="text-white">Work together to match pairs</p>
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
            {activeGame === 'trivia' && <Trivia />}
            {activeGame === 'memory' && <MemoryGame />}
          </div>
        )}

        {/* Photo Gallery */}
        <div className="glass-strong rounded-3xl p-8 mt-8">
          <h2 className="text-3xl font-bold text-white text-glow mb-6 text-center">Photo Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative aspect-square rounded-2xl overflow-hidden reflective hover:scale-105 transition-transform duration-300">
              <Image
                src="/4421ed74c008c22b648a403a1cb57604.jpg"
                alt="Gallery 1"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square rounded-2xl overflow-hidden reflective hover:scale-105 transition-transform duration-300">
              <Image
                src="/f1dfc38b767851ebeb97dcd028050c6c.jpg"
                alt="Gallery 2"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Duo-themed Decorations */}
        <div className="flex justify-center gap-8 mt-12">
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '3s' }}>🎪</div>
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '4s', animationDelay: '1s' }}>🎭</div>
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '5s', animationDelay: '2s' }}>🎨</div>
          <div className="text-6xl animate-bounce opacity-50" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>✨</div>
        </div>
      </div>
    </div>
  );
}


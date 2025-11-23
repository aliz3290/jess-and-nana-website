'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Home() {
  const [gateOpen, setGateOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated Park Gates */}
      <div className="absolute top-20 left-0 right-0 flex justify-center z-20">
        <div className="relative w-full max-w-4xl h-64">
          {/* Left Gate */}
          <div 
            className={`absolute left-0 top-0 w-1/2 h-full glass-strong border-r-4 border-yellow-400 transition-transform duration-1000 ${
              gateOpen ? 'transform -translate-x-full' : ''
            }`}
            style={{
              transformOrigin: 'right center',
            }}
          >
            <div className="h-full flex items-center justify-end pr-8">
              <div className="text-6xl">🎠</div>
            </div>
          </div>
          
          {/* Right Gate */}
          <div 
            className={`absolute right-0 top-0 w-1/2 h-full glass-strong border-l-4 border-yellow-400 transition-transform duration-1000 ${
              gateOpen ? 'transform translate-x-full' : ''
            }`}
            style={{
              transformOrigin: 'left center',
            }}
          >
            <div className="h-full flex items-center justify-start pl-8">
              <div className="text-6xl">🎡</div>
            </div>
          </div>
          
          {/* Welcome Sign */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-30">
            <h1 className="text-6xl md:text-8xl font-bold text-white text-glow text-center mb-4">
              Welcome!
            </h1>
            <p className="text-2xl md:text-3xl text-white text-center mb-8">
              Nana & Jesse's Amusement Park
            </p>
            <button
              onClick={() => setGateOpen(!gateOpen)}
              className="glossy-button px-8 py-4 rounded-full text-xl font-bold text-white mx-auto block"
            >
              {gateOpen ? 'Close Gates' : 'Open Gates'}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="mt-96 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4 z-10">
        {/* Nana Card */}
        <Link href="/nana" className="card-3d hover-lift glow-on-hover">
          <div className="glass-strong rounded-3xl p-8 h-80 flex flex-col items-center justify-center text-center water-effect animate-slide-in">
            <div className="text-8xl mb-4 animate-float">🎮</div>
            <h2 className="text-4xl font-bold text-white text-glow mb-4">Nana</h2>
            <p className="text-white text-lg">Explore Nana's world of games and puzzles</p>
            <div className="mt-4 text-2xl animate-pulse-slow">✨</div>
          </div>
        </Link>

        {/* Jesse Card */}
        <Link href="/jesse" className="card-3d hover-lift glow-on-hover">
          <div className="glass-strong rounded-3xl p-8 h-80 flex flex-col items-center justify-center text-center water-effect animate-slide-in" style={{ animationDelay: '0.1s' }}>
            <div className="text-8xl mb-4 animate-float" style={{ animationDelay: '0.2s' }}>🎯</div>
            <h2 className="text-4xl font-bold text-white text-glow mb-4">Jesse</h2>
            <p className="text-white text-lg">Discover Jesse's interactive adventures</p>
            <div className="mt-4 text-2xl animate-pulse-slow" style={{ animationDelay: '0.3s' }}>🌟</div>
          </div>
        </Link>

        {/* Duo Card */}
        <Link href="/duo" className="card-3d hover-lift glow-on-hover">
          <div className="glass-strong rounded-3xl p-8 h-80 flex flex-col items-center justify-center text-center water-effect animate-slide-in" style={{ animationDelay: '0.2s' }}>
            <div className="text-8xl mb-4 animate-float" style={{ animationDelay: '0.4s' }}>🎪</div>
            <h2 className="text-4xl font-bold text-white text-glow mb-4">Duo</h2>
            <p className="text-white text-lg">Experience our collaborative games together</p>
            <div className="mt-4 text-2xl animate-pulse-slow" style={{ animationDelay: '0.5s' }}>💫</div>
          </div>
        </Link>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 text-6xl animate-float opacity-50">🎈</div>
      <div className="absolute top-40 right-20 text-5xl animate-float opacity-50" style={{ animationDelay: '1s' }}>🎈</div>
      <div className="absolute bottom-20 left-20 text-4xl animate-float opacity-50" style={{ animationDelay: '2s' }}>🎈</div>
      <div className="absolute bottom-40 right-10 text-5xl animate-float opacity-50" style={{ animationDelay: '0.5s' }}>🎈</div>
      <div className="absolute top-60 left-1/4 text-4xl animate-rotate-slow opacity-30">🎠</div>
      <div className="absolute bottom-60 right-1/4 text-4xl animate-rotate-slow opacity-30" style={{ animationDirection: 'reverse' }}>🎡</div>
    </div>
  );
}


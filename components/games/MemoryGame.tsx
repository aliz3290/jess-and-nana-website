'use client';

import { useState, useEffect } from 'react';

const symbols = ['🎮', '🎯', '🎪', '🎨', '🎭', '🎸', '🎹', '🎺'];

interface Card {
  id: number;
  symbol: string;
  flipped: boolean;
  matched: boolean;
}

export default function MemoryGame() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  const initializeGame = () => {
    const gameCards: Card[] = [];
    const allSymbols = [...symbols, ...symbols];
    
    // Shuffle
    for (let i = allSymbols.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allSymbols[i], allSymbols[j]] = [allSymbols[j], allSymbols[i]];
    }

    allSymbols.forEach((symbol, index) => {
      gameCards.push({
        id: index,
        symbol,
        flipped: false,
        matched: false,
      });
    });

    setCards(gameCards);
    setFlippedCards([]);
    setMoves(0);
    setMatches(0);
    setGameWon(false);
  };

  const handleCardClick = (cardId: number) => {
    if (flippedCards.length === 2 || cards[cardId].flipped || cards[cardId].matched) {
      return;
    }

    const newCards = [...cards];
    newCards[cardId].flipped = true;
    setCards(newCards);

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlippedCards;
      
      if (cards[first].symbol === cards[second].symbol) {
        // Match found
        setTimeout(() => {
          const updatedCards = [...newCards];
          updatedCards[first].matched = true;
          updatedCards[second].matched = true;
          setCards(updatedCards);
          setFlippedCards([]);
          setMatches(matches + 1);
          
          if (matches + 1 === symbols.length) {
            setGameWon(true);
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          const updatedCards = [...newCards];
          updatedCards[first].flipped = false;
          updatedCards[second].flipped = false;
          setCards(updatedCards);
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="glass-strong rounded-3xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-3xl font-bold text-white text-glow">Memory Game</h3>
        <div className="flex gap-4">
          <div className="glass px-4 py-2 rounded-lg">
            <span className="text-white font-semibold">Moves: {moves}</span>
          </div>
          <div className="glass px-4 py-2 rounded-lg">
            <span className="text-white font-semibold">Matches: {matches}/{symbols.length}</span>
          </div>
        </div>
      </div>

      {gameWon && (
        <div className="mb-6 glass px-6 py-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-white text-glow">🎉 You Won! 🎉</p>
        </div>
      )}

      <div className="grid grid-cols-4 gap-4 mb-6">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            disabled={card.matched || gameWon}
            className={`aspect-square rounded-xl glass glossy-button text-4xl transition-all duration-300 ${
              card.matched ? 'opacity-50' : ''
            } ${card.flipped ? 'scale-110' : ''}`}
          >
            {card.flipped || card.matched ? card.symbol : '?'}
          </button>
        ))}
      </div>

      <button
        onClick={initializeGame}
        className="glossy-button px-6 py-3 rounded-lg text-white font-semibold w-full"
      >
        New Game
      </button>
    </div>
  );
}



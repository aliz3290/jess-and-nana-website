'use client';

import { useState, useEffect } from 'react';

const gridSize = 3;
const totalPieces = gridSize * gridSize;

export default function Jigsaw() {
  const [pieces, setPieces] = useState<number[]>([]);
  const [emptyIndex, setEmptyIndex] = useState(totalPieces - 1);
  const [solved, setSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    shufflePuzzle();
  }, []);

  const shufflePuzzle = () => {
    const newPieces = Array.from({ length: totalPieces - 1 }, (_, i) => i + 1);
    
    // Fisher-Yates shuffle
    for (let i = newPieces.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newPieces[i], newPieces[j]] = [newPieces[j], newPieces[i]];
    }

    newPieces.push(0); // Empty space
    setPieces(newPieces);
    setEmptyIndex(totalPieces - 1);
    setSolved(false);
    setMoves(0);
  };

  const canMove = (index: number): boolean => {
    const row = Math.floor(index / gridSize);
    const col = index % gridSize;
    const emptyRow = Math.floor(emptyIndex / gridSize);
    const emptyCol = emptyIndex % gridSize;

    return (
      (row === emptyRow && Math.abs(col - emptyCol) === 1) ||
      (col === emptyCol && Math.abs(row - emptyRow) === 1)
    );
  };

  const movePiece = (index: number) => {
    if (!canMove(index) || solved) return;

    const newPieces = [...pieces];
    [newPieces[index], newPieces[emptyIndex]] = [newPieces[emptyIndex], newPieces[index]];
    
    setPieces(newPieces);
    setEmptyIndex(index);
    setMoves(moves + 1);

    // Check if solved
    const isSolved = newPieces.every((piece, idx) => 
      piece === 0 ? idx === totalPieces - 1 : piece === idx + 1
    );
    
    if (isSolved) {
      setSolved(true);
    }
  };

  const getEmoji = (value: number): string => {
    if (value === 0) return '';
    const emojis = ['🎮', '🎯', '🎪', '🎨', '🎭', '🎸', '🎹', '🎺', '🎬'];
    return emojis[(value - 1) % emojis.length];
  };

  return (
    <div className="glass-strong rounded-3xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-3xl font-bold text-white text-glow">Jigsaw Puzzle</h3>
        <div className="flex gap-4">
          <div className="glass px-4 py-2 rounded-lg">
            <span className="text-white font-semibold">Moves: {moves}</span>
          </div>
          <button
            onClick={shufflePuzzle}
            className="glossy-button px-4 py-2 rounded-lg text-white font-semibold"
          >
            Shuffle
          </button>
        </div>
      </div>

      {solved && (
        <div className="mb-6 glass px-6 py-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-white text-glow">🎉 Puzzle Solved! 🎉</p>
        </div>
      )}

      <div className="grid gap-2 mb-6" style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}>
        {pieces.map((value, index) => (
          <button
            key={index}
            onClick={() => movePiece(index)}
            disabled={value === 0 || !canMove(index) || solved}
            className={`aspect-square glass glossy-button text-4xl transition-all duration-200 ${
              value === 0 
                ? 'opacity-0 cursor-default' 
                : canMove(index) && !solved
                ? 'hover:scale-110 cursor-pointer'
                : 'opacity-75 cursor-not-allowed'
            }`}
          >
            {getEmoji(value)}
          </button>
        ))}
      </div>

      <div className="glass px-4 py-2 rounded-lg text-center">
        <p className="text-white">
          {solved 
            ? 'Great job! Try shuffling for a new challenge!' 
            : 'Click pieces next to the empty space to move them'}
        </p>
      </div>
    </div>
  );
}



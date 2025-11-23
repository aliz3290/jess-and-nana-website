'use client';

import { useState, useEffect } from 'react';

const gridSize = 4;
const totalCells = gridSize * gridSize;

export default function NumberPuzzle() {
  const [numbers, setNumbers] = useState<number[]>([]);
  const [emptyIndex, setEmptyIndex] = useState(totalCells - 1);
  const [solved, setSolved] = useState(false);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    shufflePuzzle();
  }, []);

  const shufflePuzzle = () => {
    const newNumbers = Array.from({ length: totalCells - 1 }, (_, i) => i + 1);
    
    // Fisher-Yates shuffle
    for (let i = newNumbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newNumbers[i], newNumbers[j]] = [newNumbers[j], newNumbers[i]];
    }

    newNumbers.push(0); // Empty space
    setNumbers(newNumbers);
    setEmptyIndex(totalCells - 1);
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

    const newNumbers = [...numbers];
    [newNumbers[index], newNumbers[emptyIndex]] = [newNumbers[emptyIndex], newNumbers[index]];
    
    setNumbers(newNumbers);
    setEmptyIndex(index);
    setMoves(moves + 1);

    // Check if solved
    const isSolved = newNumbers.every((num, idx) => 
      num === 0 ? idx === totalCells - 1 : num === idx + 1
    );
    
    if (isSolved) {
      setSolved(true);
    }
  };

  return (
    <div className="glass-strong rounded-3xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-3xl font-bold text-white text-glow">Number Puzzle</h3>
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
        {numbers.map((value, index) => (
          <button
            key={index}
            onClick={() => movePiece(index)}
            disabled={value === 0 || !canMove(index) || solved}
            className={`aspect-square glass glossy-button text-3xl font-bold text-white transition-all duration-200 ${
              value === 0 
                ? 'opacity-0 cursor-default' 
                : canMove(index) && !solved
                ? 'hover:scale-110 cursor-pointer bg-blue-400'
                : 'opacity-75 cursor-not-allowed'
            }`}
          >
            {value !== 0 && value}
          </button>
        ))}
      </div>

      <div className="glass px-4 py-2 rounded-lg text-center">
        <p className="text-white">
          {solved 
            ? 'Perfect! Arrange the numbers 1-15 in order!' 
            : 'Click numbers next to the empty space to slide them'}
        </p>
      </div>
    </div>
  );
}



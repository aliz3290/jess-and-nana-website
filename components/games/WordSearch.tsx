'use client';

import { useState, useEffect } from 'react';

const words = ['NANA', 'JESSE', 'DUO', 'GAME', 'FUN', 'PARK'];
const gridSize = 12;

export default function WordSearch() {
  const [grid, setGrid] = useState<string[][]>([]);
  const [selectedCells, setSelectedCells] = useState<Set<string>>(new Set());
  const [foundWords, setFoundWords] = useState<Set<string>>(new Set());
  const [isSelecting, setIsSelecting] = useState(false);

  useEffect(() => {
    generateGrid();
  }, []);

  const generateGrid = () => {
    const newGrid: string[][] = Array(gridSize).fill(null).map(() => 
      Array(gridSize).fill('').map(() => String.fromCharCode(65 + Math.floor(Math.random() * 26)))
    );

    // Place words in grid
    words.forEach(word => {
      const direction = Math.random() > 0.5 ? 'horizontal' : 'vertical';
      const row = Math.floor(Math.random() * (gridSize - word.length));
      const col = Math.floor(Math.random() * (gridSize - word.length));

      for (let i = 0; i < word.length; i++) {
        if (direction === 'horizontal') {
          newGrid[row][col + i] = word[i];
        } else {
          newGrid[row + i][col] = word[i];
        }
      }
    });

    setGrid(newGrid);
    setSelectedCells(new Set());
    setFoundWords(new Set());
  };

  const getCellKey = (row: number, col: number) => `${row}-${col}`;

  const handleCellClick = (row: number, col: number) => {
    const key = getCellKey(row, col);
    const newSelected = new Set(selectedCells);
    
    if (newSelected.has(key)) {
      newSelected.delete(key);
    } else {
      newSelected.add(key);
    }
    
    setSelectedCells(newSelected);
    checkWord(newSelected);
  };

  const checkWord = (selected: Set<string>) => {
    if (selected.size === 0) return;

    const selectedArray = Array.from(selected).sort();
    const letters = selectedArray.map(key => {
      const [r, c] = key.split('-').map(Number);
      return grid[r][c];
    }).join('');

    const reversed = letters.split('').reverse().join('');

    words.forEach(word => {
      if ((letters === word || reversed === word) && !foundWords.has(word)) {
        setFoundWords(new Set([...foundWords, word]));
        setSelectedCells(new Set());
      }
    });
  };

  return (
    <div className="glass-strong rounded-3xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-3xl font-bold text-white text-glow">Word Search</h3>
        <button
          onClick={generateGrid}
          className="glossy-button px-4 py-2 rounded-lg text-white font-semibold"
        >
          New Puzzle
        </button>
      </div>

      <div className="mb-6">
        <p className="text-white font-semibold mb-2">Find these words:</p>
        <div className="flex flex-wrap gap-2">
          {words.map(word => (
            <span
              key={word}
              className={`px-3 py-1 rounded-lg glass ${
                foundWords.has(word) ? 'line-through opacity-50' : ''
              }`}
            >
              <span className="text-white">{word}</span>
            </span>
          ))}
        </div>
        <p className="text-white mt-4">
          Found: {foundWords.size} / {words.length}
        </p>
      </div>

      <div className="grid gap-1 mb-6" style={{ gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))` }}>
        {grid.map((row, rowIndex) =>
          row.map((cell, colIndex) => {
            const key = getCellKey(rowIndex, colIndex);
            const isSelected = selectedCells.has(key);
            return (
              <button
                key={key}
                onClick={() => handleCellClick(rowIndex, colIndex)}
                className={`aspect-square glass rounded text-lg font-bold text-white transition-all ${
                  isSelected ? 'bg-blue-400 scale-110' : 'hover:bg-blue-200'
                }`}
              >
                {cell}
              </button>
            );
          })
        )}
      </div>

      {foundWords.size === words.length && (
        <div className="glass px-6 py-4 rounded-lg text-center">
          <p className="text-2xl font-bold text-white text-glow">🎉 All Words Found! 🎉</p>
        </div>
      )}
    </div>
  );
}



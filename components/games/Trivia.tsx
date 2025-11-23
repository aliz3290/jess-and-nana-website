'use client';

import { useState } from 'react';

interface Question {
  question: string;
  options: string[];
  correct: number;
}

const questions: Question[] = [
  {
    question: 'What is the best part of an amusement park?',
    options: ['The rides', 'The games', 'The food', 'Everything!'],
    correct: 3,
  },
  {
    question: 'Which game requires memory skills?',
    options: ['Word Search', 'Memory Game', 'Trivia', 'All of them'],
    correct: 1,
  },
  {
    question: 'What makes a website fun?',
    options: ['Interactive games', 'Beautiful design', 'Smooth animations', 'All of the above'],
    correct: 3,
  },
  {
    question: 'What is Frutiger Aero known for?',
    options: ['Flat design', 'Glossy surfaces and nature', 'Dark themes', 'Minimalism'],
    correct: 1,
  },
  {
    question: 'What is the best way to have fun?',
    options: ['Alone', 'With friends', 'Both', 'Depends on the day'],
    correct: 2,
  },
];

export default function Trivia() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(index);
    setShowResult(true);
    
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameComplete(true);
    }
  };

  const resetGame = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setGameComplete(false);
  };

  if (gameComplete) {
    return (
      <div className="glass-strong rounded-3xl p-8">
        <div className="text-center">
          <h3 className="text-3xl font-bold text-white text-glow mb-6">Trivia Complete!</h3>
          <div className="glass px-8 py-6 rounded-lg mb-6">
            <p className="text-4xl font-bold text-white mb-2">{score} / {questions.length}</p>
            <p className="text-xl text-white">
              {score === questions.length ? 'Perfect Score! 🎉' : 
               score >= questions.length / 2 ? 'Great Job! 🌟' : 'Keep Practicing! 💪'}
            </p>
          </div>
          <button
            onClick={resetGame}
            className="glossy-button px-6 py-3 rounded-lg text-white font-semibold"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  const question = questions[currentQuestion];

  return (
    <div className="glass-strong rounded-3xl p-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-3xl font-bold text-white text-glow">Trivia Quiz</h3>
        <div className="glass px-4 py-2 rounded-lg">
          <span className="text-white font-semibold">
            Question {currentQuestion + 1} / {questions.length}
          </span>
        </div>
      </div>

      <div className="mb-6">
        <div className="glass px-6 py-4 rounded-lg mb-6">
          <p className="text-2xl text-white font-semibold">{question.question}</p>
        </div>

        <div className="space-y-3">
          {question.options.map((option, index) => {
            let buttonClass = 'glass glossy-button w-full text-left px-6 py-4 rounded-lg text-white font-semibold transition-all';
            
            if (showResult) {
              if (index === question.correct) {
                buttonClass += ' bg-green-500';
              } else if (index === selectedAnswer && index !== question.correct) {
                buttonClass += ' bg-red-500';
              }
            } else if (selectedAnswer === index) {
              buttonClass += ' bg-blue-400';
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showResult}
                className={buttonClass}
              >
                {String.fromCharCode(65 + index)}. {option}
              </button>
            );
          })}
        </div>
      </div>

      {showResult && (
        <button
          onClick={nextQuestion}
          className="glossy-button px-6 py-3 rounded-lg text-white font-semibold w-full"
        >
          {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
        </button>
      )}

      <div className="mt-4 glass px-4 py-2 rounded-lg text-center">
        <span className="text-white font-semibold">Score: {score} / {questions.length}</span>
      </div>
    </div>
  );
}



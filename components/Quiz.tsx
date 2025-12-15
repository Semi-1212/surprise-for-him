import React, { useState } from 'react';
import { QuizQuestion } from '../types';
import { StarIcon } from './Icons';

const questions: QuizQuestion[] = [
  {
    id: 1,
    question: "Where did we first meet?",
    options: ["Around debabe hotel", "At a Party", "Online", "Work"],
    correctIndex: 0, // Change this to match reality!
    successMessage: "Yes! That coffee was terrible but you were cute."
  },
  {
    id: 2,
    question: "What is my favorite thing about you?",
    options: ["Your Eyes", "Your Kindness", "Your Cooking", "Everything"],
    correctIndex: 3,
    successMessage: "Correct! I love absolutely everything about you."
  },
  {
    id: 3,
    question: "What did I wear on our first date?",
    options: ["Red Dress", "Abaya with hoodie", "Black Skirt", "Pajamas"],
    correctIndex: 1,
    successMessage: "You have a great memory!"
  }
];

const Quiz: React.FC = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleOptionClick = (index: number) => {
    if (showResult) return;
    
    setSelectedOption(index);
    const correct = index === questions[currentQ].correctIndex;
    setIsCorrect(correct);
    setShowResult(true);

    setTimeout(() => {
        if (currentQ < questions.length - 1) {
            setCurrentQ(prev => prev + 1);
            setSelectedOption(null);
            setShowResult(false);
            setIsCorrect(false);
        } else {
            // End of quiz
        }
    }, 2500);
  };

  const isFinished = currentQ === questions.length - 1 && showResult;

  return (
    <section className="py-12 px-4 max-w-2xl mx-auto text-center">
      <div className="flex flex-col items-center mb-8">
        <StarIcon className="w-8 h-8 text-gold mb-2 animate-bounce-slow" />
        <h2 className="text-3xl font-bold text-white">How well do you know us?</h2>
        <p className="text-slate-400 mt-2">A tiny challenge for the man who stole my heart.</p>
      </div>

      <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700 shadow-xl relative overflow-hidden">
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 h-1 bg-slate-700 w-full">
            <div 
                className="h-full bg-gold transition-all duration-300" 
                style={{ width: `${((currentQ + (showResult ? 1 : 0)) / questions.length) * 100}%` }}
            ></div>
        </div>

        {isFinished && isCorrect ? (
            <div className="py-8 animate-fade-in">
                <h3 className="text-2xl font-bold text-gold mb-4">You passed! 🏆</h3>
                <p className="text-white">You know us perfectly. I love you, my genius!</p>
            </div>
        ) : (
            <div className="animate-fade-in key={currentQ}">
                <h3 className="text-xl md:text-2xl font-semibold mb-8 text-white">
                    {questions[currentQ].question}
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {questions[currentQ].options.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleOptionClick(idx)}
                            disabled={showResult}
                            className={`p-4 rounded-xl transition-all duration-200 font-medium border-2 
                                ${showResult && idx === questions[currentQ].correctIndex 
                                    ? 'bg-green-500/20 border-green-500 text-green-400' 
                                    : showResult && idx === selectedOption && idx !== questions[currentQ].correctIndex
                                    ? 'bg-red-500/20 border-red-500 text-red-400'
                                    : 'bg-slate-700 border-transparent hover:border-gold hover:bg-slate-600 text-slate-200'
                                }`}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                {showResult && (
                    <div className="mt-6 p-4 rounded-lg bg-slate-900/50 animate-slide-up">
                        <p className={`font-semibold ${isCorrect ? 'text-gold' : 'text-slate-400'}`}>
                            {isCorrect ? questions[currentQ].successMessage : "Oops! Nice try though."}
                        </p>
                    </div>
                )}
            </div>
        )}
      </div>
    </section>
  );
};

export default Quiz;
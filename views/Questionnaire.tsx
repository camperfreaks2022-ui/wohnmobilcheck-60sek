
import React, { useState, useEffect } from 'react';
import { Question, AnswerValue, UserAnswer } from '../types';

interface QuestionnaireProps {
  questions: Question[];
  answers: UserAnswer[];
  onAnswer: (questionId: number, value: AnswerValue) => void;
  onComplete: () => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ questions, answers, onAnswer, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers.find(a => a.questionId === currentQuestion.id)?.value;

  const handleSelect = (value: AnswerValue) => {
    if (isAnimating) return;
    
    onAnswer(currentQuestion.id, value);
    
    // Auto-Next logic
    setTimeout(() => {
      if (currentIndex < questions.length - 1) {
        setIsAnimating(true);
        setTimeout(() => {
          setCurrentIndex(prev => prev + 1);
          setIsAnimating(false);
        }, 300); // Animation duration
      } else {
        onComplete();
      }
    }, 400); // Delay for feedback
  };

  return (
    <div className="pt-12 min-h-[60vh] flex flex-col justify-center relative overflow-hidden">
      <div 
        className={`transition-all duration-300 transform ${isAnimating ? 'opacity-0 -translate-x-full' : 'opacity-100 translate-x-0'}`}
      >
        <div className="glass-card p-8 mb-12 shadow-2xl relative">
          <div className="absolute -top-4 -left-4 w-12 h-12 bg-[#39FF88] rounded-xl flex items-center justify-center font-bebas text-2xl text-[#0B1220]">
            {currentIndex + 1}
          </div>
          <h3 className="text-xl md:text-2xl font-medium leading-relaxed overflow-wrap-fix pt-2">
            {currentQuestion.text}
          </h3>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <button 
            onClick={() => handleSelect('JA')}
            className={`h-[52px] rounded-xl font-bebas text-base border-2 transition-all flex items-center justify-center ${currentAnswer === 'JA' ? 'bg-[#39FF88] text-[#0B1220] border-[#39FF88] glow-green' : 'border-[#39FF88]/40 bg-white/5 text-white/90'}`}
          >
            Ja
          </button>
          <button 
            onClick={() => handleSelect('NEIN')}
            className={`h-[52px] rounded-xl font-bebas text-base border-2 transition-all flex items-center justify-center ${currentAnswer === 'NEIN' ? 'bg-[#FF4D4D] text-[#0B1220] border-[#FF4D4D] glow-red' : 'border-[#FF4D4D]/40 bg-white/5 text-white/90'}`}
          >
            Nein
          </button>
          <button 
            onClick={() => handleSelect('WEISS_NICHT')}
            className={`h-[52px] rounded-xl font-bebas text-base border-2 transition-all flex items-center justify-center ${currentAnswer === 'WEISS_NICHT' ? 'bg-[#FFC857] text-[#0B1220] border-[#FFC857] glow-yellow' : 'border-[#FFC857]/40 bg-white/5 text-white/90'}`}
          >
            Weiß nicht
          </button>
        </div>
      </div>
    </div>
  );
};

export default Questionnaire;

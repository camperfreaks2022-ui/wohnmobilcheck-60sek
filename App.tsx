
import React, { useState, useEffect, useMemo } from 'react';
import { View, PurchaseMode, AnswerValue, UserAnswer, Question } from './types';
import { QUESTIONS_NEUWAGEN, QUESTIONS_GEBRAUCHT, RISK_LIBRARY } from './constants';
import StartScreen from './views/StartScreen';
import ModeSelection from './views/ModeSelection';
import SetupScreen from './views/SetupScreen';
import Questionnaire from './views/Questionnaire';
import Paywall from './views/Paywall';
import Report from './views/Report';
import InfoScreen from './views/InfoScreen';
import Header from './components/Header';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.START);
  const [purchaseMode, setPurchaseMode] = useState<PurchaseMode | null>(null);
  const [answers, setAnswers] = useState<UserAnswer[]>([]);
  const [isPaid, setIsPaid] = useState(false);
  
  const currentQuestions = useMemo(() => {
    return purchaseMode === PurchaseMode.NEW ? QUESTIONS_NEUWAGEN : QUESTIONS_GEBRAUCHT;
  }, [purchaseMode]);

  const score = useMemo(() => {
    return answers.reduce((acc, curr) => {
      if (curr.value === 'NEIN') return acc + 2;
      if (curr.value === 'WEISS_NICHT') return acc + 1;
      return acc;
    }, 0);
  }, [answers]);

  const handleAnswer = (questionId: number, value: AnswerValue) => {
    setAnswers(prev => {
      const filtered = prev.filter(a => a.questionId !== questionId);
      return [...filtered, { questionId, value }];
    });
  };

  const resetCheck = () => {
    setPurchaseMode(null);
    setAnswers([]);
    setIsPaid(false);
    setCurrentView(View.START);
  };

  const renderView = () => {
    switch (currentView) {
      case View.START:
        return <StartScreen onStart={() => setCurrentView(View.MODE)} />;
      case View.MODE:
        return (
          <ModeSelection 
            onSelect={(mode) => {
              setPurchaseMode(mode);
              setCurrentView(View.SETUP);
            }} 
          />
        );
      case View.SETUP:
        return <SetupScreen onNext={() => setCurrentView(View.QUESTIONS)} />;
      case View.QUESTIONS:
        return (
          <Questionnaire 
            questions={currentQuestions}
            answers={answers}
            onAnswer={handleAnswer}
            onComplete={() => setCurrentView(View.PAYWALL)}
          />
        );
      case View.PAYWALL:
        return <Paywall onUnlock={() => { setIsPaid(true); setCurrentView(View.REPORT); }} />;
      case View.REPORT:
        return (
          <Report 
            score={score}
            purchaseMode={purchaseMode!}
            answers={answers}
            questions={currentQuestions}
            onRestart={resetCheck}
          />
        );
      case View.INFO:
        return <InfoScreen />;
      default:
        return <StartScreen onStart={() => setCurrentView(View.MODE)} />;
    }
  };

  return (
    <div className="main-gradient text-white flex flex-col pb-24">
      <Header currentView={currentView} answersCount={answers.length} totalCount={currentQuestions.length} />
      
      <main className="flex-grow px-4 max-w-lg mx-auto w-full">
        {renderView()}
      </main>

      <BottomNav currentView={currentView} onViewChange={setCurrentView} isPaid={isPaid} />
    </div>
  );
};

export default App;

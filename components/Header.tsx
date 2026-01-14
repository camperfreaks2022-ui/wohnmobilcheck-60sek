
import React from 'react';
import { View } from '../types';

interface HeaderProps {
  currentView: View;
  answersCount: number;
  totalCount: number;
}

const Header: React.FC<HeaderProps> = ({ currentView, answersCount, totalCount }) => {
  const showProgress = currentView === View.QUESTIONS;
  const progressPercent = showProgress ? (answersCount / totalCount) * 100 : 0;

  return (
    <header className="sticky top-0 z-40 bg-[#0B1220]/80 backdrop-blur-lg w-full flex flex-col items-center">
      <div className="h-[120px] w-full flex items-center justify-center px-6">
        <img 
          src="https://raw.githubusercontent.com/camperfreaks2022-ui/Camperfreaks-assets/b9a1a68055b6c2d9a7dd059d353ec040bbe639c2/CamperFreaksSchriftlogo4WEISS.png" 
          alt="Camper Freaks Logo" 
          className="h-[82px] shrink-0 object-contain"
        />
      </div>

      {showProgress && (
        <div className="w-full px-4 pb-2 animate-in fade-in duration-300">
          <div className="flex justify-between items-center mb-1">
            <span className="font-bebas text-sm text-[#F3D2A3]">Frage {Math.min(answersCount + 1, totalCount)}/{totalCount}</span>
            <span className="font-bebas text-sm text-[#39FF88]">{Math.round(progressPercent)}%</span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-[#39FF88] transition-all duration-500 ease-out glow-green"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;


import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  currentView: View;
  onViewChange: (view: View) => void;
  isPaid: boolean;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, onViewChange, isPaid }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-[#0B1220]/90 backdrop-blur-xl border-t border-white/10 z-50 flex justify-around items-center px-4 max-w-lg mx-auto">
      <button 
        onClick={() => onViewChange(View.START)}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === View.QUESTIONS || currentView === View.MODE || currentView === View.SETUP || currentView === View.START ? 'text-[#39FF88]' : 'text-white/40'}`}
      >
        <span className="font-bebas text-sm">Check</span>
      </button>

      <button 
        onClick={() => isPaid ? onViewChange(View.REPORT) : onViewChange(View.PAYWALL)}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === View.REPORT || currentView === View.PAYWALL ? 'text-[#39FF88]' : 'text-white/40'}`}
      >
        <span className="font-bebas text-sm">Report</span>
        {!isPaid && <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse" />}
      </button>

      <button 
        onClick={() => onViewChange(View.INFO)}
        className={`flex flex-col items-center gap-1 transition-colors ${currentView === View.INFO ? 'text-[#39FF88]' : 'text-white/40'}`}
      >
        <span className="font-bebas text-sm">Info</span>
      </button>
    </nav>
  );
};

export default BottomNav;

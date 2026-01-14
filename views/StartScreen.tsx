
import React from 'react';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center text-center pt-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="mb-8 opacity-40">
        {/* Minimalist Line Art Placeholder for Sprinter Style */}
        <svg width="120" height="60" viewBox="0 0 120 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 50H110V35C110 35 105 20 90 20H40C30 20 20 30 15 35V50" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="25" cy="50" r="5" stroke="white" strokeWidth="1.5"/>
          <circle cx="95" cy="50" r="5" stroke="white" strokeWidth="1.5"/>
          <path d="M40 20V35H110" stroke="white" strokeWidth="1" strokeDasharray="4 4"/>
        </svg>
      </div>

      <h1 className="font-bebas text-4xl md:text-5xl mb-4 text-white leading-tight overflow-wrap-fix">
        Wohnmobil-Check in 60 Sekunden
      </h1>
      
      <p className="text-[#F3D2A3] text-lg font-medium mb-2 px-6">
        Mach den Check, bevor du unterschreibst.
      </p>
      
      <p className="text-white/60 text-base mb-10 px-6 italic">
        Profi-Checkliste für deinen Wohnmobilkauf.
      </p>

      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <span className="bg-white/10 px-4 py-2 rounded-full font-bebas text-xs tracking-wider border border-white/10">Neuwagen & Gebraucht</span>
        <span className="bg-white/10 px-4 py-2 rounded-full font-bebas text-xs tracking-wider border border-white/10">Top 5 Risiken</span>
      </div>

      <button 
        onClick={onStart}
        className="w-full bg-[#39FF88] text-[#0B1220] font-bebas text-xl py-5 rounded-[22px] shadow-lg glow-green active:scale-[0.98] transition-all uppercase"
      >
        Check starten
      </button>
    </div>
  );
};

export default StartScreen;

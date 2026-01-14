
import React from 'react';

interface PaywallProps {
  onUnlock: () => void;
}

const Paywall: React.FC<PaywallProps> = ({ onUnlock }) => {
  return (
    <div className="pt-8 pb-12 animate-in fade-in zoom-in-95 duration-500">
      <h2 className="font-bebas text-4xl mb-6 text-center text-[#39FF88]">Report ist bereit.</h2>
      
      <div className="glass-card p-8 mb-10 border-[#39FF88]/20">
        <p className="text-xl font-semibold mb-6">Du bekommst:</p>
        <ul className="flex flex-col gap-5 text-lg">
          <li className="flex gap-4 items-start">
            <span className="text-[#39FF88] mt-1 text-2xl">•</span>
            <span>Ampel + Score</span>
          </li>
          <li className="flex gap-4 items-start">
            <span className="text-[#39FF88] mt-1 text-2xl">•</span>
            <span>Top 5 Risiken + Erklärung + konkrete Schritte</span>
          </li>
          <li className="flex gap-4 items-start">
            <span className="text-[#39FF88] mt-1 text-2xl">•</span>
            <span>Next Steps passend zu deinem Kauf</span>
          </li>
        </ul>
      </div>

      <button 
        onClick={onUnlock}
        className="w-full bg-[#39FF88] text-[#0B1220] font-bebas text-2xl py-6 rounded-[22px] shadow-lg glow-green active:scale-[0.98] transition-all uppercase mb-4"
      >
        Report freischalten – 9,90 € (einmalig)
      </button>

      <p className="text-center text-white/40 text-sm font-medium tracking-wide">
        Einmal zahlen. Kein Abo.
      </p>
    </div>
  );
};

export default Paywall;

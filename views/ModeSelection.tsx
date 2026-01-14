
import React from 'react';
import { PurchaseMode } from '../types';

interface ModeSelectionProps {
  onSelect: (mode: PurchaseMode) => void;
}

const ModeSelection: React.FC<ModeSelectionProps> = ({ onSelect }) => {
  return (
    <div className="pt-8 animate-in fade-in slide-in-from-right-8 duration-500">
      <h2 className="font-bebas text-3xl mb-8 text-center">Kauf-Modus</h2>
      
      <div className="flex flex-col gap-6">
        <button 
          onClick={() => onSelect(PurchaseMode.NEW)}
          className="glass-card p-8 text-left active:scale-[0.98] transition-transform w-full"
        >
          <div className="font-bebas text-2xl mb-1 text-white">Neuwagenkauf</div>
          <div className="text-[#F3D2A3] text-lg font-light">Entscheidung vor Bestellung</div>
        </button>

        <button 
          onClick={() => onSelect(PurchaseMode.USED)}
          className="glass-card p-8 text-left active:scale-[0.98] transition-transform w-full"
        >
          <div className="font-bebas text-2xl mb-1 text-white">Gebrauchtwagenkauf</div>
          <div className="text-[#F3D2A3] text-lg font-light">Entscheidung vor Kauf</div>
        </button>
      </div>
    </div>
  );
};

export default ModeSelection;

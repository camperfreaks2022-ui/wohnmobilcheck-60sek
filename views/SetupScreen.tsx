
import React, { useState } from 'react';

interface SetupScreenProps {
  onNext: () => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ onNext }) => {
  const [vehicle, setVehicle] = useState('Kastenwagen');
  const [price, setPrice] = useState('30.000 € – 60.000 €');

  return (
    <div className="pt-8 pb-12 animate-in fade-in slide-in-from-right-8 duration-500">
      <h2 className="font-bebas text-3xl mb-8 text-center">Setup</h2>

      <div className="glass-card p-6 mb-8 flex flex-col gap-6">
        <section>
          <label className="font-bebas text-sm text-[#F3D2A3] block mb-3 tracking-widest uppercase">Fahrzeugtyp</label>
          <div className="grid grid-cols-2 gap-2">
            {['Kastenwagen', 'Teilintegriert', 'Vollintegriert', 'Wohnwagen'].map(v => (
              <button 
                key={v}
                onClick={() => setVehicle(v)}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${vehicle === v ? 'bg-[#39FF88] text-[#0B1220]' : 'bg-white/5 border border-white/10 text-white/70'}`}
              >
                {v}
              </button>
            ))}
          </div>
        </section>

        <section>
          <label className="font-bebas text-sm text-[#F3D2A3] block mb-3 tracking-widest uppercase">Preisrange</label>
          <div className="grid grid-cols-1 gap-2">
            {['unter 30.000 €', '30.000 € – 60.000 €', '60.000 € – 100.000 €', 'über 100.000 €'].map(p => (
              <button 
                key={p}
                onClick={() => setPrice(p)}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-all text-left ${price === p ? 'bg-[#39FF88] text-[#0B1220]' : 'bg-white/5 border border-white/10 text-white/70'}`}
              >
                {p}
              </button>
            ))}
          </div>
        </section>
      </div>

      <button 
        onClick={onNext}
        className="w-full bg-[#39FF88] text-[#0B1220] font-bebas text-xl py-5 rounded-[22px] shadow-lg glow-green active:scale-[0.98] transition-all uppercase"
      >
        Weiter
      </button>
    </div>
  );
};

export default SetupScreen;

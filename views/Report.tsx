
import React from 'react';
import { PurchaseMode, UserAnswer, Question, RiskItem } from '../types';
import { RISK_LIBRARY } from '../constants';

interface ReportProps {
  score: number;
  purchaseMode: PurchaseMode;
  answers: UserAnswer[];
  questions: Question[];
  onRestart: () => void;
}

const Report: React.FC<ReportProps> = ({ score, purchaseMode, answers, questions, onRestart }) => {
  // Score determination
  let status: 'GRÜN' | 'GELB' | 'ROT' = 'GRÜN';
  let statusColor = '#39FF88';
  let statusGlow = 'glow-green';
  if (score >= 15 && score <= 29) {
    status = 'GELB';
    statusColor = '#FFC857';
    statusGlow = 'glow-yellow';
  } else if (score >= 30) {
    status = 'ROT';
    statusColor = '#FF4D4D';
    statusGlow = 'glow-red';
  }

  const getVerdictText = () => {
    if (status === 'GRÜN') return "Das Fahrzeug macht einen soliden Eindruck. Die Risiken sind minimal und überschaubar.";
    if (status === 'GELB') return "Es gibt einige offene Punkte, die du vor dem Kauf klären musst. Sei wachsam.";
    return "Achtung! Das Risiko bei diesem Fahrzeug ist sehr hoch. Wir raten dringend zur Vorsicht oder zum Abbruch.";
  };

  // Extract Top 5 Unique Risks
  const risksToDisplay: RiskItem[] = React.useMemo(() => {
    // Collect all riskIds from questions where answer was NEIN or WEISS_NICHT
    // Fix: Explicitly type relevantRiskIds as number[] to ensure correct inference later
    const relevantRiskIds: number[] = answers
      .filter(a => a.value === 'NEIN' || a.value === 'WEISS_NICHT')
      .map(a => questions.find(q => q.id === a.questionId)?.riskId)
      .filter((id): id is number => !!id);

    // Count occurrences for weighting (simplified, just unique first 5 here as requested)
    // Fix: Explicitly type uniqueRiskIds as number[] to avoid 'unknown' index type error
    const uniqueRiskIds: number[] = Array.from(new Set(relevantRiskIds)).slice(0, 5);
    return uniqueRiskIds.map(id => RISK_LIBRARY[id]).filter((r): r is RiskItem => !!r);
  }, [answers, questions]);

  const nextStepsCount = (purchaseMode === PurchaseMode.NEW ? 6 : 6) + (status === 'GELB' ? 1 : status === 'ROT' ? 2 : 0);
  
  const getNextSteps = () => {
    const base = [
      "Alle Mängel/Zusagen schriftlich fixieren.",
      "Keine übereilte Unterschrift leisten.",
      "Zweite Person zur Besichtigung/Übergabe mitnehmen.",
      "Versicherungsangebote vergleichen.",
      "Zuladung im Fahrbetrieb wiegen.",
      "Erste kleine Fahrt zum Testen einplanen."
    ];
    if (status === 'GELB') base.push("Prüfbericht von externem Sachverständigen anfordern.");
    if (status === 'ROT') {
      base.push("Schriftliche Fristsetzung für alle Mängelbehebungen.");
      base.push("Vom Kaufvertrag Abstand nehmen, falls Bauchgefühl schlecht bleibt.");
    }
    return base.slice(0, nextStepsCount);
  };

  return (
    <div className="pt-8 pb-12 animate-in fade-in duration-700">
      <h2 className="font-bebas text-4xl mb-8 text-center">Dein Wohnmobil Risiko-Report</h2>

      {/* Main Score Section */}
      <div className="glass-card p-8 mb-8 text-center border-t-4" style={{ borderColor: statusColor }}>
        <div className={`inline-block px-6 py-2 rounded-full font-bebas text-xl mb-4 bg-white/10 ${statusGlow}`} style={{ color: statusColor }}>
          AMPEL: {status} ({score} PUNKTE)
        </div>
        <p className="text-xl font-medium leading-relaxed">{getVerdictText()}</p>
      </div>

      {/* Top 5 Risks */}
      <h3 className="font-bebas text-2xl mb-4 text-[#F3D2A3]">Top 5 Risiken</h3>
      <div className="flex flex-col gap-4 mb-10">
        {risksToDisplay.length > 0 ? risksToDisplay.map((risk, idx) => (
          <div key={risk.id} className="glass-card p-6 border-l-4 border-l-[#FF4D4D]">
            <h4 className="font-bebas text-xl mb-3 text-white">{risk.title}</h4>
            <div className="text-white/70 mb-4 italic text-base leading-relaxed">{risk.why}</div>
            <div className="bg-[#0B1220]/40 p-4 rounded-xl">
              <span className="font-bebas text-xs text-[#39FF88] block mb-3 tracking-widest">WAS JETZT TUN</span>
              <ul className="flex flex-col gap-2">
                {risk.steps.map((step, sIdx) => (
                  <li key={sIdx} className="flex gap-2 text-sm leading-relaxed">
                    <span className="text-[#39FF88]">•</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )) : (
          <div className="glass-card p-6 text-center text-white/50 italic">Keine kritischen Risiken in diesem Check identifiziert.</div>
        )}
      </div>

      {/* Next Steps */}
      <h3 className="font-bebas text-2xl mb-4 text-[#F3D2A3]">Nächste Schritte</h3>
      <div className="glass-card p-6 mb-10">
        <ul className="flex flex-col gap-4">
          {getNextSteps().map((step, idx) => (
            <li key={idx} className="flex gap-4 items-start text-lg leading-relaxed">
              <span className="w-8 h-8 rounded-full bg-[#39FF88] text-[#0B1220] flex items-center justify-center shrink-0 font-bebas text-sm">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Mini Section: Preis & Vertrag */}
      <h3 className="font-bebas text-2xl mb-4 text-[#F3D2A3]">Preis & Vertrag</h3>
      <div className="glass-card p-6 mb-12">
        <ul className="flex flex-col gap-3 text-base text-white/80">
          <li className="flex gap-2"><span>•</span> <span>Alles schriftlich festhalten.</span></li>
          <li className="flex gap-2"><span>•</span> <span>Keine mündlichen Zusagen akzeptieren.</span></li>
          <li className="flex gap-2"><span>•</span> <span>Zeitdruck ist immer ein Warnsignal.</span></li>
          <li className="flex gap-2"><span>•</span> <span>Nachweise statt schöner Geschichten fordern.</span></li>
        </ul>
      </div>

      <button 
        onClick={onRestart}
        className="w-full bg-white/10 text-white font-bebas text-xl py-5 rounded-[22px] border border-white/20 active:scale-[0.98] transition-all uppercase"
      >
        Check neu starten
      </button>
    </div>
  );
};

export default Report;

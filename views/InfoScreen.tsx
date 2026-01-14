
import React from 'react';

const InfoScreen: React.FC = () => {
  return (
    <div className="pt-8 pb-12 animate-in fade-in duration-500 flex flex-col gap-8">
      <h2 className="font-bebas text-4xl mb-4 text-center">Info</h2>

      <section className="glass-card p-6">
        <h3 className="font-bebas text-xl mb-4 text-[#39FF88]">So funktioniert’s</h3>
        <p className="text-white/80 leading-relaxed">
          Du beantwortest die Fragen. Danach bekommst du deinen Risiko-Report mit Ampel, Score, Top 5 Risiken und klaren nächsten Schritten.
        </p>
      </section>

      <section className="glass-card p-6">
        <h3 className="font-bebas text-xl mb-4 text-[#39FF88]">Kontakt</h3>
        <p className="text-white/80">E-Mail: <span className="text-[#39FF88]">support@camperfreaks.de</span></p>
        <p className="text-white/60 text-sm mt-1">Antwortzeit: 24–48 Stunden</p>
      </section>

      <section className="glass-card p-6">
        <h3 className="font-bebas text-xl mb-4 text-[#39FF88]">Impressum</h3>
        <div className="text-white/80 flex flex-col gap-1">
          <p className="font-bold">Perikles Group</p>
          <p>[Vorname Nachname / Verantwortlicher]</p>
          <p>[Straße + Hausnummer]</p>
          <p>[PLZ + Ort]</p>
          <p>[Land]</p>
          <p className="mt-2">E-Mail: support@camperfreaks.de</p>
        </div>
      </section>

      <section className="px-2">
        <h3 className="font-bebas text-sm text-white/40 tracking-widest mb-2">DATENSCHUTZ</h3>
        <p className="text-xs text-white/40 leading-relaxed">
          Diese App verwendet deine Antworten nur zur Auswertung. Keine Weitergabe oder Verkauf von Daten. Zahlung über Zahlungsanbieter (z.B. Stripe).
        </p>
      </section>
    </div>
  );
};

export default InfoScreen;

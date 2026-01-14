
import { Question, RiskItem } from './types';

export const QUESTIONS_NEUWAGEN: Question[] = [
  { id: 1, text: "Werden alle Zusagen schriftlich im Vertrag festgehalten?", riskId: 2 },
  { id: 2, text: "Ist der endgültige Gesamtpreis transparent (inkl. Pakete, Überführung, Extras)?", riskId: 16 },
  { id: 3, text: "Ist die Lieferzeit verbindlich schriftlich fixiert?", riskId: 17 },
  { id: 4, text: "Sind Anzahlungen, Zahlungsplan und Storno-Regeln klar geregelt?", riskId: 18 },
  { id: 5, text: "Ist exakt dokumentiert, welches Modell und welche Variante du bekommst?", riskId: 2 },
  { id: 6, text: "Sind alle bestellten Pakete/Optionen eindeutig im Angebot aufgelistet?", riskId: 16 },
  { id: 7, text: "Ist die Garantie klar erklärt und schriftlich dokumentiert?", riskId: 2 },
  { id: 8, text: "Ist klar geregelt, wie Mängel nachträglich behoben werden (Ablauf & Fristen)?", riskId: 2 },
  { id: 9, text: "Gibt es ein schriftliches Übergabeprotokoll/Übergabeprozess?", riskId: 2 },
  { id: 10, text: "Ist die Dichtigkeitsgarantie + Bedingung (Wartung/Intervalle) verständlich erklärt?", riskId: 2 },
  { id: 11, text: "Ist Gewicht/Zuladung realistisch erklärt?", riskId: 15 },
  { id: 12, text: "Sind Maße (Höhe/Länge/Breite) für deinen Alltag passend erklärt?", riskId: 2 },
  { id: 13, text: "Ist Reifen-/Felgen-/Traglast-Kombi klar dokumentiert?", riskId: 2 },
  { id: 14, text: "Ist Winterpaket/Isolierung klar enthalten oder ausgeschlossen?", riskId: 16 },
  { id: 15, text: "Ist Markise/Solar/Batteriepaket klar enthalten oder ausgeschlossen?", riskId: 16 },
  { id: 16, text: "Wurde schriftlich bestätigt, was NICHT enthalten ist?", riskId: 2 },
  { id: 17, text: "Hast du Vergleichspreise von anderen Händlern eingeholt?", riskId: 4 },
  { id: 18, text: "Wurde dir Zeitdruck gemacht (“heute entscheiden”)?", riskId: 3 },
  { id: 19, text: "Gibt es widersprüchliche Aussagen oder schwammige Formulierungen?", riskId: 4 },
  { id: 20, text: "Hast du ein schlechtes Bauchgefühl?", riskId: 19 },
];

export const QUESTIONS_GEBRAUCHT: Question[] = [
  { id: 1, text: "Gibt es ein Feuchtigkeitsmessprotokoll der letzten 12 Monate?", riskId: 1 },
  { id: 2, text: "Riecht es innen muffig oder feucht?", riskId: 1 },
  { id: 3, text: "Gibt es wellige Tapete/weiches Holz/Verfärbungen?", riskId: 1 },
  { id: 4, text: "Gibt es sichtbare Wasserränder an Decke/Wänden?", riskId: 1 },
  { id: 5, text: "Gibt es Wartungsnachweise/Rechnungen/Servicehistorie?", riskId: 5 },
  { id: 6, text: "Mehr als 2 Vorbesitzer?", riskId: 5 },
  { id: 7, text: "Wurden Unfallschäden oder Reparaturen erwähnt?", riskId: 5 },
  { id: 8, text: "Gibt es Rost am Unterboden/Rahmen/Achsen?", riskId: 6 },
  { id: 9, text: "Reifen älter als 6 Jahre?", riskId: 7 },
  { id: 10, text: "Ungewöhnliche Geräusche bei 30–90 km/h?", riskId: 8 },
  { id: 11, text: "Probefahrt war möglich und wurde gemacht?", riskId: 9 },
  { id: 12, text: "Heizung + Warmwasser funktioniert im Testbetrieb (10 Min)?", riskId: 10 },
  { id: 13, text: "Kühlschrank läuft auf 230V und Gas (wenn möglich testen)?", riskId: 11 },
  { id: 14, text: "Batterie/Landstrom/Sicherungen unauffällig?", riskId: 12 },
  { id: 15, text: "Funktioniert Wasseranlage (Pumpe, Hähne, Toilette)?", riskId: 13 },
  { id: 16, text: "Funktionieren Fenster/Dachhauben leichtgängig und dicht?", riskId: 14 },
  { id: 17, text: "Zustand Dichtungen/Fugen wirkt sauber?", riskId: 14 },
  { id: 18, text: "Markise/Zubehör vorhanden und funktionsfähig?", riskId: 5 },
  { id: 19, text: "Gasprüfung vorhanden (wenn relevant) oder Nachweis fehlt?", riskId: 5 },
  { id: 20, text: "Unterlagen vollständig (Zulassung, COC, Bedienungshefte)?", riskId: 5 },
  { id: 21, text: "Kilometerstand/Technikzustand plausibel erklärt?", riskId: 5 },
  { id: 22, text: "Umbauten/Einbauten fachgerecht dokumentiert?", riskId: 20 },
  { id: 23, text: "Verkäufer macht Druck (“heute entscheiden”)?", riskId: 3 },
  { id: 24, text: "Aussagen widersprüchlich oder Details fehlen?", riskId: 4 },
  { id: 25, text: "Schlechtes Bauchgefühl?", riskId: 19 },
];

export const RISK_LIBRARY: Record<number, RiskItem> = {
  1: {
    id: 1,
    title: "Feuchtigkeit ungeklärt / Wasserschaden-Risiko",
    why: "Feuchtigkeit ist der teuerste Schaden am Aufbau und kommt oft erst Wochen später richtig raus.",
    steps: [
      "Messprotokoll verlangen oder vor Ort messen lassen (Ecken, Fenster, Dach, Bad).",
      "Auf Warnzeichen achten: muffig, wellige Tapete, weiches Holz, Verfärbungen.",
      "Wenn unklar: Abstand oder nur mit klarer Klärung + deutlichem Preisnachlass."
    ]
  },
  2: {
    id: 2,
    title: "Mündliche Zusagen / nichts schriftlich",
    why: "Wenn es nicht im Vertrag steht, zählt es später oft nicht – dann hast du keinen Hebel.",
    steps: [
      "Zusagen als klare Stichpunkte schriftlich aufnehmen lassen (Ausstattung, Preis, Termin).",
      "Unterschrift erst, wenn es schriftlich fixiert ist.",
      "“Das machen wir später” nicht akzeptieren – später wird’s teuer."
    ]
  },
  3: {
    id: 3,
    title: "Zeitdruck vom Verkäufer",
    why: "Druck ist kein Argument – Druck ist ein Warnsignal.",
    steps: [
      "Sofort Tempo rausnehmen: “Ich entscheide nicht heute.”",
      "Vergleichsangebot holen und 1 Nacht drüber schlafen.",
      "Wenn der Verkäufer nervös wird: weiterziehen."
    ]
  },
  4: {
    id: 4,
    title: "Widersprüchliche Aussagen / schwammige Details",
    why: "Widersprüche bedeuten fast immer: Infos fehlen oder es gibt ein Thema, das nicht offen gesagt wird.",
    steps: [
      "Konkrete Nachweise verlangen (Rechnungen, Service, Dokumente).",
      "Jede Aussage einmal klar bestätigen lassen: schriftlich oder per Mail.",
      "Wenn’s weiter schwammig bleibt: Kauf stoppen."
    ]
  },
  5: {
    id: 5,
    title: "Keine Wartung / keine Rechnungen / keine Historie",
    why: "Ohne Historie kaufst du oft “blind” – und versteckte Probleme kommen später.",
    steps: [
      "Rechnungen/Serviceberichte zeigen lassen (nicht nur erzählen).",
      "Prüfen, ob wichtige Dinge gemacht wurden (Bremsen, Reifen, Dichtungen).",
      "Wenn nichts da ist: Preis runter oder Abstand."
    ]
  },
  6: {
    id: 6,
    title: "Rost am Unterboden / Rahmen",
    why: "Rost ist nicht nur Optik – es entscheidet über Sicherheit und Lebensdauer.",
    steps: [
      "Unterboden richtig anschauen (Taschenlampe) und Fotos machen.",
      "Bei starkem Rost: nur mit Fachcheck oder lieber lassen.",
      "Roststellen dokumentieren und Kosten realistisch einpreisen."
    ]
  },
  7: {
    id: 7,
    title: "Reifen zu alt",
    why: "Reifen können gut aussehen und trotzdem zu alt sein – das ist ein Sicherheits- und Kostenfaktor.",
    steps: [
      "DOT-Nummer checken (Alter).",
      "Ab 6 Jahren einplanen: Wechsel.",
      "Preisverhandlung: Reifen = echter Geldpunkt."
    ]
  },
  8: {
    id: 8,
    title: "Ungewöhnliche Geräusche bei 30–90 km/h",
    why: "Geräusche sind selten “nichts” – oft steckt Fahrwerk, Lager oder Antrieb dahinter.",
    steps: [
      "Probefahrt nochmal bewusst durchführen (ruhige Strecke).",
      "Geräusche filmen/aufnehmen.",
      "Wenn ungeklärt: Kauf stoppen oder Fachcheck."
    ]
  },
  9: {
    id: 9,
    title: "Probefahrt nicht möglich / wird blockiert",
    why: "Wer eine Probefahrt verhindert, versteckt oft ein Thema.",
    steps: [
      "Ohne Probefahrt: kein Kauf.",
      "Kurzstrecke + Autobahn/80 km/h testen.",
      "Bremsen, Geradeauslauf, Lenkung prüfen."
    ]
  },
  10: {
    id: 10,
    title: "Heizung & Warmwasser ungeprüft (Gebraucht)",
    why: "Wenn die Heizung spinnt, wird’s teuer und du hast sofort Stress beim Campen.",
    steps: [
      "Testlauf mindestens 10 Minuten.",
      "Warmwasser an, Temperatur prüfen.",
      "Bei Problemen: Reparaturkosten kalkulieren oder Abstand."
    ]
  },
  11: {
    id: 11,
    title: "Kühlschrank nicht geprüft (Gebraucht)",
    why: "Kühlschrank ist Pflicht – und ein Defekt ist teuer und nervt permanent.",
    steps: [
      "230V testen, wenn möglich Gas testen.",
      "Temperaturveränderung prüfen (nicht nur “Licht an”).",
      "Bei unklarer Funktion: Kauf stoppen oder Abschlag."
    ]
  },
  12: {
    id: 12,
    title: "Strom/Batterie/Landstrom ungeklärt (Gebraucht)",
    why: "Elektrik-Probleme sind Zeitfresser und schwer zu finden.",
    steps: [
      "Landstrom anschließen, Steckdosen testen.",
      "Batterie-Verhalten prüfen (Laden/Entladen).",
      "Sicherungen/Panel checken."
    ]
  },
  13: {
    id: 13,
    title: "Wasseranlage / Toilette ungeprüft (Gebraucht)",
    why: "Wasserprobleme sind oft versteckt und werden unterwegs richtig unangenehm.",
    steps: [
      "Pumpe laufen lassen, alle Hähne testen.",
      "WC-Spülung checken.",
      "Abfluss prüfen (läuft sauber ab?)."
    ]
  },
  14: {
    id: 14,
    title: "Fenster / Dachhauben / Dichtungen auffällig (Gebraucht)",
    why: "Kleine Undichtigkeiten werden schnell zu großen Schäden.",
    steps: [
      "Dichtungen fühlen und anschauen (rissig, porös?).",
      "Rahmenbereiche prüfen (Verfärbungen, weich).",
      "Bei Unsicherheit: Feuchtigkeitsmessung verpflichtend."
    ]
  },
  15: {
    id: 15,
    title: "Zuladung / Gewicht unrealistisch (Neuwagen)",
    why: "Zu wenig Zuladung macht dir den Camper kaputt – und du fährst am Limit.",
    steps: [
      "Leergewicht + echte Ausstattung rechnen lassen.",
      "Klären: Was bleibt real übrig?",
      "Wenn’s knapp ist: Ausstattung anpassen oder anderes Modell."
    ]
  },
  16: {
    id: 16,
    title: "Preis/Extras nicht transparent (Neuwagen)",
    why: "Extras machen aus “guter Deal” schnell +10.000€ ohne dass du’s merkst.",
    steps: [
      "Endpreis schriftlich verlangen (inkl. Überführung, Pakete).",
      "Liste: enthalten / nicht enthalten.",
      "Keine Unterschrift bei offenen Preisen."
    ]
  },
  17: {
    id: 17,
    title: "Lieferzeit nicht verbindlich (Neuwagen)",
    why: "Ohne feste Zusage wird aus “Sommerurlaub” schnell “nächstes Jahr”.",
    steps: [
      "Lieferdatum schriftlich fixieren.",
      "Vertragliche Regelung bei Verzögerung klären.",
      "Bei schwammigen Aussagen: Anbieter wechseln."
    ]
  },
  18: {
    id: 18,
    title: "Storno/Anzahlung unsauber geregelt (Neuwagen)",
    why: "Falsch geregelt = Geld weg oder Stress bei Rücktritt.",
    steps: [
      "Zahlungsplan und Storno schriftlich klären.",
      "Keine riesige Anzahlung ohne klare Bedingungen.",
      "Alles schwarz auf weiß."
    ]
  },
  19: {
    id: 19,
    title: "Bauchgefühl schlecht",
    why: "Wenn dein Bauch “Nein” sagt, passt oft etwas nicht – auch wenn’s keiner ausspricht.",
    steps: [
      "Pause machen und nicht unterschreiben.",
      "Check nochmal neu durchgehen oder zweite Person drüberschauen lassen.",
      "Wenn’s bleibt: weiterziehen."
    ]
  },
  20: {
    id: 20,
    title: "Umbauten ohne Nachweis (Gebraucht)",
    why: "DIY-Umbauten können gut sein – oder dir später alles zerschießen (Elektrik/Gas/Wasser).",
    steps: [
      "Dokumentation verlangen (Rechnungen, Einbau, Abnahmen).",
      "Sichtprüfung: sauber verlegt, abgesichert, ordentlich.",
      "Wenn unklar: Preis runter oder Abstand."
    ]
  }
};

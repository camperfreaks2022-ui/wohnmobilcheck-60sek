
export enum View {
  START = 'START',
  MODE = 'MODE',
  SETUP = 'SETUP',
  QUESTIONS = 'QUESTIONS',
  PAYWALL = 'PAYWALL',
  REPORT = 'REPORT',
  INFO = 'INFO'
}

export enum PurchaseMode {
  NEW = 'NEUWAGEN',
  USED = 'GEBRAUCHTWAGEN'
}

export type AnswerValue = 'JA' | 'NEIN' | 'WEISS_NICHT';

export interface Question {
  id: number;
  text: string;
  riskId?: number; // Maps to Risk Library
}

export interface UserAnswer {
  questionId: number;
  value: AnswerValue;
}

export interface RiskItem {
  id: number;
  title: string;
  why: string;
  steps: string[];
}

export type SessionPhase =
  | "idle"
  | "card-selected"
  | "inserting"
  | "phase1"
  | "phase2"
  | "phase3"
  | "phase4"
  | "result";

export interface SoilData {
  ph: number;
  n: number; // kg/ha or similar
  p: number;
  k: number;
  aez: string;
  area: string; // "33 decimal" or "2.4 ha"
}

export interface SmartCard {
  id: string;
  country: string;
  countryCode: string;
  flag: string;
  language: string;
  farmerName: string;
  region: string;
  soil: SoilData;
  crops: string[];
}

export interface LogEntry {
  id: string;
  timestamp: string;
  type: "info" | "q" | "ans" | "result" | "warn";
  message: string;
}

export interface SymptomAnswers {
  yellowingLeaves: boolean;
  stuntedGrowth: boolean;
  waterStress: boolean;
  pestDamage: boolean;
  soilCompaction: boolean;
}

export interface DiagnosticQuestion {
  id: keyof SymptomAnswers;
  label: string;
  question: string;
}

export interface AdvisorySlip {
  cardId: string;
  farmerName: string;
  crop: string;
  generatedAt: string;
  recommendations: string[];
  inputRequired: string[];
  nextCheckDate: string;
}

export interface SessionState {
  selectedCard: SmartCard | null;
  sessionPhase: SessionPhase;
  currentStep: number;
  chosenCrop: string;
  symptoms: SymptomAnswers;
  logEntries: LogEntry[];
  advisorySlip: AdvisorySlip | null;
  currentQuestion: number;
  isSpeaking: boolean;
}

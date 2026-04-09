import { useCallback, useReducer, useRef } from "react";
import { DIAGNOSTIC_QUESTIONS } from "../data/questions";
import { generateAdvisory } from "../lib/advisory";
import type {
  AdvisorySlip,
  LogEntry,
  SessionPhase,
  SessionState,
  SmartCard,
  SymptomAnswers,
} from "../types/kiosk";

// ─── State ────────────────────────────────────────────────────────────────────

const DEFAULT_SYMPTOMS: SymptomAnswers = {
  yellowingLeaves: false,
  stuntedGrowth: false,
  waterStress: false,
  pestDamage: false,
  soilCompaction: false,
};

const INITIAL_STATE: SessionState = {
  selectedCard: null,
  sessionPhase: "idle",
  currentStep: 0,
  chosenCrop: "",
  symptoms: { ...DEFAULT_SYMPTOMS },
  logEntries: [],
  advisorySlip: null,
  currentQuestion: 0,
  isSpeaking: false,
};

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: "SELECT_CARD"; card: SmartCard }
  | { type: "SET_PHASE"; phase: SessionPhase }
  | { type: "ADD_LOG"; entry: LogEntry }
  | { type: "CLEAR_LOG" }
  | { type: "CHOOSE_CROP"; crop: string }
  | { type: "ANSWER_SYMPTOM"; id: keyof SymptomAnswers; value: boolean }
  | { type: "NEXT_QUESTION" }
  | { type: "SET_ADVISORY"; slip: AdvisorySlip }
  | { type: "SET_SPEAKING"; value: boolean }
  | { type: "RESET" };

function reducer(state: SessionState, action: Action): SessionState {
  switch (action.type) {
    case "SELECT_CARD":
      return {
        ...state,
        selectedCard: action.card,
        sessionPhase: "card-selected",
      };
    case "SET_PHASE":
      return { ...state, sessionPhase: action.phase };
    case "ADD_LOG":
      return { ...state, logEntries: [...state.logEntries, action.entry] };
    case "CLEAR_LOG":
      return { ...state, logEntries: [] };
    case "CHOOSE_CROP":
      return { ...state, chosenCrop: action.crop };
    case "ANSWER_SYMPTOM":
      return {
        ...state,
        symptoms: { ...state.symptoms, [action.id]: action.value },
      };
    case "NEXT_QUESTION":
      return { ...state, currentQuestion: state.currentQuestion + 1 };
    case "SET_ADVISORY":
      return { ...state, advisorySlip: action.slip };
    case "SET_SPEAKING":
      return { ...state, isSpeaking: action.value };
    case "RESET":
      return { ...INITIAL_STATE, logEntries: [] };
    default:
      return state;
  }
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useKioskSession() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const logIdRef = useRef(0);

  // ── Logging ────────────────────────────────────────────────────────────────

  const addLog = useCallback((type: LogEntry["type"], message: string) => {
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, "0")}:${String(
      now.getMinutes(),
    ).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    const entry: LogEntry = {
      id: `log-${++logIdRef.current}`,
      timestamp: ts,
      type,
      message,
    };
    dispatch({ type: "ADD_LOG", entry });
  }, []);

  const clearLog = useCallback(() => {
    dispatch({ type: "CLEAR_LOG" });
  }, []);

  // ── Phase transitions ──────────────────────────────────────────────────────

  const selectCard = useCallback(
    (card: SmartCard) => {
      dispatch({ type: "SELECT_CARD", card });
      addLog("info", `Card selected: ${card.id} — ${card.farmerName}`);
    },
    [addLog],
  );

  const insertCard = useCallback(
    (card: SmartCard) => {
      dispatch({ type: "SET_PHASE", phase: "inserting" });
      addLog("info", "Inserting smart card into reader…");

      setTimeout(() => {
        dispatch({ type: "SET_PHASE", phase: "phase1" });
        addLog("info", `Card authenticated. Welcome, ${card.farmerName}.`);
        addLog(
          "info",
          `Soil profile loaded: pH ${card.soil.ph} | N:${card.soil.n} P:${card.soil.p} K:${card.soil.k} | ${card.soil.aez}`,
        );
      }, 1800);
    },
    [addLog],
  );

  const confirmProfile = useCallback(() => {
    dispatch({ type: "SET_PHASE", phase: "phase2" });
    addLog("info", "Profile confirmed. Proceeding to crop selection.");
  }, [addLog]);

  const chooseCrop = useCallback(
    (crop: string) => {
      dispatch({ type: "CHOOSE_CROP", crop });
      dispatch({ type: "SET_PHASE", phase: "phase3" });
      addLog("info", `Crop selected: ${crop}`);
      addLog("q", DIAGNOSTIC_QUESTIONS[0].question);
    },
    [addLog],
  );

  const answerQuestion = useCallback(
    (id: keyof SymptomAnswers, value: boolean) => {
      dispatch({ type: "ANSWER_SYMPTOM", id, value });
      addLog("ans", `${id}: ${value ? "YES" : "NO"}`);

      const nextIndex = state.currentQuestion + 1;
      if (nextIndex < DIAGNOSTIC_QUESTIONS.length) {
        dispatch({ type: "NEXT_QUESTION" });
        addLog("q", DIAGNOSTIC_QUESTIONS[nextIndex].question);
      } else {
        // All questions answered — generate advisory
        dispatch({ type: "SET_PHASE", phase: "phase4" });
        addLog("info", "Diagnostic complete. Generating advisory…");
      }
    },
    [state.currentQuestion, addLog],
  );

  const generateResult = useCallback(
    (card: SmartCard, crop: string, symptoms: SymptomAnswers) => {
      const slip = generateAdvisory(card, crop, symptoms);
      dispatch({ type: "SET_ADVISORY", slip });
      dispatch({ type: "SET_PHASE", phase: "result" });
      addLog(
        "result",
        `Advisory generated — ${slip.recommendations.length} recommendations`,
      );
      addLog("info", `Next check scheduled: ${slip.nextCheckDate}`);
    },
    [addLog],
  );

  // ── Voice playback ─────────────────────────────────────────────────────────

  const speakAdvisory = useCallback((text: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.92;
    utterance.pitch = 1;
    utterance.lang = "en-US";
    utterance.onstart = () => dispatch({ type: "SET_SPEAKING", value: true });
    utterance.onend = () => dispatch({ type: "SET_SPEAKING", value: false });
    utterance.onerror = () => dispatch({ type: "SET_SPEAKING", value: false });
    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, []);

  const stopSpeaking = useCallback(() => {
    window.speechSynthesis.cancel();
    dispatch({ type: "SET_SPEAKING", value: false });
  }, []);

  // ── Print ──────────────────────────────────────────────────────────────────

  const printSlip = useCallback((slip: AdvisorySlip) => {
    const win = window.open("", "_blank", "width=400,height=700");
    if (!win) return;
    win.document.write(`<!DOCTYPE html><html><head>
      <title>Advisory Slip — ${slip.cardId}</title>
      <style>
        body { font-family: 'Courier New', monospace; font-size: 11px; padding: 16px; color: #111; }
        h1 { font-size: 13px; border-bottom: 1px dashed #999; padding-bottom: 4px; margin-bottom: 8px; }
        .row { display: flex; justify-content: space-between; margin-bottom: 2px; }
        .rec { border-top: 1px dotted #ccc; padding: 4px 0; }
        .input { background: #f5f5f5; padding: 2px 4px; margin: 2px 0; }
        .footer { margin-top: 12px; border-top: 1px dashed #999; font-size: 10px; color: #666; text-align: center; }
      </style>
    </head><body>
      <h1>POCKET AGRONOMIST — ADVISORY SLIP</h1>
      <div class="row"><span>Card ID:</span><span>${slip.cardId}</span></div>
      <div class="row"><span>Farmer:</span><span>${slip.farmerName}</span></div>
      <div class="row"><span>Crop:</span><span>${slip.crop}</span></div>
      <div class="row"><span>Generated:</span><span>${new Date(slip.generatedAt).toLocaleString()}</span></div>
      <div class="row"><span>Next Check:</span><span>${slip.nextCheckDate}</span></div>
      <br/>
      <strong>RECOMMENDATIONS:</strong>
      ${slip.recommendations.map((r, i) => `<div class="rec">${i + 1}. ${r}</div>`).join("")}
      ${slip.inputRequired.length ? `<br/><strong>INPUTS REQUIRED:</strong>${slip.inputRequired.map((i) => `<div class="input">→ ${i}</div>`).join("")}` : ""}
      <div class="footer">pocketagronomist.io · Built with Caffeine.ai · MDPI IECAG 2025</div>
    </body></html>`);
    win.document.close();
    win.print();
  }, []);

  // ── Reset ──────────────────────────────────────────────────────────────────

  const reset = useCallback(() => {
    window.speechSynthesis.cancel();
    dispatch({ type: "RESET" });
  }, []);

  return {
    state,
    selectCard,
    insertCard,
    confirmProfile,
    chooseCrop,
    answerQuestion,
    generateResult,
    speakAdvisory,
    stopSpeaking,
    printSlip,
    reset,
    addLog,
    clearLog,
  };
}

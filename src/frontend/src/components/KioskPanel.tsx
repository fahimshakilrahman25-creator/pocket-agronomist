import { useCallback } from "react";
import { DIAGNOSTIC_QUESTIONS } from "../data/questions";
import type { useKioskSession } from "../hooks/useKioskSession";
import type { SymptomAnswers } from "../types/kiosk";
import { KioskCardReader } from "./KioskCardReader";
import { KioskComponents } from "./KioskComponents";
import { KioskPrinter } from "./KioskPrinter";
import { KioskScreen } from "./KioskScreen";

type KioskProps = {
  session: ReturnType<typeof useKioskSession>;
};

export function KioskPanel({ session }: KioskProps) {
  const { state } = session;
  const { sessionPhase: phase } = state;

  // ── Adapter handlers ───────────────────────────────────────────────────────

  const handleConfirmProfile = useCallback(
    (answer: boolean) => {
      if (answer) {
        session.confirmProfile();
      } else {
        session.reset();
      }
    },
    [session],
  );

  const handleSelectCrop = useCallback(
    (crop: string) => {
      session.chooseCrop(crop);
    },
    [session],
  );

  // The KioskScreen passes back the symptom key (or "no"/"unsure") as a string
  const handleAnswerQuestion = useCallback(
    (answer: string) => {
      const q = DIAGNOSTIC_QUESTIONS[state.currentQuestion];
      if (!q) return;

      if (answer === q.id) {
        session.answerQuestion(q.id as keyof SymptomAnswers, true);
      } else {
        // "no" or "unsure" both map to false
        session.answerQuestion(q.id as keyof SymptomAnswers, false);
      }
    },
    [session, state.currentQuestion],
  );

  const handleInsertCard = useCallback(() => {
    if (state.selectedCard) {
      session.insertCard(state.selectedCard);
    }
  }, [session, state.selectedCard]);

  return (
    <div
      className="flex flex-col py-4 gap-0"
      data-ocid="kiosk-panel"
      style={{ minHeight: "100%" }}
    >
      {/* ── Machine Frame ────────────────────────────────────────────── */}
      <div
        className="mx-4 mb-4 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, oklch(0.155 0.048 156) 0%, oklch(0.128 0.040 156) 100%)",
          border: "2px solid oklch(0.26 0.058 156)",
          borderRadius: "2px",
          boxShadow:
            "0 12px 40px 0 rgba(0,0,0,0.55), inset 0 1px 0 0 rgba(212,168,67,0.10), inset 0 -1px 0 0 rgba(0,0,0,0.3)",
        }}
      >
        {/* ── Machine Header ────────────────────────────────────────── */}
        <div
          className="flex items-center justify-between px-3 py-2"
          style={{
            background: "oklch(0.175 0.054 156)",
            borderBottom: "1px solid oklch(0.24 0.055 156)",
          }}
        >
          <div>
            <div
              className="font-mono font-semibold"
              style={{
                color: "oklch(0.718 0.148 68)",
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
              }}
            >
              POCKET AGRONOMIST
            </div>
            <div
              className="font-mono"
              style={{
                color: "oklch(0.40 0.065 156)",
                fontSize: "0.5rem",
                letterSpacing: "0.10em",
                marginTop: "1px",
              }}
            >
              Smart Precision Farming Kiosk · v2.1
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{
                background:
                  phase !== "idle"
                    ? "oklch(0.62 0.19 145)"
                    : "oklch(0.30 0.055 156)",
                boxShadow:
                  phase !== "idle"
                    ? "0 0 7px oklch(0.62 0.19 145 / 0.8)"
                    : "none",
                animation:
                  phase !== "idle" ? "pulse-dot 2s ease infinite" : "none",
              }}
            />
            <span
              className="font-mono"
              style={{
                fontSize: "0.52rem",
                color:
                  phase !== "idle"
                    ? "oklch(0.55 0.15 145)"
                    : "oklch(0.32 0.055 156)",
                letterSpacing: "0.06em",
              }}
            >
              {phase === "idle"
                ? "STANDBY"
                : phase === "inserting"
                  ? "READING"
                  : phase === "phase4"
                    ? "COMPUTING"
                    : phase === "result"
                      ? "COMPLETE"
                      : "ACTIVE"}
            </span>
          </div>
        </div>

        {/* ── Kiosk Screen ──────────────────────────────────────────── */}
        <KioskScreen
          state={state}
          onConfirmProfile={handleConfirmProfile}
          onSelectCrop={handleSelectCrop}
          onAnswerQuestion={handleAnswerQuestion}
        />

        {/* ── Card Reader ───────────────────────────────────────────── */}
        <KioskCardReader
          phase={phase}
          selectedCard={state.selectedCard}
          onInsertCard={handleInsertCard}
        />

        {/* ── System Components ─────────────────────────────────────── */}
        <KioskComponents phase={phase} />

        {/* ── Thermal Printer + Speaker ─────────────────────────────── */}
        <KioskPrinter
          phase={phase}
          advisorySlip={state.advisorySlip}
          isSpeaking={state.isSpeaking}
        />
      </div>

      {/* ── Session Log ──────────────────────────────────────────────── */}
      <div
        className="mx-4 flex flex-col"
        style={{
          background: "oklch(0.10 0.030 156)",
          border: "1px solid oklch(0.20 0.044 156)",
          borderRadius: "1px",
          minHeight: "100px",
          maxHeight: "200px",
          flex: 1,
        }}
      >
        <div
          className="flex items-center justify-between px-2 py-1"
          style={{
            background: "oklch(0.135 0.044 156)",
            borderBottom: "1px solid oklch(0.20 0.044 156)",
          }}
        >
          <span
            className="font-mono text-xs"
            style={{ color: "oklch(0.40 0.065 156)", letterSpacing: "0.1em" }}
          >
            SESSION LOG
          </span>
          {state.logEntries.length > 0 && (
            <button
              type="button"
              className="font-mono text-xs transition-smooth"
              style={{ color: "oklch(0.40 0.065 156)" }}
              onClick={session.reset}
              data-ocid="log-clear-btn"
            >
              CLR
            </button>
          )}
        </div>
        <div
          className="flex-1 overflow-y-auto p-2 space-y-1 log-scroll"
          data-ocid="session-log"
        >
          {state.logEntries.length === 0 && (
            <div
              className="font-mono text-xs"
              style={{ color: "oklch(0.32 0.055 156)" }}
            >
              — awaiting session —
            </div>
          )}
          {state.logEntries.map((entry) => (
            <div
              key={entry.id}
              className="flex gap-2 font-mono text-xs leading-tight animate-slide-up"
            >
              <span style={{ color: "oklch(0.32 0.055 156)", flexShrink: 0 }}>
                {entry.timestamp}
              </span>
              <span
                style={{
                  color:
                    entry.type === "result"
                      ? "oklch(0.718 0.148 68)"
                      : entry.type === "q"
                        ? "oklch(0.62 0.19 145)"
                        : entry.type === "ans"
                          ? "oklch(0.52 0.10 156)"
                          : entry.type === "warn"
                            ? "oklch(0.65 0.19 55)"
                            : "oklch(0.58 0.03 156)",
                  wordBreak: "break-word",
                }}
              >
                {entry.type === "q" ? "Q: " : entry.type === "ans" ? "A: " : ""}
                {entry.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

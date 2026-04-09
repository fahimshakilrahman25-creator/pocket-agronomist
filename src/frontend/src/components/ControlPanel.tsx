import React, { useEffect } from "react";
import { SMART_CARDS } from "../data/cards";
import { DIAGNOSTIC_QUESTIONS } from "../data/questions";
import type { useKioskSession } from "../hooks/useKioskSession";
import { AdvisorySlip } from "./AdvisorySlip";
import { CardSelector } from "./CardSelector";
import { SessionLog } from "./SessionLog";
import { StepIndicator } from "./StepIndicator";
import { VoiceOverlay } from "./VoiceOverlay";

type ControlProps = {
  session: ReturnType<typeof useKioskSession>;
};

// ─── KBtn ──────────────────────────────────────────────────────────────────────

function KBtn({
  children,
  onClick,
  variant = "default",
  disabled = false,
  dataOcid,
}: {
  children: React.ReactNode;
  onClick: () => void;
  variant?: "default" | "primary" | "gold" | "ghost";
  disabled?: boolean;
  dataOcid?: string;
}) {
  const styles: Record<string, React.CSSProperties> = {
    default: {
      background: "oklch(0.22 0.055 156)",
      color: "oklch(0.918 0.018 156)",
      border: "1px solid oklch(0.296 0.083 156)",
    },
    primary: {
      background: "oklch(0.296 0.083 156)",
      color: "oklch(0.95 0.01 156)",
      border: "1px solid oklch(0.40 0.10 156)",
    },
    gold: {
      background: "oklch(0.718 0.148 68)",
      color: "oklch(0.08 0.02 68)",
      border: "1px solid oklch(0.82 0.14 68)",
    },
    ghost: {
      background: "transparent",
      color: "oklch(0.62 0.03 156)",
      border: "1px solid oklch(0.24 0.055 156)",
    },
  };
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      data-ocid={dataOcid}
      style={{
        ...styles[variant],
        borderRadius: "2px",
        padding: "6px 14px",
        fontSize: "0.75rem",
        fontFamily: "var(--font-body)",
        fontWeight: 500,
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transition: "all 0.2s ease",
        letterSpacing: "0.03em",
      }}
    >
      {children}
    </button>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────

function Section({
  title,
  children,
  accent,
}: {
  title: string;
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div
      className="rounded-sm overflow-hidden animate-slide-up"
      style={{
        border: accent
          ? "1px solid oklch(0.718 0.148 68 / 0.4)"
          : "1px solid oklch(0.24 0.055 156)",
        background: "oklch(0.145 0.045 156)",
      }}
    >
      <div
        className="flex items-center gap-2 px-4 py-2 border-b border-border"
        style={{
          background: accent
            ? "oklch(0.718 0.148 68 / 0.06)"
            : "oklch(0.168 0.052 156)",
          borderColor: accent ? "oklch(0.718 0.148 68 / 0.25)" : undefined,
        }}
      >
        {accent && (
          <span
            className="w-2 h-2 rounded-full inline-block"
            style={{
              background: "oklch(0.718 0.148 68)",
              boxShadow: "0 0 5px oklch(0.718 0.148 68 / 0.8)",
            }}
          />
        )}
        <span
          className="text-xs font-semibold tracking-wider uppercase"
          style={{
            color: accent ? "oklch(0.718 0.148 68)" : "oklch(0.62 0.03 156)",
            letterSpacing: "0.1em",
          }}
        >
          {title}
        </span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
}

// ─── Phase 1: Profile confirmation ───────────────────────────────────────────

function Phase1View({ session }: ControlProps) {
  const card = session.state.selectedCard!;
  return (
    <Section title="Farmer Profile" accent>
      <div className="grid grid-cols-2 gap-x-6 gap-y-2 mb-4">
        {(
          [
            ["Card ID", card.id],
            ["Name", card.farmerName],
            ["Country", `${card.flag} ${card.country}`],
            ["Region", card.region],
            ["AEZ", card.soil.aez],
            ["Farm Area", card.soil.area],
            ["Soil pH", String(card.soil.ph)],
            ["Language", card.language],
          ] as [string, string][]
        ).map(([label, value]) => (
          <div key={label}>
            <div className="text-xs" style={{ color: "oklch(0.52 0.04 156)" }}>
              {label}
            </div>
            <div
              className="text-sm font-medium mt-0.5 break-words"
              style={{
                color: "oklch(0.918 0.018 156)",
                fontFamily:
                  label === "Card ID" ? "var(--font-mono)" : undefined,
              }}
            >
              {value}
            </div>
          </div>
        ))}
      </div>

      <div
        className="p-3 mb-4 rounded-sm"
        style={{
          background: "oklch(0.108 0.038 156)",
          border: "1px solid oklch(0.24 0.055 156)",
        }}
      >
        <div
          className="text-xs mb-2"
          style={{ color: "oklch(0.52 0.04 156)", letterSpacing: "0.05em" }}
        >
          SOIL NUTRIENTS
        </div>
        <div className="flex gap-4">
          {(
            [
              { label: "N", value: card.soil.n, unit: "kg/ha", max: 80 },
              { label: "P", value: card.soil.p, unit: "kg/ha", max: 80 },
              { label: "K", value: card.soil.k, unit: "kg/ha", max: 160 },
            ] as { label: string; value: number; unit: string; max: number }[]
          ).map(({ label, value, unit, max }) => (
            <div key={label} className="flex-1">
              <div className="flex justify-between text-xs mb-1">
                <span
                  style={{
                    color: "oklch(0.718 0.148 68)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {label}
                </span>
                <span
                  style={{
                    color: "oklch(0.62 0.03 156)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {value} {unit}
                </span>
              </div>
              <div
                style={{
                  height: "4px",
                  background: "oklch(0.22 0.055 156)",
                  borderRadius: "1px",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${Math.min(100, (value / max) * 100)}%`,
                    background:
                      value < max * 0.4
                        ? "oklch(0.65 0.19 55)"
                        : "oklch(0.466 0.116 156)",
                    transition: "width 0.8s ease",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <KBtn
          variant="gold"
          onClick={session.confirmProfile}
          dataOcid="confirm-profile-btn"
        >
          ✓ Confirm Profile
        </KBtn>
        <KBtn variant="ghost" onClick={session.reset} dataOcid="reset-btn">
          ✕ Cancel
        </KBtn>
      </div>
    </Section>
  );
}

// ─── Phase 2: Crop selection ──────────────────────────────────────────────────

function Phase2View({ session }: ControlProps) {
  const card = session.state.selectedCard!;
  return (
    <Section title="Select Crop for Advisory" accent>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-4">
        {card.crops.map((crop) => (
          <button
            type="button"
            key={crop}
            onClick={() => session.chooseCrop(crop)}
            data-ocid={`crop-select-${crop.toLowerCase().replace(/\s+/g, "-")}`}
            style={{
              background: "oklch(0.108 0.038 156)",
              border: "1px solid oklch(0.24 0.055 156)",
              borderRadius: "2px",
              padding: "10px 12px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: "var(--font-body)",
              fontSize: "0.8rem",
              color: "oklch(0.918 0.018 156)",
              textAlign: "center",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "oklch(0.718 0.148 68 / 0.5)";
              (e.currentTarget as HTMLButtonElement).style.background =
                "oklch(0.168 0.052 156)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.borderColor =
                "oklch(0.24 0.055 156)";
              (e.currentTarget as HTMLButtonElement).style.background =
                "oklch(0.108 0.038 156)";
            }}
          >
            {crop}
          </button>
        ))}
      </div>
      <KBtn variant="ghost" onClick={session.reset}>
        ✕ Cancel Session
      </KBtn>
    </Section>
  );
}

// ─── Phase 3: Diagnostic Q&A ──────────────────────────────────────────────────

function Phase3View({ session }: ControlProps) {
  const { state } = session;
  const qIndex = state.currentQuestion;
  const q = DIAGNOSTIC_QUESTIONS[qIndex];
  const answered = state.symptoms;
  const progress = (qIndex / DIAGNOSTIC_QUESTIONS.length) * 100;

  if (!q) return null;

  return (
    <Section title="Field Diagnostic" accent>
      <div className="mb-4">
        <div
          className="flex justify-between text-xs mb-1"
          style={{ color: "oklch(0.52 0.04 156)" }}
        >
          <span>
            Question {qIndex + 1} of {DIAGNOSTIC_QUESTIONS.length}
          </span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div
          style={{
            height: "3px",
            background: "oklch(0.22 0.055 156)",
            borderRadius: "1px",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "oklch(0.718 0.148 68)",
              transition: "width 0.4s ease",
              borderRadius: "1px",
            }}
          />
        </div>
      </div>

      {qIndex > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {DIAGNOSTIC_QUESTIONS.slice(0, qIndex).map((dq) => {
            const val = answered[dq.id];
            return (
              <span
                key={dq.id}
                className="font-mono text-xs px-2 py-0.5"
                style={{
                  background: val
                    ? "oklch(0.65 0.19 55 / 0.2)"
                    : "oklch(0.22 0.055 156)",
                  color: val ? "oklch(0.65 0.19 55)" : "oklch(0.52 0.04 156)",
                  border: `1px solid ${val ? "oklch(0.65 0.19 55 / 0.4)" : "oklch(0.28 0.06 156)"}`,
                  borderRadius: "1px",
                }}
              >
                {dq.label}: {val ? "YES" : "NO"}
              </span>
            );
          })}
        </div>
      )}

      <div
        className="p-4 mb-4 rounded-sm"
        style={{
          background: "oklch(0.108 0.038 156)",
          border: "1px solid oklch(0.718 0.148 68 / 0.2)",
        }}
      >
        <div
          className="text-xs font-semibold mb-2 uppercase tracking-wider"
          style={{ color: "oklch(0.718 0.148 68)", letterSpacing: "0.1em" }}
        >
          {q.label}
        </div>
        <p
          className="text-sm"
          style={{ color: "oklch(0.85 0.01 156)", lineHeight: 1.6 }}
        >
          {q.question}
        </p>
      </div>

      <div className="flex gap-3">
        <KBtn
          variant="primary"
          onClick={() => session.answerQuestion(q.id, true)}
          dataOcid={`answer-yes-${q.id}`}
        >
          ✓ Yes — Observed
        </KBtn>
        <KBtn
          variant="ghost"
          onClick={() => session.answerQuestion(q.id, false)}
          dataOcid={`answer-no-${q.id}`}
        >
          ✕ Not Observed
        </KBtn>
      </div>
    </Section>
  );
}

// ─── Phase 4: Generating ──────────────────────────────────────────────────────

function Phase4View({ session }: ControlProps) {
  const { state } = session;
  const calledRef = React.useRef(false);
  const { generateResult } = session;
  const { selectedCard, chosenCrop, symptoms } = state;

  useEffect(() => {
    if (calledRef.current) return;
    calledRef.current = true;
    const timer = setTimeout(() => {
      if (selectedCard && chosenCrop) {
        generateResult(selectedCard, chosenCrop, symptoms);
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [generateResult, selectedCard, chosenCrop, symptoms]);

  return (
    <Section title="Generating Advisory" accent>
      <div className="flex flex-col items-center gap-4 py-6">
        <div className="flex gap-1 items-end">
          {[0, 60, 120, 180, 120, 60, 0, 60, 120].map((d, i) => (
            <span
              key={`wave-gen-${i}-${d}`}
              style={{
                display: "inline-block",
                width: "4px",
                background: "oklch(0.718 0.148 68)",
                borderRadius: "1px",
                animation: `wave 0.6s ease-in-out ${d}ms infinite`,
                height: "4px",
              }}
            />
          ))}
        </div>
        <p className="text-sm" style={{ color: "oklch(0.62 0.03 156)" }}>
          Analysing soil data and symptom responses…
        </p>
        <p
          className="text-xs font-mono"
          style={{ color: "oklch(0.46 0.06 156)" }}
        >
          Crop: {state.chosenCrop} · Card: {state.selectedCard?.id}
        </p>
      </div>
    </Section>
  );
}

// ─── Result view ──────────────────────────────────────────────────────────────

function ResultView({ session }: ControlProps) {
  const { state } = session;
  const slip = state.advisorySlip;
  const card = state.selectedCard;
  if (!slip || !card) return null;

  const speakText = `Advisory for ${slip.farmerName}. Crop: ${slip.crop}. ${slip.recommendations.join(" ")}`;

  return (
    <div className="flex flex-col gap-4">
      {/* Action buttons header */}
      <Section title="Advisory Actions" accent>
        <div className="flex flex-wrap gap-2 mb-3">
          <KBtn
            variant="gold"
            onClick={() =>
              state.isSpeaking
                ? session.stopSpeaking()
                : session.speakAdvisory(speakText)
            }
            dataOcid="speak-advisory-btn"
          >
            {state.isSpeaking ? "⏹ Stop Voice" : "▶ Play Voice Advisory"}
          </KBtn>
          <KBtn
            variant="primary"
            onClick={() => session.printSlip(slip)}
            dataOcid="print-slip-btn"
          >
            ⎙ Print / Save PDF
          </KBtn>
          <KBtn
            variant="ghost"
            onClick={session.reset}
            dataOcid="new-session-btn"
          >
            ↺ New Session
          </KBtn>
        </div>

        <div className="grid grid-cols-2 gap-3 text-xs">
          {(
            [
              ["Card", slip.cardId],
              ["Farmer", slip.farmerName],
              ["Crop", slip.crop],
              ["Next Check", slip.nextCheckDate],
            ] as [string, string][]
          ).map(([label, value]) => (
            <div key={label}>
              <div style={{ color: "oklch(0.52 0.04 156)" }}>{label}</div>
              <div
                className="font-medium"
                style={{
                  color: "oklch(0.918 0.018 156)",
                  fontFamily: label === "Card" ? "var(--font-mono)" : undefined,
                }}
              >
                {value}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Thermal advisory slip */}
      <Section title="Printed Advisory Output">
        <AdvisorySlip slip={slip} card={card} symptoms={state.symptoms} />
      </Section>
    </div>
  );
}

// ─── Main ControlPanel ────────────────────────────────────────────────────────

export function ControlPanel({ session }: ControlProps) {
  const { state } = session;
  const phase = state.sessionPhase;
  const speakText = state.advisorySlip
    ? `Advisory for ${state.advisorySlip.farmerName}. Crop: ${state.advisorySlip.crop}. ${state.advisorySlip.recommendations.join(" ")}`
    : "";

  const handleSelectCard = (cardId: string) => {
    const card = SMART_CARDS.find((c) => c.id === cardId);
    if (card) session.selectCard(card);
  };

  return (
    <div
      className="p-4 flex flex-col gap-4 max-w-2xl mx-auto"
      data-ocid="control-panel"
    >
      {/* Header card */}
      <div
        className="rounded-sm overflow-hidden"
        style={{
          background: "oklch(0.145 0.045 156)",
          border: "1px solid oklch(0.24 0.055 156)",
        }}
      >
        {/* Gold badge */}
        <div
          className="px-4 py-1.5 flex items-center gap-2"
          style={{
            background: "oklch(0.718 0.148 68 / 0.08)",
            borderBottom: "1px solid oklch(0.718 0.148 68 / 0.2)",
          }}
        >
          <span
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{
              background: "oklch(0.718 0.148 68)",
              boxShadow: "0 0 6px oklch(0.718 0.148 68 / 0.7)",
            }}
          />
          <span
            className="text-xs font-semibold tracking-widest uppercase"
            style={{ color: "oklch(0.718 0.148 68)", letterSpacing: "0.12em" }}
          >
            Interactive Demo — Pocket Agronomist System
          </span>
        </div>

        <div className="px-4 pt-3 pb-4">
          <h2
            className="text-lg font-semibold mb-1"
            style={{
              color: "oklch(0.918 0.018 156)",
              letterSpacing: "-0.01em",
            }}
          >
            Virtual Kiosk Punch Machine
          </h2>
          <p
            className="text-sm mb-4"
            style={{ color: "oklch(0.56 0.04 156)", lineHeight: 1.65 }}
          >
            A smart card–based precision farming advisory demonstration by{" "}
            <span style={{ color: "oklch(0.72 0.04 156)" }}>
              Fahim Shakil Rahman
            </span>
            . Insert a virtual smart card, answer field diagnostic questions,
            and receive personalised agronomic recommendations — with voice
            playback and printable advisory slip.
          </p>

          {/* Step indicators */}
          <StepIndicator phase={phase} />
        </div>
      </div>

      {/* Card Selector (idle or card-selected) */}
      {(phase === "idle" || phase === "card-selected") && (
        <div
          className="rounded-sm overflow-hidden animate-slide-up"
          style={{
            border: "1px solid oklch(0.24 0.055 156)",
            background: "oklch(0.145 0.045 156)",
          }}
        >
          <div
            className="flex items-center gap-2 px-4 py-2 border-b"
            style={{
              background: "oklch(0.168 0.052 156)",
              borderColor: "oklch(0.24 0.055 156)",
            }}
          >
            <span
              className="text-xs font-semibold tracking-wider uppercase"
              style={{ color: "oklch(0.62 0.03 156)", letterSpacing: "0.1em" }}
            >
              Select Smart Card
            </span>
          </div>
          <div className="p-4">
            <CardSelector
              selectedCard={state.selectedCard}
              sessionPhase={phase}
              onSelectCard={handleSelectCard}
              onInsertCard={() =>
                state.selectedCard && session.insertCard(state.selectedCard)
              }
            />
          </div>
        </div>
      )}

      {/* Inserting */}
      {phase === "inserting" && (
        <Section title="Authenticating Card…">
          <div className="flex items-center gap-3 py-4">
            <div className="flex gap-1 items-end">
              {[0, 80, 160].map((d) => (
                <span
                  key={`auth-wave-${d}`}
                  style={{
                    display: "inline-block",
                    width: "3px",
                    background: "oklch(0.718 0.148 68)",
                    borderRadius: "1px",
                    animation: `wave 0.6s ease-in-out ${d}ms infinite`,
                    height: "4px",
                  }}
                />
              ))}
            </div>
            <span className="text-sm" style={{ color: "oklch(0.62 0.03 156)" }}>
              Reading smart card — please wait…
            </span>
          </div>
        </Section>
      )}

      {phase === "phase1" && <Phase1View session={session} />}
      {phase === "phase2" && <Phase2View session={session} />}
      {phase === "phase3" && <Phase3View session={session} />}
      {phase === "phase4" && <Phase4View session={session} />}
      {phase === "result" && <ResultView session={session} />}

      {/* Session Log — always visible */}
      <div
        className="rounded-sm overflow-hidden"
        style={{
          border: "1px solid oklch(0.22 0.05 156)",
          background: "oklch(0.13 0.04 156)",
        }}
      >
        <div
          className="px-4 py-3"
          style={{ background: "oklch(0.13 0.04 156)" }}
        >
          <SessionLog entries={state.logEntries} onClear={session.clearLog} />
        </div>
      </div>

      {/* Voice overlay modal */}
      {state.isSpeaking && (
        <VoiceOverlay text={speakText} onStop={session.stopSpeaking} />
      )}
    </div>
  );
}

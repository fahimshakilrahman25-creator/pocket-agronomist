import { DIAGNOSTIC_QUESTIONS } from "../data/questions";
import type { SessionState } from "../types/kiosk";

type KioskScreenProps = {
  state: SessionState;
  onConfirmProfile: (answer: boolean) => void;
  onSelectCrop: (crop: string) => void;
  onAnswerQuestion: (answer: string) => void;
};

function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = Math.round((value / max) * 100);
  return (
    <div
      style={{
        height: "3px",
        background: "oklch(0.18 0.04 156)",
        borderRadius: "1px",
        marginTop: "6px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "100%",
          width: `${pct}%`,
          background: "oklch(0.466 0.116 156)",
          borderRadius: "1px",
          transition: "width 0.4s ease",
        }}
      />
    </div>
  );
}

function YesNoButtons({
  onYes,
  onNo,
  showNotSure,
  onNotSure,
}: {
  onYes: () => void;
  onNo: () => void;
  showNotSure?: boolean;
  onNotSure?: () => void;
}) {
  const btnBase: React.CSSProperties = {
    fontFamily: "var(--font-mono)",
    fontSize: "0.65rem",
    padding: "3px 10px",
    border: "1px solid oklch(0.35 0.07 156)",
    borderRadius: "1px",
    cursor: "pointer",
    transition: "all 0.15s ease",
    letterSpacing: "0.08em",
  };
  return (
    <div className="flex gap-1.5 mt-2">
      <button
        type="button"
        style={{
          ...btnBase,
          background: "oklch(0.296 0.083 156 / 0.5)",
          color: "oklch(0.718 0.148 68)",
          borderColor: "oklch(0.718 0.148 68 / 0.5)",
        }}
        onClick={onYes}
        data-ocid="kiosk-btn-yes"
      >
        YES
      </button>
      <button
        type="button"
        style={{
          ...btnBase,
          background: "oklch(0.14 0.04 156)",
          color: "oklch(0.62 0.03 156)",
        }}
        onClick={onNo}
        data-ocid="kiosk-btn-no"
      >
        NO
      </button>
      {showNotSure && onNotSure && (
        <button
          type="button"
          style={{
            ...btnBase,
            background: "oklch(0.14 0.04 156)",
            color: "oklch(0.52 0.08 156)",
          }}
          onClick={onNotSure}
          data-ocid="kiosk-btn-notsure"
        >
          ?
        </button>
      )}
    </div>
  );
}

export function KioskScreen({
  state,
  onConfirmProfile,
  onSelectCrop,
  onAnswerQuestion,
}: KioskScreenProps) {
  const { sessionPhase: phase, selectedCard } = state;

  return (
    <div
      className="relative mx-3 my-3 screen-scanlines"
      style={{
        background: "oklch(0.055 0.022 156)",
        border: "1px solid oklch(0.22 0.05 156)",
        borderRadius: "1px",
        minHeight: "148px",
        boxShadow: "inset 0 2px 10px rgba(0,0,0,0.7)",
        padding: "10px 12px",
        overflow: "hidden",
      }}
    >
      {/* CRT corner ticks */}
      {(["tl", "tr", "bl", "br"] as const).map((corner) => (
        <div
          key={corner}
          style={{
            position: "absolute",
            width: "6px",
            height: "6px",
            borderColor: "oklch(0.35 0.07 156)",
            borderStyle: "solid",
            borderWidth: 0,
            ...(corner === "tl"
              ? { top: 3, left: 3, borderTopWidth: 1, borderLeftWidth: 1 }
              : corner === "tr"
                ? { top: 3, right: 3, borderTopWidth: 1, borderRightWidth: 1 }
                : corner === "bl"
                  ? {
                      bottom: 3,
                      left: 3,
                      borderBottomWidth: 1,
                      borderLeftWidth: 1,
                    }
                  : {
                      bottom: 3,
                      right: 3,
                      borderBottomWidth: 1,
                      borderRightWidth: 1,
                    }),
          }}
        />
      ))}

      {/* IDLE */}
      {phase === "idle" && (
        <div className="flex flex-col items-center justify-center h-full py-4 gap-2 animate-fade-in">
          <div
            style={{
              fontSize: "1.6rem",
              lineHeight: 1,
              filter: "drop-shadow(0 0 8px oklch(0.466 0.116 156 / 0.5))",
            }}
          >
            🌿
          </div>
          <div
            className="font-mono text-xs text-center font-semibold"
            style={{
              color: "oklch(0.466 0.116 156)",
              letterSpacing: "0.15em",
            }}
          >
            POCKET AGRONOMIST
          </div>
          <div
            className="font-mono text-xs"
            style={{
              color: "oklch(0.718 0.148 68)",
              animation: "blink-cursor 1.2s step-end infinite",
              letterSpacing: "0.06em",
            }}
          >
            INSERT SMART CARD TO BEGIN
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.32 0.065 156)" }}
          >
            v2.1 · KERNEL READY
          </div>
        </div>
      )}

      {/* CARD SELECTED */}
      {phase === "card-selected" && selectedCard && (
        <div className="flex flex-col gap-1.5 animate-fade-in">
          <div
            className="font-mono text-xs font-semibold"
            style={{ color: "oklch(0.718 0.148 68)", letterSpacing: "0.1em" }}
          >
            CARD DETECTED
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.85 0.02 156)" }}
          >
            {selectedCard.flag} {selectedCard.farmerName}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.52 0.08 156)" }}
          >
            {selectedCard.id}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.46 0.07 156)" }}
          >
            {selectedCard.region}
          </div>
          <div
            className="font-mono text-xs mt-1.5"
            style={{
              color: "oklch(0.466 0.116 156)",
              animation: "blink-cursor 1s step-end infinite",
            }}
          >
            ▶ PRESS INSERT TO AUTHENTICATE
          </div>
        </div>
      )}

      {/* INSERTING */}
      {phase === "inserting" && (
        <div className="flex flex-col gap-2 items-center justify-center py-4 animate-fade-in">
          <div
            style={{
              fontSize: "1.4rem",
              filter: "drop-shadow(0 0 6px oklch(0.466 0.116 156 / 0.5))",
            }}
          >
            💳
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.718 0.148 68)", letterSpacing: "0.1em" }}
          >
            READING CARD…
          </div>
          <div className="flex items-end gap-0.5">
            {[0, 80, 160, 240, 160, 80, 0].map((d, i) => (
              <span
                key={`insert-bar-${i}-${d}`}
                style={{
                  display: "inline-block",
                  width: "3px",
                  background: "oklch(0.466 0.116 156)",
                  borderRadius: "1px",
                  animation: `wave 0.6s ease-in-out ${d}ms infinite`,
                  height: "4px",
                }}
              />
            ))}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.46 0.07 156)" }}
          >
            ISO 7816-4 · AUTHENTICATING…
          </div>
        </div>
      )}

      {/* PHASE 1 — Confirm Profile */}
      {phase === "phase1" && selectedCard && (
        <div className="flex flex-col gap-1 animate-slide-up">
          <div
            className="font-mono text-xs font-semibold"
            style={{ color: "oklch(0.718 0.148 68)", letterSpacing: "0.1em" }}
          >
            CONFIRM PROFILE
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.85 0.02 156)" }}
          >
            {selectedCard.farmerName}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.52 0.08 156)" }}
          >
            {selectedCard.id} · {selectedCard.flag} {selectedCard.country}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.46 0.07 156)" }}
          >
            pH {selectedCard.soil.ph} · N:{selectedCard.soil.n} P:
            {selectedCard.soil.p} K:{selectedCard.soil.k}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.40 0.065 156)" }}
          >
            {selectedCard.soil.area} · {selectedCard.soil.aez}
          </div>
          <div
            className="font-mono text-xs mt-1"
            style={{ color: "oklch(0.62 0.03 156)" }}
          >
            Is this your profile?
          </div>
          <YesNoButtons
            onYes={() => onConfirmProfile(true)}
            onNo={() => onConfirmProfile(false)}
          />
          <ProgressBar value={1} max={5} />
        </div>
      )}

      {/* PHASE 2 — Crop Selection */}
      {phase === "phase2" && selectedCard && (
        <div className="flex flex-col gap-1 animate-slide-up">
          <div
            className="font-mono text-xs font-semibold"
            style={{ color: "oklch(0.718 0.148 68)", letterSpacing: "0.1em" }}
          >
            SELECT CROP
          </div>
          <div
            className="font-mono text-xs mb-0.5"
            style={{ color: "oklch(0.52 0.08 156)" }}
          >
            Choose target crop for advisory:
          </div>
          <div className="flex flex-col gap-0.5">
            {selectedCard.crops.map((crop) => (
              <button
                key={crop}
                type="button"
                onClick={() => onSelectCrop(crop)}
                data-ocid={`crop-btn-${crop.toLowerCase().replace(/\s+/g, "-")}`}
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.62rem",
                  textAlign: "left",
                  padding: "2px 6px",
                  background: "oklch(0.168 0.052 156 / 0.5)",
                  border: "1px solid oklch(0.28 0.06 156)",
                  borderRadius: "1px",
                  color: "oklch(0.75 0.02 156)",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                  letterSpacing: "0.05em",
                }}
              >
                ▸ {crop.toUpperCase()}
              </button>
            ))}
          </div>
          <ProgressBar value={2} max={5} />
        </div>
      )}

      {/* PHASE 3 — Diagnostic */}
      {phase === "phase3" && selectedCard && (
        <div className="flex flex-col gap-1 animate-slide-up">
          <div
            className="font-mono text-xs font-semibold"
            style={{ color: "oklch(0.62 0.19 145)", letterSpacing: "0.1em" }}
          >
            DIAGNOSTIC Q{state.currentQuestion + 1}/
            {DIAGNOSTIC_QUESTIONS.length}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.718 0.148 68)" }}
          >
            {DIAGNOSTIC_QUESTIONS[state.currentQuestion]?.label.toUpperCase()}
          </div>
          <div
            className="font-mono text-xs leading-snug"
            style={{
              color: "oklch(0.7 0.015 156)",
              fontSize: "0.6rem",
              lineHeight: 1.45,
            }}
          >
            {DIAGNOSTIC_QUESTIONS[state.currentQuestion]?.question}
          </div>
          <YesNoButtons
            onYes={() =>
              onAnswerQuestion(
                DIAGNOSTIC_QUESTIONS[state.currentQuestion]?.id ?? "",
              )
            }
            onNo={() => onAnswerQuestion("no")}
            showNotSure
            onNotSure={() => onAnswerQuestion("unsure")}
          />
          <ProgressBar
            value={state.currentQuestion + 3}
            max={5 + DIAGNOSTIC_QUESTIONS.length}
          />
        </div>
      )}

      {/* PHASE 4 — Generating */}
      {phase === "phase4" && (
        <div className="flex flex-col items-center justify-center gap-2 py-4 animate-fade-in">
          <div style={{ fontSize: "1.5rem" }}>🧠</div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.718 0.148 68)", letterSpacing: "0.1em" }}
          >
            AI ENGINE PROCESSING…
          </div>
          <div className="flex items-end gap-0.5">
            {[0, 100, 200, 300, 200, 100, 0].map((d, i) => (
              <span
                key={`gen-bar-${i}-${d}`}
                style={{
                  display: "inline-block",
                  width: "3px",
                  background: "oklch(0.62 0.19 145)",
                  borderRadius: "1px",
                  animation: `wave 0.8s ease-in-out ${d}ms infinite`,
                  height: "4px",
                }}
              />
            ))}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.46 0.07 156)" }}
          >
            GENERATING ADVISORY SLIP…
          </div>
        </div>
      )}

      {/* RESULT */}
      {phase === "result" && state.advisorySlip && (
        <div className="flex flex-col gap-1 animate-slide-up">
          <div className="flex items-center gap-1.5">
            <span style={{ fontSize: "1rem" }}>✅</span>
            <span
              className="font-mono text-xs font-semibold"
              style={{ color: "oklch(0.62 0.19 145)", letterSpacing: "0.1em" }}
            >
              ADVISORY READY
            </span>
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.85 0.02 156)" }}
          >
            {state.advisorySlip.farmerName}
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.52 0.08 156)" }}
          >
            CROP: {state.advisorySlip.crop.toUpperCase()}
          </div>
          <div
            className="font-mono text-xs"
            style={{
              color: "oklch(0.62 0.19 145)",
              animation: "pulse-dot 2s ease infinite",
            }}
          >
            {state.advisorySlip.recommendations.length} RECOMMENDATIONS
          </div>
          <div
            className="font-mono text-xs"
            style={{ color: "oklch(0.46 0.07 156)" }}
          >
            NEXT CHECK: {state.advisorySlip.nextCheckDate}
          </div>
          <ProgressBar value={5} max={5} />
        </div>
      )}
    </div>
  );
}

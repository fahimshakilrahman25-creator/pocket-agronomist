import type { SessionPhase, SmartCard } from "../types/kiosk";

type KioskCardReaderProps = {
  phase: SessionPhase;
  selectedCard: SmartCard | null;
  onInsertCard: () => void;
};

export function KioskCardReader({
  phase,
  selectedCard,
  onInsertCard,
}: KioskCardReaderProps) {
  const showInsertButton = phase === "card-selected" && selectedCard;
  const isInserting = phase === "inserting";
  const isAuthenticated =
    phase !== "idle" && phase !== "card-selected" && phase !== "inserting";

  return (
    <div
      className="mx-3 mb-3"
      style={{
        background: "oklch(0.10 0.033 156)",
        border: "1px solid oklch(0.22 0.05 156)",
        borderRadius: "1px",
        padding: "8px 10px",
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between mb-2">
        <span
          className="font-mono text-xs"
          style={{ color: "oklch(0.40 0.065 156)", letterSpacing: "0.1em" }}
        >
          CARD READER · ISO 7816-4
        </span>
        <span
          className="font-mono text-xs"
          style={{
            color: isAuthenticated
              ? "oklch(0.62 0.19 145)"
              : isInserting
                ? "oklch(0.718 0.148 68)"
                : "oklch(0.32 0.055 156)",
          }}
        >
          {isAuthenticated ? "AUTH OK" : isInserting ? "READING…" : "STANDBY"}
        </span>
      </div>

      {/* Card slot */}
      <div className="flex items-center gap-2">
        {/* Slot housing */}
        <div
          style={{
            flex: 1,
            height: "28px",
            background: "oklch(0.08 0.025 156)",
            border: "1px solid oklch(0.20 0.045 156)",
            borderRadius: "1px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "inset 0 1px 4px rgba(0,0,0,0.7)",
          }}
        >
          {/* Slot interior lines (metallic sheen) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "repeating-linear-gradient(0deg, transparent, transparent 3px, oklch(0.12 0.03 156 / 0.3) 3px, oklch(0.12 0.03 156 / 0.3) 4px)",
            }}
          />

          {/* Card preview — visible when card is selected or being inserted */}
          {selectedCard &&
            (phase === "card-selected" || isInserting || isAuthenticated) && (
              <div
                style={{
                  position: "absolute",
                  top: "3px",
                  bottom: "3px",
                  left: isInserting ? "6px" : "8px",
                  right: "8px",
                  background:
                    "linear-gradient(135deg, oklch(0.22 0.06 156), oklch(0.16 0.04 156))",
                  border: "1px solid oklch(0.35 0.08 156 / 0.6)",
                  borderRadius: "1px",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "0 6px",
                  animation: isInserting
                    ? "card-insert 0.7s cubic-bezier(0.22,1,0.36,1) forwards"
                    : undefined,
                }}
              >
                <span style={{ fontSize: "0.75rem", lineHeight: 1 }}>
                  {selectedCard.flag}
                </span>
                <div style={{ minWidth: 0 }}>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.52rem",
                      color: "oklch(0.75 0.02 156)",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {selectedCard.farmerName}
                  </div>
                  <div
                    className="font-mono"
                    style={{
                      fontSize: "0.48rem",
                      color: "oklch(0.46 0.07 156)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {selectedCard.id}
                  </div>
                </div>
                {isAuthenticated && (
                  <span
                    style={{
                      marginLeft: "auto",
                      fontSize: "0.6rem",
                      color: "oklch(0.62 0.19 145)",
                    }}
                  >
                    ✓
                  </span>
                )}
              </div>
            )}

          {/* Empty slot indicator */}
          {phase === "idle" && (
            <div
              style={{
                position: "absolute",
                inset: "50%",
                transform: "translate(-50%,-50%)",
                width: "60%",
                height: "1px",
                background: "oklch(0.22 0.04 156)",
              }}
            />
          )}
        </div>

        {/* Insert button (only in card-selected phase) */}
        {showInsertButton && (
          <button
            type="button"
            onClick={onInsertCard}
            data-ocid="kiosk-insert-btn"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.6rem",
              padding: "4px 8px",
              background: "oklch(0.296 0.083 156)",
              border: "1px solid oklch(0.466 0.116 156 / 0.7)",
              borderRadius: "1px",
              color: "oklch(0.85 0.02 156)",
              cursor: "pointer",
              letterSpacing: "0.08em",
              transition: "all 0.15s ease",
              whiteSpace: "nowrap",
            }}
          >
            INSERT
          </button>
        )}
      </div>

      {/* Contact pads label */}
      <div
        className="flex justify-between mt-1.5"
        style={{ paddingLeft: "2px" }}
      >
        {["C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"].map((c) => (
          <span
            key={c}
            className="font-mono"
            style={{
              fontSize: "0.42rem",
              color: isAuthenticated
                ? "oklch(0.52 0.09 156)"
                : "oklch(0.28 0.05 156)",
            }}
          >
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

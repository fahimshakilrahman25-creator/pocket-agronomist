import { BD_CARD, INTL_CARD } from "../data/cards";
import type { SessionPhase, SmartCard } from "../types/kiosk";

const CARDS = [BD_CARD, INTL_CARD];

const CARD_GRADIENTS: Record<string, string> = {
  BD: "linear-gradient(135deg, oklch(0.168 0.052 156) 0%, oklch(0.22 0.065 156) 100%)",
  PL: "linear-gradient(135deg, oklch(0.155 0.042 200) 0%, oklch(0.20 0.058 195) 100%)",
};

interface Props {
  selectedCard: SmartCard | null;
  sessionPhase: SessionPhase;
  onSelectCard: (cardId: string) => void;
  onInsertCard: () => void;
}

export function CardSelector({
  selectedCard,
  sessionPhase,
  onSelectCard,
  onInsertCard,
}: Props) {
  const isLocked =
    sessionPhase === "inserting" ||
    (sessionPhase !== "idle" && sessionPhase !== "card-selected");

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
        {CARDS.map((card) => {
          const isSelected = selectedCard?.id === card.id;
          return (
            <button
              type="button"
              key={card.id}
              disabled={isLocked}
              onClick={() => onSelectCard(card.id)}
              data-ocid={`card-select-${card.countryCode.toLowerCase()}`}
              style={{
                background: isSelected
                  ? (CARD_GRADIENTS[card.countryCode] ?? CARD_GRADIENTS.BD)
                  : "oklch(0.108 0.038 156)",
                border: isSelected
                  ? "2px solid oklch(0.718 0.148 68)"
                  : "1px solid oklch(0.24 0.055 156)",
                borderRadius: "4px",
                padding: "14px 16px",
                textAlign: "left",
                cursor: isLocked ? "not-allowed" : "pointer",
                opacity: isLocked && !isSelected ? 0.5 : 1,
                transition: "all 0.25s ease",
                boxShadow: isSelected
                  ? "0 0 16px oklch(0.718 0.148 68 / 0.3), inset 0 1px 0 oklch(0.718 0.148 68 / 0.15)"
                  : "none",
              }}
            >
              <div className="flex items-start gap-3">
                <span
                  style={{ fontSize: "2rem", lineHeight: 1, flexShrink: 0 }}
                >
                  {card.flag}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span
                      className="text-xs font-mono px-1.5 py-0.5"
                      style={{
                        background: isSelected
                          ? "oklch(0.718 0.148 68 / 0.2)"
                          : "oklch(0.22 0.055 156)",
                        color: isSelected
                          ? "oklch(0.718 0.148 68)"
                          : "oklch(0.52 0.04 156)",
                        border: `1px solid ${isSelected ? "oklch(0.718 0.148 68 / 0.4)" : "oklch(0.28 0.06 156)"}`,
                        borderRadius: "2px",
                      }}
                    >
                      {card.countryCode}
                    </span>
                    <span
                      className="text-xs truncate"
                      style={{ color: "oklch(0.56 0.04 156)" }}
                    >
                      {card.country} · {card.language}
                    </span>
                  </div>
                  <div
                    className="text-sm font-semibold truncate mb-0.5"
                    style={{
                      color: isSelected
                        ? "oklch(0.718 0.148 68)"
                        : "oklch(0.918 0.018 156)",
                      transition: "color 0.2s ease",
                    }}
                  >
                    {card.farmerName}
                  </div>
                  <div
                    className="font-mono text-xs truncate"
                    style={{
                      color: "oklch(0.46 0.06 156)",
                      letterSpacing: "0.03em",
                    }}
                  >
                    {card.id}
                  </div>
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    {[
                      `pH ${card.soil.ph}`,
                      `N ${card.soil.n}`,
                      `P ${card.soil.p}`,
                      `K ${card.soil.k}`,
                    ].map((badge) => (
                      <span
                        key={badge}
                        className="font-mono text-xs px-1.5 py-0.5"
                        style={{
                          background: "oklch(0.18 0.048 156)",
                          color: "oklch(0.56 0.04 156)",
                          border: "1px solid oklch(0.26 0.058 156)",
                          borderRadius: "2px",
                        }}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {isSelected && (
                <div
                  className="mt-3 text-xs font-semibold text-center py-1"
                  style={{
                    background: "oklch(0.718 0.148 68 / 0.15)",
                    color: "oklch(0.718 0.148 68)",
                    border: "1px solid oklch(0.718 0.148 68 / 0.3)",
                    borderRadius: "2px",
                    letterSpacing: "0.08em",
                  }}
                >
                  ✓ SELECTED
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedCard &&
        (sessionPhase === "idle" || sessionPhase === "card-selected") && (
          <button
            type="button"
            onClick={onInsertCard}
            data-ocid="insert-card-btn"
            className="w-full text-sm font-semibold tracking-widest uppercase py-3 transition-smooth"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.718 0.148 68) 0%, oklch(0.78 0.16 72) 100%)",
              color: "oklch(0.08 0.02 68)",
              border: "none",
              borderRadius: "3px",
              cursor: "pointer",
              letterSpacing: "0.12em",
              boxShadow: "0 4px 16px oklch(0.718 0.148 68 / 0.35)",
            }}
          >
            ▶ &nbsp; INSERT CARD INTO READER
          </button>
        )}
    </div>
  );
}

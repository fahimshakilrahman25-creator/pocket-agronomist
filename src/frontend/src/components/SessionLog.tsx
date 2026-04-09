import type { LogEntry } from "../types/kiosk";

const TYPE_CONFIG = {
  info: {
    icon: "ℹ",
    color: "oklch(0.55 0.18 230)",
    bg: "oklch(0.55 0.18 230 / 0.12)",
    border: "oklch(0.55 0.18 230 / 0.3)",
  },
  q: {
    icon: "?",
    color: "oklch(0.718 0.148 68)",
    bg: "oklch(0.718 0.148 68 / 0.12)",
    border: "oklch(0.718 0.148 68 / 0.3)",
  },
  ans: {
    icon: "✓",
    color: "oklch(0.62 0.19 145)",
    bg: "oklch(0.62 0.19 145 / 0.12)",
    border: "oklch(0.62 0.19 145 / 0.3)",
  },
  result: {
    icon: "★",
    color: "oklch(0.65 0.14 300)",
    bg: "oklch(0.65 0.14 300 / 0.12)",
    border: "oklch(0.65 0.14 300 / 0.3)",
  },
  warn: {
    icon: "⚠",
    color: "oklch(0.72 0.16 55)",
    bg: "oklch(0.72 0.16 55 / 0.12)",
    border: "oklch(0.72 0.16 55 / 0.3)",
  },
};

interface Props {
  entries: LogEntry[];
  onClear: () => void;
}

export function SessionLog({ entries, onClear }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <span
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: "oklch(0.62 0.03 156)", letterSpacing: "0.1em" }}
        >
          Session Log
        </span>
        <button
          type="button"
          onClick={onClear}
          data-ocid="clear-log-btn"
          className="text-xs transition-smooth"
          style={{
            background: "oklch(0.20 0.04 156)",
            color: "oklch(0.52 0.04 156)",
            border: "1px solid oklch(0.28 0.058 156)",
            borderRadius: "2px",
            padding: "3px 8px",
            cursor: "pointer",
            letterSpacing: "0.06em",
          }}
        >
          CLEAR LOG
        </button>
      </div>

      <div
        className="log-scroll"
        data-ocid="session-log"
        style={{
          maxHeight: "220px",
          overflowY: "auto",
          background: "oklch(0.10 0.032 156)",
          border: "1px solid oklch(0.22 0.05 156)",
          borderRadius: "2px",
          padding: "8px",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
        }}
      >
        {entries.length === 0 && (
          <div
            className="text-xs font-mono text-center py-4"
            style={{ color: "oklch(0.36 0.04 156)" }}
          >
            — no log entries —
          </div>
        )}
        {entries.map((entry) => {
          const cfg = TYPE_CONFIG[entry.type] ?? TYPE_CONFIG.info;
          return (
            <div
              key={entry.id}
              className="flex items-start gap-2 animate-fade-in"
              style={{
                background: cfg.bg,
                border: `1px solid ${cfg.border}`,
                borderRadius: "2px",
                padding: "5px 8px",
              }}
            >
              <span
                className="font-mono text-xs font-bold flex-shrink-0 w-4 text-center"
                style={{ color: cfg.color, lineHeight: "1.5" }}
              >
                {cfg.icon}
              </span>
              <span
                className="font-mono text-xs flex-shrink-0"
                style={{ color: "oklch(0.42 0.04 156)", lineHeight: "1.5" }}
              >
                {entry.timestamp}
              </span>
              <span
                className="text-xs flex-1 min-w-0 break-words"
                style={{ color: "oklch(0.78 0.02 156)", lineHeight: "1.5" }}
              >
                {entry.message}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

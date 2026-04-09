import type { SessionPhase } from "../types/kiosk";

type ComponentStatus = "green" | "amber" | "dim" | "red";

interface ComponentItem {
  key: string;
  label: string;
  sublabel: string;
  getStatus: (phase: SessionPhase) => ComponentStatus;
}

const COMPONENTS: ComponentItem[] = [
  {
    key: "solar",
    label: "Solar Panel",
    sublabel: "40W · 94%",
    getStatus: () => "green",
  },
  {
    key: "battery",
    label: "Battery",
    sublabel: "LiFePO4 · 87%",
    getStatus: () => "green",
  },
  {
    key: "ai",
    label: "AI Engine",
    sublabel: "RF Ready",
    getStatus: (phase) =>
      phase === "phase3" || phase === "phase4" ? "amber" : "green",
  },
  {
    key: "sync",
    label: "Cloud Sync",
    sublabel: "Offline",
    getStatus: () => "dim",
  },
  {
    key: "printer",
    label: "Printer",
    sublabel: "58mm Ready",
    getStatus: (phase) => (phase === "result" ? "amber" : "green"),
  },
  {
    key: "network",
    label: "Network",
    sublabel: "GPRS 3G",
    getStatus: (phase) =>
      phase === "idle" || phase === "card-selected" ? "dim" : "green",
  },
];

const STATUS_DOT_COLOR: Record<ComponentStatus, string> = {
  green: "oklch(0.62 0.19 145)",
  amber: "oklch(0.718 0.148 68)",
  red: "oklch(0.55 0.22 25)",
  dim: "oklch(0.22 0.04 156)",
};

const STATUS_TEXT_COLOR: Record<ComponentStatus, string> = {
  green: "oklch(0.55 0.17 145)",
  amber: "oklch(0.65 0.13 68)",
  red: "oklch(0.55 0.22 25)",
  dim: "oklch(0.32 0.055 156)",
};

const STATUS_LABEL: Record<ComponentStatus, string> = {
  green: "OK",
  amber: "ON",
  red: "ERR",
  dim: "—",
};

type KioskComponentsProps = {
  phase: SessionPhase;
};

export function KioskComponents({ phase }: KioskComponentsProps) {
  const isActive = phase !== "idle" && phase !== "card-selected";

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
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <span
          className="font-mono text-xs"
          style={{ color: "oklch(0.40 0.065 156)", letterSpacing: "0.1em" }}
        >
          SYSTEM STATUS
        </span>
        <div className="flex items-center gap-1">
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{
              background: isActive
                ? "oklch(0.62 0.19 145)"
                : "oklch(0.32 0.055 156)",
              boxShadow: isActive
                ? "0 0 5px oklch(0.62 0.19 145 / 0.7)"
                : "none",
              animation: isActive ? "pulse-dot 2s ease infinite" : "none",
            }}
          />
          <span
            className="font-mono text-xs"
            style={{
              color: isActive
                ? "oklch(0.55 0.17 145)"
                : "oklch(0.32 0.055 156)",
            }}
          >
            {isActive ? "ACTIVE" : "STANDBY"}
          </span>
        </div>
      </div>

      {/* 2-column grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "4px 12px",
        }}
      >
        {COMPONENTS.map(({ key, label, sublabel, getStatus }) => {
          const status = getStatus(phase);
          return (
            <div
              key={key}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                padding: "3px 4px",
                background: "oklch(0.08 0.025 156 / 0.5)",
                border: "1px solid oklch(0.16 0.04 156)",
                borderRadius: "1px",
              }}
            >
              {/* Status dot */}
              <span
                style={{
                  display: "inline-block",
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  flexShrink: 0,
                  background: STATUS_DOT_COLOR[status],
                  boxShadow:
                    status !== "dim"
                      ? `0 0 4px ${STATUS_DOT_COLOR[status].replace(")", " / 0.7)")}`
                      : "none",
                }}
              />
              {/* Labels */}
              <div style={{ minWidth: 0, flex: 1 }}>
                <div
                  className="font-mono"
                  style={{
                    fontSize: "0.56rem",
                    color: STATUS_TEXT_COLOR[status],
                    letterSpacing: "0.05em",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {label.toUpperCase()}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: "0.48rem",
                    color: "oklch(0.32 0.055 156)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {sublabel}
                </div>
              </div>
              {/* Status badge */}
              <span
                className="font-mono"
                style={{
                  fontSize: "0.5rem",
                  color: STATUS_TEXT_COLOR[status],
                  flexShrink: 0,
                  letterSpacing: "0.04em",
                }}
              >
                {STATUS_LABEL[status]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

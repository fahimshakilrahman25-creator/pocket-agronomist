interface Props {
  text: string;
  onStop: () => void;
}

const BAR_DELAYS = [0, 120, 240, 120, 360, 60, 240, 300, 60, 180];
const BAR_HEIGHTS = [8, 16, 24, 20, 32, 12, 28, 16, 24, 8];

export function VoiceOverlay({ text, onStop }: Props) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      data-ocid="voice-overlay"
      style={{ background: "oklch(0.06 0.03 156 / 0.90)" }}
    >
      <div
        className="relative flex flex-col items-center gap-5 p-8 mx-4"
        style={{
          background: "oklch(0.145 0.045 156)",
          border: "1px solid oklch(0.718 0.148 68 / 0.4)",
          borderRadius: "4px",
          maxWidth: "420px",
          width: "100%",
          boxShadow:
            "0 24px 80px oklch(0.06 0.03 156 / 0.8), 0 0 40px oklch(0.718 0.148 68 / 0.12)",
        }}
      >
        {/* Title */}
        <div
          className="text-xs font-semibold tracking-widest uppercase"
          style={{ color: "oklch(0.718 0.148 68)", letterSpacing: "0.15em" }}
        >
          ◉ Voice Advisory Playing
        </div>

        {/* Animated wave bars */}
        <div className="flex items-end gap-1" style={{ height: "40px" }}>
          {BAR_DELAYS.map((delay, i) => (
            <div
              key={`voice-bar-${i}-${delay}`}
              style={{
                width: "5px",
                background: "oklch(0.718 0.148 68)",
                borderRadius: "2px 2px 0 0",
                animation: `wave ${0.5 + (i % 3) * 0.15}s ease-in-out ${delay}ms infinite`,
                height: `${BAR_HEIGHTS[i]}px`,
                opacity: 0.7 + (i % 3) * 0.1,
              }}
            />
          ))}
        </div>

        {/* Advisory text snippet */}
        <div
          className="text-sm text-center leading-relaxed px-2"
          style={{
            color: "oklch(0.75 0.02 156)",
            fontStyle: "italic",
            maxHeight: "80px",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          "{text.length > 180 ? `${text.slice(0, 180)}…` : text}"
        </div>

        {/* Stop button */}
        <button
          type="button"
          onClick={onStop}
          data-ocid="stop-voice-btn"
          className="transition-smooth"
          style={{
            background: "oklch(0.22 0.055 156)",
            color: "oklch(0.918 0.018 156)",
            border: "1px solid oklch(0.35 0.075 156)",
            borderRadius: "3px",
            padding: "8px 24px",
            fontSize: "0.8rem",
            fontFamily: "var(--font-body)",
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: "0.05em",
          }}
        >
          ⏹ Stop &amp; Close
        </button>
      </div>
    </div>
  );
}

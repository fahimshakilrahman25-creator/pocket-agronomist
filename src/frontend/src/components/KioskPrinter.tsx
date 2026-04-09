import type { AdvisorySlip, SessionPhase } from "../types/kiosk";

type KioskPrinterProps = {
  phase: SessionPhase;
  advisorySlip: AdvisorySlip | null;
  isSpeaking: boolean;
};

function WaveBar({ delay }: { delay: number }) {
  return (
    <span
      style={{
        display: "inline-block",
        width: "3px",
        background: "oklch(0.466 0.116 156)",
        borderRadius: "1px",
        margin: "0 1px",
        verticalAlign: "bottom",
        animation: `wave 0.6s ease-in-out ${delay}ms infinite`,
        height: "4px",
      }}
    />
  );
}

export function KioskPrinter({
  phase,
  advisorySlip,
  isSpeaking,
}: KioskPrinterProps) {
  const isPrinting = phase === "result";

  return (
    <div className="mx-3 mb-3">
      {/* Thermal Printer Housing */}
      <div
        style={{
          background: "oklch(0.12 0.038 156)",
          border: "1px solid oklch(0.24 0.055 156)",
          borderRadius: "1px",
        }}
      >
        {/* Printer header */}
        <div
          className="flex items-center justify-between px-2.5 py-1.5 border-b border-border"
          style={{ borderColor: "oklch(0.20 0.045 156)" }}
        >
          <span
            className="font-mono text-xs"
            style={{ color: "oklch(0.40 0.065 156)", letterSpacing: "0.1em" }}
          >
            58mm · THERMAL PRINTER
          </span>
          <span
            className="inline-block w-1.5 h-1.5 rounded-full"
            style={{
              background: isPrinting
                ? "oklch(0.718 0.148 68)"
                : "oklch(0.22 0.04 156)",
              boxShadow: isPrinting
                ? "0 0 5px oklch(0.718 0.148 68 / 0.8)"
                : "none",
              animation: isPrinting ? "pulse-dot 1.5s ease infinite" : "none",
            }}
          />
        </div>

        {/* Paper slot / output area */}
        <div
          style={{
            position: "relative",
            height: isPrinting ? "52px" : "12px",
            overflow: "hidden",
            background: "oklch(0.08 0.02 156)",
            borderBottom: isPrinting
              ? "1px solid oklch(0.22 0.05 156)"
              : "none",
            transition: "height 0.4s ease",
          }}
        >
          {/* Feed slot line */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "12px",
              right: "12px",
              height: "2px",
              background: "oklch(0.18 0.04 156)",
              borderRadius: "0 0 1px 1px",
            }}
          />

          {/* Paper strip — only in result phase */}
          {isPrinting && advisorySlip && (
            <div
              style={{
                position: "absolute",
                top: "2px",
                left: "12px",
                right: "12px",
                borderRadius: "0 0 1px 1px",
                overflow: "hidden",
                animation: "paper-feed 0.4s ease-in-out infinite alternate",
              }}
            >
              {/* Paper */}
              <div
                style={{
                  background: "oklch(0.95 0.002 90)",
                  padding: "4px 6px",
                  borderRadius: "0 0 1px 1px",
                }}
              >
                {/* 3-line text preview */}
                <div
                  className="font-mono"
                  style={{
                    fontSize: "0.45rem",
                    color: "oklch(0.12 0.02 156)",
                    letterSpacing: "0.04em",
                    lineHeight: 1.5,
                    borderBottom: "1px dashed oklch(0.7 0.01 90)",
                    paddingBottom: "2px",
                    marginBottom: "2px",
                  }}
                >
                  ADVISORY · {advisorySlip.cardId}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: "0.45rem",
                    color: "oklch(0.25 0.04 156)",
                    lineHeight: 1.4,
                  }}
                >
                  {advisorySlip.farmerName} · {advisorySlip.crop}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: "0.42rem",
                    color: "oklch(0.35 0.04 156)",
                    lineHeight: 1.4,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {advisorySlip.recommendations[0]?.substring(0, 42)}…
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom of printer with screw details */}
        <div className="flex items-center justify-between px-2.5 py-1">
          <div className="flex items-center gap-1">
            {/* Decorative screw */}
            <div
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                border: "1px solid oklch(0.28 0.06 156)",
                background: "oklch(0.15 0.04 156)",
              }}
            />
            <span
              className="font-mono"
              style={{ fontSize: "0.48rem", color: "oklch(0.30 0.055 156)" }}
            >
              {isPrinting ? "FEEDING…" : "READY"}
            </span>
          </div>
          <div
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              border: "1px solid oklch(0.28 0.06 156)",
              background: "oklch(0.15 0.04 156)",
            }}
          />
        </div>
      </div>

      {/* Speaker section */}
      <div
        className="mt-2 flex items-center gap-2"
        style={{
          background: "oklch(0.12 0.038 156)",
          border: "1px solid oklch(0.20 0.045 156)",
          borderRadius: "1px",
          padding: "6px 10px",
        }}
      >
        <span
          className="font-mono text-xs"
          style={{ color: "oklch(0.36 0.06 156)", letterSpacing: "0.1em" }}
        >
          SPEAKER
        </span>
        {/* Grille dots */}
        <div className="flex items-end gap-0.5 flex-1">
          {isSpeaking ? (
            [0, 80, 160, 240, 320, 240, 160, 80, 0].map((d, i) => (
              <WaveBar key={`spk-${i}-${d}`} delay={d} />
            ))
          ) : (
            <div className="flex gap-0.5">
              {["d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8"].map(
                (k) => (
                  <span
                    key={k}
                    style={{
                      display: "inline-block",
                      width: "2px",
                      height: "2px",
                      borderRadius: "50%",
                      background: "oklch(0.24 0.05 156)",
                    }}
                  />
                ),
              )}
            </div>
          )}
        </div>
        <span
          className="font-mono"
          style={{
            fontSize: "0.5rem",
            color: isSpeaking
              ? "oklch(0.718 0.148 68)"
              : "oklch(0.28 0.05 156)",
          }}
        >
          {isSpeaking ? "ON" : "—"}
        </span>
      </div>
    </div>
  );
}

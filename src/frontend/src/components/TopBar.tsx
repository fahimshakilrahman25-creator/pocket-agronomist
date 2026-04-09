export function TopBar() {
  return (
    <header
      className="w-full flex items-center gap-4 px-4 py-2 border-b border-border"
      style={{ background: "oklch(0.108 0.038 156)" }}
      data-ocid="topbar"
    >
      {/* Logo box */}
      <div
        className="flex items-center justify-center w-10 h-10 shrink-0 font-mono font-bold text-sm"
        style={{
          background: "oklch(0.718 0.148 68)",
          color: "oklch(0.08 0.02 68)",
          borderRadius: "2px",
          letterSpacing: "0.04em",
        }}
      >
        PA
      </div>

      {/* Title block */}
      <div className="flex-1 min-w-0">
        <h1
          className="text-sm font-semibold tracking-wide leading-tight truncate"
          style={{
            color: "oklch(0.918 0.018 156)",
            fontFamily: "var(--font-display)",
          }}
        >
          Pocket Agronomist
        </h1>
        <p
          className="text-xs leading-tight truncate"
          style={{ color: "oklch(0.62 0.03 156)" }}
        >
          Virtual Kiosk Demo · pocketagronomist.io
        </p>
      </div>

      {/* Award badge */}
      <div
        className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 shrink-0"
        style={{
          border: "1px solid oklch(0.718 0.148 68 / 0.5)",
          borderRadius: "2px",
          background: "oklch(0.718 0.148 68 / 0.08)",
        }}
      >
        <span
          style={{
            color: "oklch(0.718 0.148 68)",
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.05em",
          }}
        >
          ★ MDPI IECAG 2025 · Award Winner
        </span>
      </div>

      {/* Author credit */}
      <div
        className="hidden md:block text-right shrink-0"
        style={{ color: "oklch(0.52 0.04 156)", fontSize: "0.65rem" }}
      >
        <div>by Fahim Shakil Rahman</div>
        <div style={{ color: "oklch(0.718 0.148 68 / 0.7)" }}>
          No institutional funding
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined"
      ? window.location.hostname
      : "pocketagronomist",
  );

  return (
    <footer
      className="w-full flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-t border-border text-xs"
      style={{
        background: "oklch(0.108 0.038 156)",
        color: "oklch(0.52 0.04 156)",
        fontFamily: "var(--font-body)",
      }}
      data-ocid="footer"
    >
      <span>
        <span style={{ color: "oklch(0.718 0.148 68)" }}>
          Pocket Agronomist
        </span>{" "}
        · {year} Fahim Shakil Rahman
      </span>
      <span>
        © {year}. Built with love using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "oklch(0.718 0.148 68)", textDecoration: "none" }}
          className="hover:underline"
        >
          caffeine.ai
        </a>
      </span>
    </footer>
  );
}

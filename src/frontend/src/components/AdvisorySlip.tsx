import type {
  AdvisorySlip as AdvisorySlipType,
  SmartCard,
  SymptomAnswers,
} from "../types/kiosk";

interface Props {
  slip: AdvisorySlipType;
  card: SmartCard;
  symptoms: SymptomAnswers;
}

function DashLine({
  char = "─",
  count = 32,
}: { char?: string; count?: number }) {
  return (
    <div style={{ color: "oklch(0.45 0.02 156)", letterSpacing: "0.05em" }}>
      {char.repeat(count)}
    </div>
  );
}

export function AdvisorySlip({ slip, card, symptoms }: Props) {
  const dateStr = new Date(slip.generatedAt).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const symptomEntries = Object.entries(symptoms) as [
    keyof SymptomAnswers,
    boolean,
  ][];

  return (
    <div
      className="thermal-slip p-5 overflow-x-auto"
      data-ocid="advisory-output"
    >
      {/* Header */}
      <div className="text-center mb-3">
        <div
          className="font-bold text-sm tracking-widest"
          style={{ color: "oklch(0.12 0.02 156)", letterSpacing: "0.15em" }}
        >
          POCKET AGRONOMIST
        </div>
        <div
          className="text-xs tracking-widest mt-0.5"
          style={{ color: "oklch(0.30 0.02 156)", letterSpacing: "0.12em" }}
        >
          ADVISORY SLIP
        </div>
        <div className="text-xs mt-1" style={{ color: "oklch(0.42 0.02 156)" }}>
          {dateStr}
        </div>
      </div>

      <DashLine char="=" count={34} />

      {/* Farmer section */}
      <div
        className="mt-2 mb-2 grid gap-0.5"
        style={{ fontSize: "0.65rem", lineHeight: 1.7 }}
      >
        {[
          [
            "Farmer ID",
            card.countryCode === "BD"
              ? "BD-MYM-2026-00847"
              : "INT-POL-2026-00023",
          ],
          ["Name", slip.farmerName],
          ["Country", card.country],
          ["Card ID", slip.cardId],
          ["Crop", slip.crop],
          ["Land", card.soil.area],
          ["Soil pH", String(card.soil.ph)],
          ["AEZ", card.soil.aez],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-2">
            <span style={{ color: "oklch(0.42 0.02 156)", minWidth: "60px" }}>
              {label}:
            </span>
            <span
              style={{
                color: "oklch(0.12 0.02 156)",
                textAlign: "right",
                flex: 1,
              }}
            >
              {value}
            </span>
          </div>
        ))}
      </div>

      <DashLine />

      {/* Soil nutrients */}
      <div className="mt-2 mb-2" style={{ fontSize: "0.65rem" }}>
        <div
          className="font-semibold mb-1"
          style={{ color: "oklch(0.25 0.02 156)", letterSpacing: "0.08em" }}
        >
          SOIL NUTRIENTS
        </div>
        <div className="flex gap-4">
          {[
            ["N", card.soil.n],
            ["P", card.soil.p],
            ["K", card.soil.k],
          ].map(([el, val]) => (
            <div key={String(el)} className="text-center">
              <div style={{ color: "oklch(0.25 0.02 156)", fontWeight: 700 }}>
                {el}
              </div>
              <div style={{ color: "oklch(0.42 0.02 156)" }}>{val} kg/ha</div>
            </div>
          ))}
        </div>
      </div>

      <DashLine />

      {/* Symptoms table */}
      <div className="mt-2 mb-2" style={{ fontSize: "0.65rem" }}>
        <div
          className="font-semibold mb-1"
          style={{ color: "oklch(0.25 0.02 156)", letterSpacing: "0.08em" }}
        >
          SYMPTOMS OBSERVED
        </div>
        {symptomEntries.map(([key, val]) => {
          const label = key
            .replace(/([A-Z])/g, " $1")
            .replace(/^./, (c) => c.toUpperCase());
          return (
            <div
              key={key}
              className="flex justify-between"
              style={{ lineHeight: 1.7 }}
            >
              <span style={{ color: "oklch(0.42 0.02 156)" }}>{label}:</span>
              <span
                style={{
                  color: val ? "oklch(0.38 0.14 25)" : "oklch(0.42 0.02 156)",
                  fontWeight: val ? 700 : 400,
                }}
              >
                {val ? "YES" : "NO"}
              </span>
            </div>
          );
        })}
      </div>

      <DashLine char="=" count={34} />

      {/* Recommendations */}
      <div className="mt-2 mb-2" style={{ fontSize: "0.65rem" }}>
        <div
          className="font-semibold mb-1.5"
          style={{ color: "oklch(0.25 0.02 156)", letterSpacing: "0.08em" }}
        >
          RECOMMENDATIONS
        </div>
        {slip.recommendations.map((rec, i) => (
          <div
            key={rec.slice(0, 40)}
            className="flex gap-1.5 mb-1.5"
            style={{
              paddingBottom: "5px",
              borderBottom: "1px dashed oklch(0.75 0.01 156)",
              lineHeight: 1.6,
            }}
          >
            <span
              style={{
                color: "oklch(0.35 0.02 156)",
                flexShrink: 0,
                fontWeight: 700,
              }}
            >
              {i + 1}.
            </span>
            <span style={{ color: "oklch(0.12 0.02 156)" }}>{rec}</span>
          </div>
        ))}
      </div>

      {slip.inputRequired.length > 0 && (
        <>
          <DashLine />
          <div className="mt-2 mb-2" style={{ fontSize: "0.65rem" }}>
            <div
              className="font-semibold mb-1"
              style={{ color: "oklch(0.25 0.02 156)", letterSpacing: "0.08em" }}
            >
              INPUTS REQUIRED
            </div>
            {slip.inputRequired.map((inp) => (
              <div
                key={inp}
                style={{ color: "oklch(0.22 0.02 156)", lineHeight: 1.7 }}
              >
                → {inp}
              </div>
            ))}
          </div>
        </>
      )}

      <DashLine char="=" count={34} />

      {/* Footer */}
      <div
        className="text-center mt-3"
        style={{ fontSize: "0.6rem", color: "oklch(0.42 0.02 156)" }}
      >
        <div style={{ letterSpacing: "0.08em" }}>pocketagronomist.io</div>
        <div>MDPI IECAG 2025 · Award Winner</div>
        <div style={{ marginTop: "4px", color: "oklch(0.55 0.02 156)" }}>
          Next check: {slip.nextCheckDate}
        </div>
      </div>
    </div>
  );
}

import type { SessionPhase } from "../types/kiosk";

interface Step {
  number: number;
  label: string;
  phases: SessionPhase[];
}

const STEPS: Step[] = [
  { number: 1, label: "Select Card", phases: ["idle", "card-selected"] },
  { number: 2, label: "Insert Card", phases: ["inserting"] },
  {
    number: 3,
    label: "Answer Questions",
    phases: ["phase1", "phase2", "phase3", "phase4"],
  },
  { number: 4, label: "Get Advisory", phases: ["result"] },
];

function getActiveStep(phase: SessionPhase): number {
  for (const step of STEPS) {
    if (step.phases.includes(phase)) return step.number;
  }
  return 1;
}

interface Props {
  phase: SessionPhase;
}

export function StepIndicator({ phase }: Props) {
  const activeStep = getActiveStep(phase);

  return (
    <div
      className="flex items-center gap-1 flex-wrap"
      data-ocid="step-indicator"
    >
      {STEPS.map((step, idx) => {
        const isActive = step.number === activeStep;
        const isDone = step.number < activeStep;

        return (
          <div key={step.number} className="flex items-center gap-1">
            <div className="flex items-center gap-1.5">
              {/* Step bubble */}
              <div
                className="flex items-center justify-center text-xs font-mono font-bold leading-none"
                style={{
                  width: "20px",
                  height: "20px",
                  borderRadius: "50%",
                  flexShrink: 0,
                  background: isActive
                    ? "oklch(0.718 0.148 68)"
                    : isDone
                      ? "oklch(0.466 0.116 156)"
                      : "oklch(0.22 0.055 156)",
                  color: isActive
                    ? "oklch(0.08 0.02 68)"
                    : isDone
                      ? "oklch(0.9 0.01 156)"
                      : "oklch(0.46 0.06 156)",
                  border: isActive
                    ? "1px solid oklch(0.82 0.14 68)"
                    : isDone
                      ? "1px solid oklch(0.52 0.12 156)"
                      : "1px solid oklch(0.30 0.065 156)",
                  boxShadow: isActive
                    ? "0 0 8px oklch(0.718 0.148 68 / 0.5)"
                    : "none",
                  transition: "all 0.3s ease",
                }}
              >
                {isDone ? "✓" : step.number}
              </div>
              {/* Label */}
              <span
                className="text-xs font-medium hidden sm:inline"
                style={{
                  color: isActive
                    ? "oklch(0.718 0.148 68)"
                    : isDone
                      ? "oklch(0.62 0.03 156)"
                      : "oklch(0.40 0.045 156)",
                  transition: "color 0.3s ease",
                  whiteSpace: "nowrap",
                }}
              >
                {step.label}
              </span>
            </div>

            {/* Connector line */}
            {idx < STEPS.length - 1 && (
              <div
                className="hidden sm:block"
                style={{
                  width: "20px",
                  height: "1px",
                  background: isDone
                    ? "oklch(0.466 0.116 156)"
                    : "oklch(0.24 0.055 156)",
                  transition: "background 0.3s ease",
                  margin: "0 2px",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

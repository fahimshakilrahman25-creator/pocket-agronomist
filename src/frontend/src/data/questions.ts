import type { DiagnosticQuestion } from "../types/kiosk";

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "yellowingLeaves",
    label: "Yellowing Leaves",
    question:
      "Are you observing yellowing or chlorosis on plant leaves, particularly on lower or upper canopy foliage?",
  },
  {
    id: "stuntedGrowth",
    label: "Stunted Growth",
    question:
      "Is plant height or tillering below expected levels for this growth stage? Does the crop appear physically stunted?",
  },
  {
    id: "waterStress",
    label: "Water Stress",
    question:
      "Do you see visible signs of water stress — wilting, leaf rolling, or dry cracked soil in the root zone?",
  },
  {
    id: "pestDamage",
    label: "Pest / Disease Damage",
    question:
      "Have you spotted insect feeding damage, lesions, rust, or mold patterns on leaves, stems, or grain heads?",
  },
  {
    id: "soilCompaction",
    label: "Soil Compaction",
    question:
      "Is tillage resistance high or do you notice poor water infiltration and surface puddling after rain?",
  },
];

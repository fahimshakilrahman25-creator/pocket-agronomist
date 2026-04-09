import type { AdvisorySlip, SmartCard, SymptomAnswers } from "../types/kiosk";

function formatDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

export function generateAdvisory(
  card: SmartCard,
  crop: string,
  symptoms: SymptomAnswers,
): AdvisorySlip {
  const recs: string[] = [];
  const inputs: string[] = [];

  const { soil } = card;
  const isBD = card.countryCode === "BD";

  // --- Base soil fertility recommendations ---
  if (soil.n < 40) {
    recs.push(
      `Soil N is low (${soil.n} kg/ha). Apply urea at ${isBD ? "80–100 kg/bigha" : "120–150 kg/ha"} in split doses: half at planting, half at tillering.`,
    );
    inputs.push(
      `Urea (N source) — ${isBD ? "80–100 kg/bigha" : "120–150 kg/ha"}`,
    );
  } else {
    recs.push(
      `Soil N (${soil.n} kg/ha) is adequate. Maintain with ${isBD ? "60 kg/bigha urea" : "80 kg/ha urea"} at planting; monitor leaf colour index at jointing.`,
    );
  }

  if (soil.p < 30) {
    recs.push(
      `P deficiency detected (${soil.p} kg/ha). Incorporate TSP or DAP at ${isBD ? "50–60 kg/bigha" : "60–80 kg/ha"} before final land preparation.`,
    );
    inputs.push(
      `TSP / DAP (P source) — ${isBD ? "50–60 kg/bigha" : "60–80 kg/ha"}`,
    );
  } else {
    recs.push(
      `Phosphorus level (${soil.p} kg/ha) is sufficient for ${crop}. No additional P application needed this season.`,
    );
  }

  if (soil.k < 100) {
    recs.push(
      `Potassium is marginal (${soil.k} kg/ha). Apply MoP at ${isBD ? "30–40 kg/bigha" : "80–100 kg/ha"} to improve stem strength and disease resistance.`,
    );
    inputs.push(`MoP (K source) — ${isBD ? "30–40 kg/bigha" : "80–100 kg/ha"}`);
  } else {
    recs.push(
      `Potassium (${soil.k} kg/ha) is adequate. Baseline MoP ${isBD ? "20 kg/bigha" : "40 kg/ha"} at transplanting is sufficient.`,
    );
  }

  // pH advisory
  if (soil.ph < 6.0) {
    recs.push(
      `Soil pH ${soil.ph} is acidic. Apply agricultural lime at ${isBD ? "1.5–2.0 t/bigha" : "2–3 t/ha"} six weeks before sowing to raise pH to 6.2–6.8.`,
    );
    inputs.push(`Agricultural lime — ${isBD ? "1.5–2.0 t/bigha" : "2–3 t/ha"}`);
  } else if (soil.ph > 7.5) {
    recs.push(
      `Soil pH ${soil.ph} is alkaline. Apply sulfur at ${isBD ? "25 kg/bigha" : "30 kg/ha"} and increase organic matter incorporation.`,
    );
    inputs.push(`Elemental sulfur — ${isBD ? "25 kg/bigha" : "30 kg/ha"}`);
  } else {
    recs.push(
      `Soil pH ${soil.ph} is within optimal range for ${crop} (target: 6.0–7.0). No corrective liming required.`,
    );
  }

  // Symptom-based advisories
  if (symptoms.yellowingLeaves) {
    recs.push(
      "Yellowing foliage indicates possible N or Mg deficiency. Apply foliar urea spray (2% solution) every 10 days for 3 applications. Check for iron chlorosis if pH >7.",
    );
    inputs.push("Foliar urea (2% solution) — 3 × spray");
  }

  if (symptoms.stuntedGrowth) {
    recs.push(
      `Stunted growth at this stage may signal zinc deficiency or root health issues. Apply ZnSO₄ at ${isBD ? "10 kg/bigha" : "15 kg/ha"} and verify root samples for nematode damage.`,
    );
    inputs.push(`ZnSO₄ — ${isBD ? "10 kg/bigha" : "15 kg/ha"}`);
  }

  if (symptoms.waterStress) {
    recs.push(
      `Water stress observed. Irrigate to field capacity immediately; ensure drainage channels are clear. For ${crop}, critical water need is at ${isBD ? "tillering and panicle initiation" : "grain fill"} stages.`,
    );
  }

  if (symptoms.pestDamage) {
    recs.push(
      `Pest/disease pressure detected. Scout field by grid sampling (10 points per ${isBD ? "bigha" : "ha"}). Use IPM-first approach — deploy pheromone traps before chemical application.`,
    );
    inputs.push("Pheromone traps (IPM) — scouting priority");
  }

  if (symptoms.soilCompaction) {
    recs.push(
      `Soil compaction detected. Perform deep tillage (subsoiling) to 30–35 cm depth. Incorporate organic matter (${isBD ? "compost 2 t/bigha" : "compost 4 t/ha"}) to improve pore structure.`,
    );
    inputs.push(`Compost / OM — ${isBD ? "2 t/bigha" : "4 t/ha"}`);
  }

  // Crop-specific tip
  const cropTips: Record<string, string> = {
    "Boro Rice":
      "Boro Rice: Maintain 2–3 cm standing water during critical growth phases. Target 25–30 hills/m² for transplanted variety.",
    "Aman Rice":
      "Aman Rice: Ensure timely transplanting before mid-July. Flood tolerance varieties recommended for AEZ 11.",
    Wheat:
      "Wheat: Sow at 120 kg/ha seed rate. Vernalisation requirement — ensure minimum 45 days cool period for grain set.",
    Jute: "Jute: Sow in rows 25 cm apart at 8–10 kg/ha. Retting water quality affects fibre grade significantly.",
    "Winter Wheat":
      "Winter Wheat: Target 300 plants/m². Monitor for septoria leaf blotch — apply triazole fungicide at flag leaf emergence.",
    "Spring Barley":
      "Spring Barley: Early sowing (March) critical. Apply PGR at GS30 to prevent lodging in high-yield scenarios.",
    Rapeseed:
      "Rapeseed: Sclerotinia stem rot is primary risk — apply fungicide at 20–30% flowering. Boron at 2 kg/ha improves seed set.",
    Maize:
      "Maize: Critical irrigation at silking/grain fill. Apply K top-dress at V6 stage if soil K <80 kg/ha.",
    Potatoes:
      "Potatoes: Ridge height 25–30 cm minimum. Scout weekly for late blight (Phytophthora infestans) — spray schedule by forecasting model.",
    Sunflower:
      "Sunflower: Pollinator access critical at R2–R5. Boron deficiency causes hollow stem — apply 1.5 kg/ha B at budding.",
    Vegetables:
      "Vegetables: Weekly fertigation schedule. Drip irrigation preferred for water use efficiency. Monitor soil EC <3 dS/m.",
    Pulse:
      "Pulse: Rhizobium inoculation at sowing saves 40–60 kg/ha N input. Ensure seed-soil contact for nodulation success.",
  };

  const tipKey = Object.keys(cropTips).find(
    (k) => crop.includes(k) || k.includes(crop),
  );
  if (tipKey) {
    recs.push(cropTips[tipKey]);
  } else {
    recs.push(
      `${crop}: Apply recommended inputs based on soil test. Monitor crop weekly from germination through grain fill.`,
    );
  }

  return {
    cardId: card.id,
    farmerName: card.farmerName,
    crop,
    generatedAt: new Date().toISOString(),
    recommendations: recs,
    inputRequired: inputs,
    nextCheckDate: formatDate(14),
  };
}

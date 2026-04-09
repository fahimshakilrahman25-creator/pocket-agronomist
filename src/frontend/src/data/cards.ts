import type { SmartCard } from "../types/kiosk";

export const BD_CARD: SmartCard = {
  id: "BD-MYM-2026-00847",
  country: "Bangladesh",
  countryCode: "BD",
  flag: "🇧🇩",
  language: "Bangla / English",
  farmerName: "MD. RABIUL ISLAM",
  region: "Mymensingh, AEZ 11",
  soil: {
    ph: 6.2,
    n: 42,
    p: 28,
    k: 95,
    aez: "AEZ 11 (Old Brahmaputra Floodplain)",
    area: "33 decimal",
  },
  crops: ["Boro Rice", "Aman Rice", "Wheat", "Jute", "Vegetables", "Pulse"],
};

export const INTL_CARD: SmartCard = {
  id: "INT-POL-2026-00023",
  country: "Poland",
  countryCode: "PL",
  flag: "🇵🇱",
  language: "English",
  farmerName: "KLAUDIA JAMES",
  region: "Mazovia, AEZ EU-C2",
  soil: {
    ph: 6.8,
    n: 38,
    p: 45,
    k: 110,
    aez: "AEZ EU-C2 (Central European Plains)",
    area: "2.4 ha",
  },
  crops: [
    "Winter Wheat",
    "Spring Barley",
    "Rapeseed",
    "Sunflower",
    "Maize",
    "Potatoes",
  ],
};

export const SMART_CARDS: SmartCard[] = [BD_CARD, INTL_CARD];

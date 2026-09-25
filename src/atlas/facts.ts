import raw from "./facts.json";

export type Honesty = "we-have-a-record" | "not-proven" | "people-disagree";

export type Fact = {
  title: string;
  honesty: Honesty;
  label: string;
  body: string;
  source?: string;
  href?: string;
};

const facts = raw as Record<string, Fact>;

export function getFact(id: string): Fact | undefined {
  return facts[id];
}

export type CameraPreset = "orbit" | "side" | "under";

export type HangarFrame = {
  explode: number;
  conversion: boolean;
  selectedId: string | null;
  camera: CameraPreset;
  onSelect: (id: string | null) => void;
};

export const PART_MENU: { id: string; group: string }[] = [
  { id: "hull", group: "Airframe" },
  { id: "wing", group: "Airframe" },
  { id: "tail", group: "Airframe" },
  { id: "engine", group: "Airframe" },
  { id: "deck", group: "Airframe" },
  { id: "gear", group: "Airframe" },
  { id: "suite", group: "Cabin" },
  { id: "lav", group: "Cabin" },
  { id: "wardrobe", group: "Cabin" },
  { id: "bags", group: "Cabin" },
  { id: "bulkhead", group: "Cabin" },
  { id: "tank", group: "Waste" },
  { id: "vacuum", group: "Waste" },
  { id: "panel", group: "Skin" },
  { id: "mast", group: "Skin" },
  { id: "apu", group: "Tail" },
  { id: "canoe", group: "Optional" },
];

export const DECKS: { href: string; title: string; detail: string; pdf: boolean }[] = [
  {
    href: "/decks/HIVE-BIZJET-MISSION-CONVERSION-ENGINEERING-2026-09-25.pdf",
    title: "Overview",
    detail: "Conversion layers. Opens on this page.",
    pdf: true,
  },
  {
    href: "/decks/HIVE-G6500-AFT-SECTION-ENGINEERING-40.pptx",
    title: "Aft section engineering",
    detail: "40 slides. Opens here.",
    pdf: false,
  },
  {
    href: "/decks/HIVE-G6500-ATA38-HANGAR-SEQUENCE.pptx",
    title: "ATA 38 hangar sequence",
    detail: "24 slides. Opens here.",
    pdf: false,
  },
  {
    href: "/decks/HIVE-G6500-OML-BELLY-FAIRING.pptx",
    title: "OML / belly fairing",
    detail: "Canoe versus holes that already exist. Opens here.",
    pdf: false,
  },
  {
    href: "/decks/HIVE-G6500-POWER-COOLING-UNDERFLOOR.pptx",
    title: "Power, cooling, under-floor",
    detail: "Opens here. This hardware is not in the 3D view.",
    pdf: false,
  },
  {
    href: "/decks/HIVE-G6500-CABIN-TEARDOWN.pptx",
    title: "Cabin teardown",
    detail: "Mockup is not production. Opens here.",
    pdf: false,
  },
  {
    href: "/decks/HIVE-SURVEY-MAPPING-COUSINS.pptx",
    title: "Survey and mapping cousins",
    detail: "Different metal. Opens here.",
    pdf: false,
  },
  {
    href: "/decks/HIVE-G6500-OUTFITTING-SITES.pptx",
    title: "Outfitting sites",
    detail: "Named public ramps only. Opens here.",
    pdf: false,
  },
];

export const STILL_OPEN = [
  "Production floor plan",
  "Tank delete as a fleet standard",
  "Drone bay",
  "ALIAS as its own kit deck",
  "Falcon as its own file",
];

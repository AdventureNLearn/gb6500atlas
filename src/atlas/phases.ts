import type { Honesty } from "./facts";

export type PhaseCard = {
  title: string;
  honesty: Honesty;
  chip: string;
  body: string;
  showId?: string;
  camera?: "orbit" | "side" | "under";
};

export const HANGAR: PhaseCard[] = [
  {
    title: "01 · Lower-aft right skin",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Walk outside first. Find the waste service door, or fail to find it. A missing door does not name a program.",
    showId: "panel",
    camera: "under",
  },
  {
    title: "02 · Drain masts",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Forward and aft. Heated grey-water masts. Look for heat, ice, and a fresh drip. Do not bury a live mast under a new fairing.",
    showId: "mast",
    camera: "under",
  },
  {
    title: "03 · Potable service",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Fill and overflow live in the same neighborhood as the waste panel. This slice does not draw a separate potable door. The station is not in the factsheet.",
  },
  {
    title: "04 · Vacuum exhaust",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "On a live stock jet the compressor has a sound. The vacuum unit in the model sits beside the tank. The outside exhaust port is not a measured hole here.",
    showId: "vacuum",
    camera: "under",
  },
  {
    title: "05 · Baggage exterior door",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "The outside baggage door is still a door even if the lavatory monument is gone. In-flight access on a stock completion is through the lav.",
    showId: "bags",
  },
  {
    title: "06 · Then inside",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Monument, filter behind the wardrobe, cards in the book. Open the aft model after the skin check, not before.",
    showId: "lav",
  },
];

export const POWER: PhaseCard[] = [
  {
    title: "Four engine generators",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Public type talk for the Global large-cabin family: four engine-driven generators. Not a load sheet. Not drawn as four named boxes.",
    showId: "engine",
  },
  {
    title: "APU",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Honeywell RE220[GX]. Bleed and shaft power in the tailcone. Neighbor, not the toilet.",
    showId: "apu",
  },
  {
    title: "Mission bus",
    honesty: "not-proven",
    chip: "NOT-PROVEN AS INSTALLED",
    body: "Published special-mission shops add an isolated bus so radar and processors are not on the passenger bus. Dashed on this page. Hidden on the stock model.",
  },
  {
    title: "Heat",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Stock packs are sized for people and galleys. A rack row needs extra air or liquid. Cooling wants the same bay as the tank, the APU, and a canoe inlet.",
  },
  {
    title: "Underfloor",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Waste, grey water, potable, and vacuum lines already run under the cabin into the aft bay. A mission harness wants those same raceways. No wiring diagram here.",
    showId: "tank",
  },
];

export const CABIN: PhaseCard[] = [
  { title: "01 · Flight deck", honesty: "we-have-a-record", chip: "WE-HAVE-A-RECORD", body: "Forward stub. The published 43 ft 3 in cabin starts at the cockpit divider. The divider station is not in the factsheet.", showId: "deck" },
  { title: "02 · Entry / forward lav / crew rest", honesty: "we-have-a-record", chip: "WE-HAVE-A-RECORD", body: "Schedule A language: a forward lavatory between the flight deck and the galley, tied to crew rest. Not drawn as its own mesh in this slice." },
  { title: "03 · Galley", honesty: "we-have-a-record", chip: "WE-HAVE-A-RECORD", body: "On the stock VIP path, between the entry and the main cabin. A long mission still has a food problem. Not a measured galley." },
  { title: "04 · Main cabin", honesty: "we-have-a-record", chip: "WE-HAVE-A-RECORD", body: "Club, conference, monitors on a VIP completion. A mockup is not a production floor plan." },
  { title: "05 · Aft private suite", honesty: "we-have-a-record", chip: "WE-HAVE-A-RECORD", body: "Last VIP zone. The conversion fight starts in this volume.", showId: "suite" },
  { title: "06 · Aft lav and wardrobe", honesty: "we-have-a-record", chip: "WE-HAVE-A-RECORD", body: "Between the aft cabin and baggage. Wardrobe on the left. Two lavatories are the stock story, not one head.", showId: "lav" },
  { title: "07 · Baggage", honesty: "we-have-a-record", chip: "WE-HAVE-A-RECORD", body: "Aft of the lav. In-flight access is through that room. First volume people talk about for racks. Not a drone bay.", showId: "bags" },
  { title: "08 · Aft structure / APU", honesty: "we-have-a-record", chip: "WE-HAVE-A-RECORD", body: "Tailcone neighbor. The APU is not the toilet.", showId: "apu" },
];

export const COUSINS: { need: string; civil: string; global: string }[] = [
  { need: "Altitude", civil: "Low to mid", global: "High, 51,000 ft class" },
  { need: "Speed", civil: "Slow is useful", global: "Fast transit, long time on station" },
  { need: "Opening", civil: "Camera or LiDAR port", global: "Canoe or a multi-sensor fairing" },
  { need: "Hours", civil: "Fuel against the site", global: "Endurance is the point of the type" },
  { need: "Airframe", civil: "King Air, Caravan, PC-12", global: "Global 6500, different metal" },
];

export const SITES: PhaseCard[] = [
  {
    title: "Wichita",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "The working deck records Bombardier Defense at Wichita as the public site of the November 2024 first Global 6500 handoff onto the HADES path. A delivery photo is a delivery photo. It is not proof that later integration stays on that ramp.",
  },
  {
    title: "Hagerstown",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "SNC’s Hagerstown, Maryland shop is the public site named for ATHENA integration, with reporting that similar work continues under HADES. Not proven: every later tail stays in that one hangar.",
  },
  {
    title: "Other shops",
    honesty: "people-disagree",
    chip: "PEOPLE-DISAGREE",
    body: "L3Harris, MAG, Leidos, and cousin completions (Pro Star, Flying Colours, Lufthansa Technik) work Global or Challenger metal. A capable shop is not proof that shop touched a given tail.",
  },
];

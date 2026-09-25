import type { Honesty } from "./facts";

export type Citation = {
  id: string;
  title: string;
  honesty: Honesty;
  chip: string;
  body: string;
  source: string;
  href: string;
  date: string;
};

export type Researcher = {
  id: "escobar" | "cullen";
  name: string;
  handle: string;
  profile: string;
  lede: string;
  claims: Citation[];
};

export const AIRFRAME_RECORD: Citation[] = [
  {
    id: "brochure",
    title: "Published exterior",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "Bombardier’s May 2025 Global 6500 brochure: length 99 ft 5 in (30.3 m), wingspan 94 ft (28.7 m), height 25 ft 6 in (7.8 m), cabin 43 ft 3 in by 7 ft 11 in by 6 ft 2 in. Cabin length is cockpit divider to the aft cabin, not including baggage. Two Rolls-Royce Pearl 15 engines.",
    source: "Bombardier Global 6500 brochure, May 2025",
    href: "https://bombardier.com/sites/default/files/2025-05/Global-6500-brochure-May2025.pdf",
    date: "May 2025",
  },
  {
    id: "n1098l",
    title: "N1098L registry line",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "FAA registry: N1098L, Bombardier BD-700-1A10, serial 60098, manufacturer year 2023, status valid. Registrant LASAI Aviation II LLC, Manassas, Virginia. Engine line ROLLS DEU BR700-710D521. Certificate issued 15 May 2023. The FAA says this record is not the current configuration.",
    source: "FAA N-number inquiry, N1098L",
    href: "https://registry.faa.gov/aircraftinquiry/Search/NNumberResult?NNumberTxt=1098L",
    date: "Registry, checked 25 Sep 2026",
  },
  {
    id: "n2100l",
    title: "N2100L registry line",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "FAA registry: N2100L, Bombardier BD-700-1A10, serial 60100, manufacturer year 2023, status valid. Same registrant, LASAI Aviation II LLC, Manassas, Virginia. Same engine line, BR700-710D521. Certificate issued 10 Jul 2023. Again, not a mission-equipment list.",
    source: "FAA N-number inquiry, N2100L",
    href: "https://registry.faa.gov/aircraftinquiry/Search/NNumberResult?NNumberTxt=2100L",
    date: "Registry, checked 25 Sep 2026",
  },
  {
    id: "me11b",
    title: "ME-11B is a reported designation",
    honesty: "we-have-a-record",
    chip: "WE-HAVE-A-RECORD",
    body: "The War Zone reported on 27 Mar 2025 that an Army PEO Aviation spokesperson confirmed the designation ME-11B for the HADES aircraft, based on modified Global 6500 jets. That is a program report. It is not a drawing of these two tails, and it is not a reason to retitle the service panel.",
    source: "The War Zone, ME-11B designation",
    href: "https://www.twz.com/air/me-11b-official-designation-of-armys-new-intelligence-gathering-business-jets",
    date: "27 Mar 2025",
  },
  {
    id: "pylons",
    title: "Launched drones are a reported plan",
    honesty: "people-disagree",
    chip: "PEOPLE-DISAGREE",
    body: "The War Zone reported on 18 Apr 2026 that the Army plans to launch long-range drones from ME-11B jets, including underwing pylons. That is a plan in the press, not a bay on the stock jet in this model. This atlas does not draw a drone bay.",
    source: "The War Zone, air-launched drones",
    href: "https://www.twz.com/air/air-launched-drones-key-to-keeping-new-army-surveillance-jets-out-of-harms-way",
    date: "18 Apr 2026",
  },
];

export const RESEARCHERS: Record<Researcher["id"], Researcher> = {
  escobar: {
    id: "escobar",
    name: "Ana Escobar",
    handle: "@AnaEscobarShow",
    profile: "https://x.com/AnaEscobarShow",
    lede: "Public posts only. This page keeps what she has written about the Global 6500 and the HADES path. It is not a résumé, and a post is not a type drawing.",
    claims: [
      {
        id: "tdr",
        title: "She guessed a transponder box",
        honesty: "not-proven",
        chip: "NOT-PROVEN",
        body: "On 18 Sep 2026 she wrote: “It’s a data injection into the avionics suite it’s the Honeywell Collins 94-D. I think. TDR-94D. They can do it from that truck. TITAN. That’s a HADES jet on wheels.” She marked the box as a guess. This atlas has no install record for a TDR-94D on these tails, and no record that a truck called TITAN is a jet.",
        source: "Ana Escobar on X, 18 Sep 2026",
        href: "https://x.com/AnaEscobarShow/status/2100742158399750616",
        date: "18 Sep 2026",
      },
      {
        id: "plan",
        title: "Her reading of a flight plan",
        honesty: "not-proven",
        chip: "NOT-PROVEN",
        body: "On 3 Sep 2026 she wrote that a missed approach would have required a flight plan to St. George, and that the plan was filed to El Paso the whole time. This page did not pull that plan. Her reading stays her post.",
        source: "Ana Escobar on X, 3 Sep 2026",
        href: "https://x.com/AnaEscobarShow/status/2095539380215791716",
        date: "3 Sep 2026",
      },
      {
        id: "keys",
        title: "A question, not a finding",
        honesty: "not-proven",
        chip: "NOT-PROVEN",
        body: "On 13 Sep 2026 she asked, “Who had the keys to the HADES jet?” The post does not name a person, a tail, or a lock. It is not an answer.",
        source: "Ana Escobar on X, 13 Sep 2026",
        href: "https://x.com/AnaEscobarShow/status/2099206418045997387",
        date: "13 Sep 2026",
      },
      {
        id: "srs",
        title: "Savannah River overflights",
        honesty: "not-proven",
        chip: "NOT-PROVEN",
        body: "On 24 Aug 2026 she wrote that an Israeli HADES jet flew over the Savannah River Site twice. This atlas has not checked that track. It is not drawn on the model.",
        source: "Ana Escobar on X, 24 Aug 2026",
        href: "https://x.com/AnaEscobarShow/status/2092017271564890235",
        date: "24 Aug 2026",
      },
    ],
  },
  cullen: {
    id: "cullen",
    name: "John Cullen",
    handle: "@I_Am_JohnCullen",
    profile: "https://x.com/I_Am_JohnCullen",
    lede: "Public posts only. He has treated N1098L and N2100L as HADES Global 6500s. The registry confirms the type and the owner. It does not confirm the mission kit. This page does not track live positions.",
    claims: [
      {
        id: "tails",
        title: "Two tails he calls HADES",
        honesty: "people-disagree",
        chip: "PEOPLE-DISAGREE",
        body: "On 18 Sep 2026 he named N1098L and N2100L as 2023 Global 6500s registered to LASAI Aviation II LLC, and he called both HADES jets. The FAA lines above match the type, year, and registrant. The FAA record is not a mission fit. Calling those specific tails HADES is his conclusion, not the registry.",
        source: "John Cullen on X, 18 Sep 2026",
        href: "https://x.com/I_Am_JohnCullen/status/2100993411826302981",
        date: "18 Sep 2026",
      },
      {
        id: "longview",
        title: "A location, as of that post",
        honesty: "not-proven",
        chip: "NOT-PROVEN",
        body: "In the same 18 Sep 2026 post he said both aircraft had flown from Biggs Army Airfield to East Texas Regional (Longview) in early September and had sat there about two weeks. That is his report of a public track on that date. This atlas does not update it, and it is not a map.",
        source: "John Cullen on X, 18 Sep 2026",
        href: "https://x.com/I_Am_JohnCullen/status/2100993411826302981",
        date: "18 Sep 2026",
      },
      {
        id: "drones",
        title: "Launch and recover",
        honesty: "not-proven",
        chip: "NOT-PROVEN",
        body: "On 25 Sep 2026 he wrote that a HADES Global 6500 can launch and possibly recover drones. He also tied that airframe to a killing. The killing conclusion is not a record this atlas holds. The launch claim is not proven for N1098L or N2100L. The separate press report of a future underwing launch plan is on the record list above, and it is still not drawn.",
        source: "John Cullen on X, 25 Sep 2026",
        href: "https://x.com/I_Am_JohnCullen/status/2103289904713343055",
        date: "25 Sep 2026",
      },
    ],
  },
};

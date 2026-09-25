import { i as __toESM } from "../_runtime.mjs";
import { G as require_jsx_runtime, K as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Box, i as Library, o as BookOpen, r as Lock, t as Wrench } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/atlas-app-DZAIyQoq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var facts = {
	hull: {
		"title": "Hull ghost",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Lofted to the published exterior: 99 ft 5 in long, 94 ft span, 25 ft 6 in to the fin. The cabin cross-section uses 7 ft 11 in by 6 ft 2 in. Not a type-drawing loft."
	},
	wing: {
		"title": "Wing",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Span is the published 94 ft. Sweep, chord, flap marks, and the winglet are schematic so the planform reads. Not a Smooth Flex Wing loft."
	},
	tail: {
		"title": "T-tail",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "The 25 ft 6 in figure is the published overall height. Fin and tailplane are blocks, not a structural drawing."
	},
	engine: {
		"title": "Engine nacelle",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Two aft-fuselage nacelles. Pearl 15 on this type, in the BR710 cowling envelope. Block only. Not a cutaway. Not a wing pylon."
	},
	deck: {
		"title": "Flight deck",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Forward stub. Published cabin length, 43 ft 3 in, starts at the cockpit divider and does not include baggage. The divider station is not in the factsheet, so this spacing is relative."
	},
	gear: {
		"title": "Landing gear",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Nose and two mains so the tube sits on the ground. Not a retraction drawing."
	},
	suite: {
		"title": "Aft suite",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Last VIP zone on a stock completion. A mockup is not a production floor plan."
	},
	lav: {
		"title": "Aft lavatory",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Between the aft cabin and baggage. Over the tank neighborhood. On a stock completion, in-flight baggage access is through this room."
	},
	wardrobe: {
		"title": "Wardrobe",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Left side of the aft lavatory monument. Completion language, not a measured cabinet."
	},
	bulkhead: {
		"title": "Bulkhead",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Planes either side of the aft lavatory monument. Spacing is relative, not a station drawing."
	},
	bags: {
		"title": "Baggage",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Aft of the lavatory. In-flight access is through that room. First volume people talk about for racks. Not a drone bay."
	},
	tank: {
		"title": "Waste tank",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Both vacuum heads dump here. Move the tank and the service panel moves with it. Not drawn as a fleet-standard delete."
	},
	vacuum: {
		"title": "Vacuum unit",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Beside the tank. Waste is pulled, not gravity-dumped. Architecture only. Not a shop-floor recipe."
	},
	panel: {
		"title": "Service panel",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Dump and rinse on the lower-right skin. Strongest ramp tell if the door is gone or moved. A missing door does not name a program."
	},
	mast: {
		"title": "Drain masts",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "Grey water overboard. Heated. Do not bury a live mast under a new fairing."
	},
	apu: {
		"title": "APU",
		"honesty": "we-have-a-record",
		"label": "WE-HAVE-A-RECORD",
		"body": "RE220[GX]. Neighbor in the tailcone, not the toilet."
	},
	canoe: {
		"title": "Canoe if fitted",
		"honesty": "not-proven",
		"label": "NOT-PROVEN AS ONE DRAWING",
		"body": "Optional belly fairing. Door, move, or delete are the three ways it can treat the waste panel. Shape is not a payload."
	}
};
function getFact(id) {
	return facts[id];
}
var PART_MENU = [
	{
		id: "hull",
		group: "Airframe"
	},
	{
		id: "wing",
		group: "Airframe"
	},
	{
		id: "tail",
		group: "Airframe"
	},
	{
		id: "engine",
		group: "Airframe"
	},
	{
		id: "deck",
		group: "Airframe"
	},
	{
		id: "gear",
		group: "Airframe"
	},
	{
		id: "suite",
		group: "Monument"
	},
	{
		id: "lav",
		group: "Monument"
	},
	{
		id: "wardrobe",
		group: "Monument"
	},
	{
		id: "bags",
		group: "Monument"
	},
	{
		id: "bulkhead",
		group: "Monument"
	},
	{
		id: "tank",
		group: "Wet"
	},
	{
		id: "vacuum",
		group: "Wet"
	},
	{
		id: "panel",
		group: "Skin"
	},
	{
		id: "mast",
		group: "Skin"
	},
	{
		id: "apu",
		group: "Neighbor"
	},
	{
		id: "canoe",
		group: "Conversion"
	}
];
var DECKS = [
	{
		href: "/decks/HIVE-BIZJET-MISSION-CONVERSION-ENGINEERING-2026-09-25.pdf",
		title: "Overview",
		detail: "Conversion layers. Opens on this page.",
		pdf: true
	},
	{
		href: "/decks/HIVE-G6500-AFT-SECTION-ENGINEERING-40.pptx",
		title: "Aft section engineering",
		detail: "40 slides. Download.",
		pdf: false
	},
	{
		href: "/decks/HIVE-G6500-ATA38-HANGAR-SEQUENCE.pptx",
		title: "ATA 38 hangar sequence",
		detail: "24 slides. Download.",
		pdf: false
	},
	{
		href: "/decks/HIVE-G6500-OML-BELLY-FAIRING.pptx",
		title: "OML / belly fairing",
		detail: "Canoe versus holes that already exist. Download.",
		pdf: false
	},
	{
		href: "/decks/HIVE-G6500-POWER-COOLING-UNDERFLOOR.pptx",
		title: "Power, cooling, under-floor",
		detail: "Not in this 3D slice. Download.",
		pdf: false
	},
	{
		href: "/decks/HIVE-G6500-CABIN-TEARDOWN.pptx",
		title: "Cabin teardown",
		detail: "Mockup is not production. Download.",
		pdf: false
	},
	{
		href: "/decks/HIVE-SURVEY-MAPPING-COUSINS.pptx",
		title: "Survey and mapping cousins",
		detail: "Different metal. Download.",
		pdf: false
	},
	{
		href: "/decks/HIVE-G6500-OUTFITTING-SITES.pptx",
		title: "Outfitting sites",
		detail: "Named public ramps only. Download.",
		pdf: false
	}
];
var STILL_OPEN = [
	"Production floor plan",
	"Tank delete as a fleet standard",
	"Drone bay",
	"ALIAS as its own kit deck",
	"Falcon as its own file"
];
function HangarScene({ frame }) {
	const canvasRef = (0, import_react.useRef)(null);
	const live = (0, import_react.useRef)(frame);
	live.current = frame;
	const [fail, setFail] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		let stop = () => {};
		let cancelled = false;
		import("./create-hangar-uMdtWSpW.mjs").then(({ mountHangar }) => {
			if (cancelled) return;
			const api = mountHangar(canvas, () => live.current);
			stop = () => api.stop();
		}).catch((error) => {
			if (cancelled) return;
			setFail(error instanceof Error ? error.message : "Schematic view failed.");
		});
		return () => {
			cancelled = true;
			stop();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
			ref: canvasRef,
			className: "block h-full w-full touch-none",
			"aria-label": "Aft section schematic. Drag to orbit. Pinch to zoom."
		}), fail ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "absolute inset-6 bg-card p-4 text-ink",
			children: ["Schematic view needs WebGL. The part cards still work. ", fail]
		}) : null]
	});
}
var HANGAR = [
	{
		title: "01 · Lower-aft right skin",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Walk outside first. Find the waste service door, or fail to find it. A missing door does not name a program.",
		showId: "panel",
		camera: "under"
	},
	{
		title: "02 · Drain masts",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Forward and aft. Heated grey-water masts. Look for heat, ice, and a fresh drip. Do not bury a live mast under a new fairing.",
		showId: "mast",
		camera: "under"
	},
	{
		title: "03 · Potable service",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Fill and overflow live in the same neighborhood as the waste panel. This slice does not draw a separate potable door. The station is not in the factsheet."
	},
	{
		title: "04 · Vacuum exhaust",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "On a live stock jet the compressor has a sound. The vacuum unit in the model sits beside the tank. The outside exhaust port is not a measured hole here.",
		showId: "vacuum",
		camera: "under"
	},
	{
		title: "05 · Baggage exterior door",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "The outside baggage door is still a door even if the lavatory monument is gone. In-flight access on a stock completion is through the lav.",
		showId: "bags"
	},
	{
		title: "06 · Then inside",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Monument, filter behind the wardrobe, cards in the book. Open the aft model after the skin check, not before.",
		showId: "lav"
	}
];
var POWER = [
	{
		title: "Four engine generators",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Public type talk for the Global large-cabin family: four engine-driven generators. Not a load sheet. Not drawn as four named boxes.",
		showId: "engine"
	},
	{
		title: "APU",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Honeywell RE220[GX]. Bleed and shaft power in the tailcone. Neighbor, not the toilet.",
		showId: "apu"
	},
	{
		title: "Mission bus",
		honesty: "not-proven",
		chip: "NOT-PROVEN AS INSTALLED",
		body: "Published special-mission shops add an isolated bus so radar and processors are not on the passenger bus. Dashed on this page. Hidden on the stock model."
	},
	{
		title: "Heat",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Stock packs are sized for people and galleys. A rack row needs extra air or liquid. Cooling wants the same bay as the tank, the APU, and a canoe inlet."
	},
	{
		title: "Underfloor",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Waste, grey water, potable, and vacuum lines already run under the cabin into the aft bay. A mission harness wants those same raceways. No wiring diagram here.",
		showId: "tank"
	}
];
var CABIN = [
	{
		title: "01 · Flight deck",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Forward stub. The published 43 ft 3 in cabin starts at the cockpit divider. The divider station is not in the factsheet.",
		showId: "deck"
	},
	{
		title: "02 · Entry / forward lav / crew rest",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Schedule A language: a forward lavatory between the flight deck and the galley, tied to crew rest. Not drawn as its own mesh in this slice."
	},
	{
		title: "03 · Galley",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "On the stock VIP path, between the entry and the main cabin. A long mission still has a food problem. Not a measured galley."
	},
	{
		title: "04 · Main cabin",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Club, conference, monitors on a VIP completion. A mockup is not a production floor plan."
	},
	{
		title: "05 · Aft private suite",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Last VIP zone. The conversion fight starts in this volume.",
		showId: "suite"
	},
	{
		title: "06 · Aft lav and wardrobe",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Between the aft cabin and baggage. Wardrobe on the left. Two lavatories are the stock story, not one head.",
		showId: "lav"
	},
	{
		title: "07 · Baggage",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Aft of the lav. In-flight access is through that room. First volume people talk about for racks. Not a drone bay.",
		showId: "bags"
	},
	{
		title: "08 · Aft structure / APU",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Tailcone neighbor. The APU is not the toilet.",
		showId: "apu"
	}
];
var COUSINS = [
	{
		need: "Altitude",
		civil: "Low to mid",
		global: "High, 51,000 ft class"
	},
	{
		need: "Speed",
		civil: "Slow is useful",
		global: "Fast transit, long time on station"
	},
	{
		need: "Opening",
		civil: "Camera or LiDAR port",
		global: "Canoe or a multi-sensor fairing"
	},
	{
		need: "Hours",
		civil: "Fuel against the site",
		global: "Endurance is the point of the type"
	},
	{
		need: "Airframe",
		civil: "King Air, Caravan, PC-12",
		global: "Global 6500, different metal"
	}
];
var SITES = [
	{
		title: "Wichita",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "The working deck records Bombardier Defense at Wichita as the public site of the November 2024 first Global 6500 handoff onto the HADES path. A delivery photo is a delivery photo. It is not proof that later integration stays on that ramp."
	},
	{
		title: "Hagerstown",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "SNC’s Hagerstown, Maryland shop is the public site named for ATHENA integration, with reporting that similar work continues under HADES. Not proven: every later tail stays in that one hangar."
	},
	{
		title: "Other shops",
		honesty: "people-disagree",
		chip: "PEOPLE-DISAGREE",
		body: "L3Harris, MAG, Leidos, and cousin completions (Pro Star, Flying Colours, Lufthansa Technik) work Global or Challenger metal. A capable shop is not proof that shop touched a given tail."
	}
];
function CitedCard({ title, honesty, chip, body, source, href, date, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "rounded-xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "inline-block rounded px-2 py-1 font-condensed text-xs tracking-widest text-card " + (honesty !== "we-have-a-record" ? "bg-warn" : "bg-rec"),
				children: chip
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-lg font-semibold leading-tight",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-slate",
				children: body
			}),
			source && href ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "font-semibold text-teal underline",
					href,
					target: "_blank",
					rel: "noreferrer",
					children: source
				}), date ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-slate",
					children: [" · ", date]
				}) : null]
			}) : null,
			action ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "mt-3 min-h-11 text-sm font-semibold text-teal",
				onClick: action.onClick,
				children: action.label
			}) : null
		]
	});
}
function HangarPhase({ onShow }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhaseShell, {
		kicker: "HANGAR WALK",
		title: "Outside first",
		lede: "Six steps from the ATA 38 deck. The missing panel is visible before anyone opens a cabinet.",
		children: HANGAR.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitedCard, {
			title: card.title,
			honesty: card.honesty,
			chip: card.chip,
			body: card.body,
			action: card.showId ? {
				label: "Show on the model",
				onClick: () => onShow(card.showId, card.camera)
			} : void 0
		}, card.title))
	});
}
function PowerPhase({ onShow }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PhaseShell, {
		kicker: "POWER AND HEAT",
		title: "Why the toilet job is never only the toilet",
		lede: "Stock sources are real. The mission bus is published shop practice, drawn dashed, not installed on the stock model.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-xl border border-dashed border-teal bg-wash p-4",
			"aria-hidden": true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-condensed text-xs tracking-widest text-teal",
					children: "STOCK SOURCES"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 grid grid-cols-2 gap-2 text-sm font-semibold",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-lg bg-card p-3",
							children: "Generator"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-lg bg-card p-3",
							children: "Generator"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-lg bg-card p-3",
							children: "Generator"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-lg bg-card p-3",
							children: "Generator"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-slate",
					children: "APU in the tailcone, separate from those four."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 border border-dashed border-teal px-3 py-2 text-sm text-teal",
					children: "Mission bus — not proven as installed. Not on the stock model."
				})
			]
		}), POWER.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitedCard, {
			title: card.title,
			honesty: card.honesty,
			chip: card.chip,
			body: card.body,
			action: card.showId ? {
				label: "Show on the model",
				onClick: () => onShow(card.showId)
			} : void 0
		}, card.title))]
	});
}
function CabinPhase({ onShow }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhaseShell, {
		kicker: "CABIN STRIP",
		title: "What the shop inherits",
		lede: "Forward to aft on a stock VIP completion. Highlighted aft blocks are the conversion fight. A mockup is not production.",
		children: CABIN.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitedCard, {
			title: card.title,
			honesty: card.honesty,
			chip: card.chip,
			body: card.body,
			action: card.showId ? {
				label: "Show on the model",
				onClick: () => onShow(card.showId)
			} : void 0
		}, card.title))
	});
}
function CousinsPhase() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PhaseShell, {
		kicker: "COUSINS",
		title: "Same verb, different metal",
		lede: "Civil survey airplanes and a Global 6500 both get called mapping. They are not the same tool. A King Air is not a spy jet because it has a camera port.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "overflow-x-auto rounded-xl border border-line bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[36rem] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "bg-bone font-condensed text-xs tracking-widest text-teal",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3",
							children: "Need"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3",
							children: "Civil survey"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3",
							children: "Global-class"
						})
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: COUSINS.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
					className: "border-t border-line",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-3 py-3 font-semibold",
							children: row.need
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-3 text-slate",
							children: row.civil
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-3 text-slate",
							children: row.global
						})
					]
				}, row.need)) })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitedCard, {
			title: "Not the same airplane",
			honesty: "we-have-a-record",
			chip: "WE-HAVE-A-RECORD",
			body: "King Air, Caravan, and PC-12 are the civil workhorses for LiDAR and cameras. The Global 6500 is a high, fast, long-endurance cabin. Do not draw a survey port on this model and call it a program."
		})]
	});
}
function SitesPhase() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PhaseShell, {
		kicker: "SITES",
		title: "Named public ramps only",
		lede: "Where metal is touched, from public delivery and integration reporting. Not a basing map. Not a target list.",
		children: SITES.map((card) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitedCard, {
			title: card.title,
			honesty: card.honesty,
			chip: card.chip,
			body: card.body
		}, card.title))
	});
}
function PhaseShell({ kicker, title, lede, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-0 flex-1 overflow-y-auto px-4 py-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-3xl flex-col gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-condensed text-xs tracking-widest text-teal",
					children: kicker
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-2xl font-semibold",
					children: title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-slate",
					children: lede
				})
			] }), children]
		})
	});
}
function RemixView({ onResearch }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-0 flex-1 overflow-y-auto px-4 py-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-3xl flex-col gap-4 pb-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "rounded-xl border border-line bg-teal p-4 text-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-condensed text-sm tracking-widest",
							children: "🐸 AMERICA FIRST BITCHES 🐸"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-2xl font-semibold",
							children: "Remix this atlas and keep building it"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed",
							children: "Copy the app, then add your own information the same way the cards already work. A sentence without a source does not get a green chip."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					n: "1",
					title: "Make your own copy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use the Remix control on this app (the “Created with Grok” pill). That copies the project into your own workspace. Your copy is the one you edit. Leave the Grok mark alone. Hiding it is a project setting, not a code change." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Stock is the default. Conversion parts stay hidden until someone turns Conversion on. The service panel never becomes a program name. Do not draw a drone bay as fact. Do not put ALIAS hardware in the lavatory." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					n: "2",
					title: "The three honesty chips",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-2 pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "we-have-a-record" }), " — you can open the source. A brochure, a registry page, a deck slide, a dated post. Say what it actually says."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "not-proven" }), " — you have a claim, a rumor, or a guess, and you cannot show the record. “I think” stays not-proven. Write that the person said it."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "people-disagree" }), " — two sourced stories do not match. Put both. Do not average them into a fake fact."] })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Incomplete beats fake-complete. If you do not know the station, say the station is not in the factsheet." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
					n: "3",
					title: "Where your information goes",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-2 pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/atlas/facts.json" }), " — one card per part. Fields: title, honesty, label, body. The label is the chip text a person reads."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/atlas/facts.ts" }),
								" — add the id to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "PART_MENU" }),
								" or the part will not appear in the list. Add a deck link in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "DECKS" }),
								" if you have a file in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "public/decks/" }),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/atlas/research.ts" }), " — one person, a list of claims. Each claim needs title, honesty, chip, body, source, href, and date. If the link does not open, do not call it a record."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/atlas/phases.ts" }), " — hangar steps, power notes, cabin strip, cousin table, named sites."] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/atlas/create-hangar.ts" }), " — the loft and the parts. Positions are meters from the nose. One unit on screen is 3.03 meters. Nose is −5, tail is +5."] })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					n: "4",
					title: "Add a cited claim",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-decimal space-y-2 pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Copy an existing claim in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/atlas/research.ts" }),
								"."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Paste the person’s words, or a short paraphrase that does not add a fact they did not say." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Put the real URL and the date of the post or document." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Pick the chip from what you can prove, not from what you hope." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open the Research tab and read it back. If a stranger cannot find the source, the chip is wrong." })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Ana Escobar and John Cullen are the pattern.",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "font-semibold text-teal underline",
							onClick: () => onResearch("escobar"),
							children: "Ana’s page"
						}),
						" ",
						"and",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "font-semibold text-teal underline",
							onClick: () => onResearch("cullen"),
							children: "John’s page"
						}),
						" ",
						"only keep posts about this airframe, next to the FAA lines and the brochure."
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					n: "5",
					title: "Add a part to the model",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
						className: "list-decimal space-y-2 pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Add the card in ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "facts.json" }),
								". Say what is published and what is a block."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Add the id to ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "PART_MENU" }),
								" with a group: Airframe, Monument, Wet, Skin, Neighbor, or Conversion."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"In ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "cabinParts()" }),
								" add a solid: ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "factId" }),
								", ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "kind" }),
								" (box, cyl, sphere, nacelle), size in model units, ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "at" }),
								" from ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "xOf(metersFromNose)" }),
								", and an explode offset. Up is +Y for monuments. Down is −Y for wet systems and skin. Aft is +X."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
								"Set ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "conversion: true" }),
								" if it is not stock. The canoe is the pattern. It stays invisible until Conversion is on."
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Click the part. The card must match the mesh. If two stories disagree, the chip says people-disagree. It does not pick a winner in the geometry." })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The shell is lofted to the published length, span, and tail height. Sweep, window pitch, flap marks, and interior blocks are schematic. Do not type a sweep angle into a card unless the factsheet states it. This brochure does not." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					n: "6",
					title: "Add a phase or a page",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Hangar, Power, Cabin, Cousins, and Sites read arrays in ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "phases.ts" }),
						". Add a card there before you add a new tab. A new person is a key in ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "RESEARCHERS" }),
						" plus a button in the Research row. A new route file under ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "src/routes/" }),
						" is only needed if you want a direct link. The in-app tab is enough for a sitting."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Decks already in ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "public/decks/" }),
						" are the source packets. Link them from ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "DECKS" }),
						". Do not paste a classified figure. Do not turn the Sites page into a map of bases."
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
					n: "7",
					title: "Check it before you call it done",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "list-disc space-y-2 pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Stock hides the canoe. Conversion shows it, dashed, and the card says the shape is not a payload." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Under the belly, the camera is below the airplane. The waste panel card still does not name a program." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Every new card has a chip. Every claim that cites someone has a link that opens." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Phone width still scrolls. Buttons stay tall enough to hit. No live tail tracker." })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Then keep going. The open list is still the production floor plan, tank delete as a fleet standard, a drone bay, ALIAS as its own kit, and Falcon as its own file. Leave them off the model until you have a record." })]
				})
			]
		})
	});
}
function Section({ n, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "rounded-xl border border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "font-condensed text-xs tracking-widest text-teal",
				children: ["STEP ", n]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-1 text-lg font-semibold",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 space-y-3 text-sm leading-relaxed text-slate",
				children
			})
		]
	});
}
var AIRFRAME_RECORD = [
	{
		id: "brochure",
		title: "Published exterior",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "Bombardier’s May 2025 Global 6500 brochure: length 99 ft 5 in (30.3 m), wingspan 94 ft (28.7 m), height 25 ft 6 in (7.8 m), cabin 43 ft 3 in by 7 ft 11 in by 6 ft 2 in. Cabin length is cockpit divider to the aft cabin, not including baggage. Two Rolls-Royce Pearl 15 engines.",
		source: "Bombardier Global 6500 brochure, May 2025",
		href: "https://bombardier.com/sites/default/files/2025-05/Global-6500-brochure-May2025.pdf",
		date: "May 2025"
	},
	{
		id: "n1098l",
		title: "N1098L registry line",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "FAA registry: N1098L, Bombardier BD-700-1A10, serial 60098, manufacturer year 2023, status valid. Registrant LASAI Aviation II LLC, Manassas, Virginia. Engine line ROLLS DEU BR700-710D521. Certificate issued 15 May 2023. The FAA says this record is not the current configuration.",
		source: "FAA N-number inquiry, N1098L",
		href: "https://registry.faa.gov/aircraftinquiry/Search/NNumberResult?NNumberTxt=1098L",
		date: "Registry, checked 25 Sep 2026"
	},
	{
		id: "n2100l",
		title: "N2100L registry line",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "FAA registry: N2100L, Bombardier BD-700-1A10, serial 60100, manufacturer year 2023, status valid. Same registrant, LASAI Aviation II LLC, Manassas, Virginia. Same engine line, BR700-710D521. Certificate issued 10 Jul 2023. Again, not a mission-equipment list.",
		source: "FAA N-number inquiry, N2100L",
		href: "https://registry.faa.gov/aircraftinquiry/Search/NNumberResult?NNumberTxt=2100L",
		date: "Registry, checked 25 Sep 2026"
	},
	{
		id: "me11b",
		title: "ME-11B is a reported designation",
		honesty: "we-have-a-record",
		chip: "WE-HAVE-A-RECORD",
		body: "The War Zone reported on 27 Mar 2025 that an Army PEO Aviation spokesperson confirmed the designation ME-11B for the HADES aircraft, based on modified Global 6500 jets. That is a program report. It is not a drawing of these two tails, and it is not a reason to retitle the service panel.",
		source: "The War Zone, ME-11B designation",
		href: "https://www.twz.com/air/me-11b-official-designation-of-armys-new-intelligence-gathering-business-jets",
		date: "27 Mar 2025"
	},
	{
		id: "pylons",
		title: "Launched drones are a reported plan",
		honesty: "people-disagree",
		chip: "PEOPLE-DISAGREE",
		body: "The War Zone reported on 18 Apr 2026 that the Army plans to launch long-range drones from ME-11B jets, including underwing pylons. That is a plan in the press, not a bay on the stock jet in this model. This atlas does not draw a drone bay.",
		source: "The War Zone, air-launched drones",
		href: "https://www.twz.com/air/air-launched-drones-key-to-keeping-new-army-surveillance-jets-out-of-harms-way",
		date: "18 Apr 2026"
	}
];
var RESEARCHERS = {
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
				date: "18 Sep 2026"
			},
			{
				id: "plan",
				title: "Her reading of a flight plan",
				honesty: "not-proven",
				chip: "NOT-PROVEN",
				body: "On 3 Sep 2026 she wrote that a missed approach would have required a flight plan to St. George, and that the plan was filed to El Paso the whole time. This page did not pull that plan. Her reading stays her post.",
				source: "Ana Escobar on X, 3 Sep 2026",
				href: "https://x.com/AnaEscobarShow/status/2095539380215791716",
				date: "3 Sep 2026"
			},
			{
				id: "keys",
				title: "A question, not a finding",
				honesty: "not-proven",
				chip: "NOT-PROVEN",
				body: "On 13 Sep 2026 she asked, “Who had the keys to the HADES jet?” The post does not name a person, a tail, or a lock. It is not an answer.",
				source: "Ana Escobar on X, 13 Sep 2026",
				href: "https://x.com/AnaEscobarShow/status/2099206418045997387",
				date: "13 Sep 2026"
			},
			{
				id: "srs",
				title: "Savannah River overflights",
				honesty: "not-proven",
				chip: "NOT-PROVEN",
				body: "On 24 Aug 2026 she wrote that an Israeli HADES jet flew over the Savannah River Site twice. This atlas has not checked that track. It is not drawn on the model.",
				source: "Ana Escobar on X, 24 Aug 2026",
				href: "https://x.com/AnaEscobarShow/status/2092017271564890235",
				date: "24 Aug 2026"
			}
		]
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
				date: "18 Sep 2026"
			},
			{
				id: "longview",
				title: "A location, as of that post",
				honesty: "not-proven",
				chip: "NOT-PROVEN",
				body: "In the same 18 Sep 2026 post he said both aircraft had flown from Biggs Army Airfield to East Texas Regional (Longview) in early September and had sat there about two weeks. That is his report of a public track on that date. This atlas does not update it, and it is not a map.",
				source: "John Cullen on X, 18 Sep 2026",
				href: "https://x.com/I_Am_JohnCullen/status/2100993411826302981",
				date: "18 Sep 2026"
			},
			{
				id: "drones",
				title: "Launch and recover",
				honesty: "not-proven",
				chip: "NOT-PROVEN",
				body: "On 25 Sep 2026 he wrote that a HADES Global 6500 can launch and possibly recover drones. He also tied that airframe to a killing. The killing conclusion is not a record this atlas holds. The launch claim is not proven for N1098L or N2100L. The separate press report of a future underwing launch plan is on the record list above, and it is still not drawn.",
				source: "John Cullen on X, 25 Sep 2026",
				href: "https://x.com/I_Am_JohnCullen/status/2103289904713343055",
				date: "25 Sep 2026"
			}
		]
	}
};
function ResearcherView({ id }) {
	const person = RESEARCHERS[id];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
		className: "min-h-0 flex-1 overflow-y-auto px-4 py-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-3xl flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "rounded-xl border border-line bg-card p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-condensed text-xs tracking-widest text-teal",
							children: "AIRFRAME RESEARCH · NOT A TAIL TRACKER"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-2 text-2xl font-semibold",
							children: person.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-semibold text-teal",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: person.profile,
								target: "_blank",
								rel: "noreferrer",
								children: person.handle
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-slate",
							children: person.lede
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "flex flex-col gap-3",
					"aria-label": "Their posts",
					children: person.claims.map((claim) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitedCard, { ...claim }, claim.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "flex flex-col gap-3",
					"aria-label": "Record beside the posts",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-condensed text-xs tracking-widest text-teal",
						children: "RECORD BESIDE THE POSTS"
					}), AIRFRAME_RECORD.map((claim) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CitedCard, { ...claim }, claim.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "pb-6 text-xs leading-relaxed text-slate",
					children: "The service panel on the model is still a service panel. A missing door does not name a program. No drone bay is drawn."
				})
			]
		})
	});
}
var PHASES = [
	{
		id: "hangar",
		label: "Hangar"
	},
	{
		id: "power",
		label: "Power"
	},
	{
		id: "cabin",
		label: "Cabin"
	},
	{
		id: "cousins",
		label: "Cousins"
	},
	{
		id: "sites",
		label: "Sites"
	}
];
var RESEARCH = [{
	id: "escobar",
	label: "Ana Escobar"
}, {
	id: "cullen",
	label: "John Cullen"
}];
var CAMERAS = [
	{
		id: "orbit",
		label: "3/4",
		name: "Three-quarter view"
	},
	{
		id: "side",
		label: "Side",
		name: "Side view"
	},
	{
		id: "under",
		label: "Under",
		name: "Underside camera"
	}
];
function Chip({ fact, neutral }) {
	if (!fact) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-block rounded bg-teal px-2 py-1 font-condensed text-xs tracking-widest text-card",
		children: neutral ?? "SCHEMATIC"
	});
	const warn = fact.honesty !== "we-have-a-record";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-block rounded px-2 py-1 font-condensed text-xs tracking-widest text-card " + (warn ? "bg-warn" : "bg-rec"),
		children: fact.label
	});
}
function Dock({ explode, setExplode, conversion, setConversion, camera, setCamera, sliderReady }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "shrink-0 border-t border-line bg-card p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: "explode",
					className: "font-condensed text-xs tracking-widest text-teal",
					children: "EXPLODE"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-condensed text-sm text-slate",
					children: explode
				})]
			}),
			sliderReady ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				id: "explode",
				className: "explode",
				type: "range",
				min: 0,
				max: 100,
				value: explode,
				"aria-valuetext": `${explode} percent exploded`,
				onChange: (event) => setExplode(Number(event.target.value))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "explode",
				"aria-hidden": true
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: pill(!conversion),
					onClick: () => setConversion(false),
					"aria-pressed": !conversion,
					children: "Stock"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: pill(conversion),
					onClick: () => setConversion(true),
					"aria-pressed": conversion,
					children: "Conversion"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 grid grid-cols-3 gap-2",
				children: CAMERAS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: pill(camera === item.id),
					"aria-label": item.name,
					"aria-pressed": camera === item.id,
					onClick: () => setCamera(item.id),
					children: item.label
				}, item.id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm leading-snug text-slate",
				children: [
					conversion ? "Conversion on. The canoe is translucent and dashed. Shape is not a payload." : "Stock. Conversion meshes stay hidden.",
					" ",
					"Drag to orbit. Pinch to zoom."
				]
			})
		]
	});
}
function pill(on) {
	return "min-h-11 rounded-full border px-3 text-sm font-semibold " + (on ? "border-teal bg-teal text-card" : "border-line bg-card text-ink");
}
function AtlasApp({ initialRoom = "aft" }) {
	const [room, setRoom] = (0, import_react.useState)(initialRoom);
	const [explode, setExplode] = (0, import_react.useState)(55);
	const [conversion, setConversion] = (0, import_react.useState)(false);
	const [selectedId, setSelectedId] = (0, import_react.useState)(null);
	const [camera, setCamera] = (0, import_react.useState)("orbit");
	const [pdf, setPdf] = (0, import_react.useState)(null);
	const [sliderReady, setSliderReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setSliderReady(true), []);
	const frame = (0, import_react.useMemo)(() => ({
		explode,
		conversion,
		selectedId,
		camera,
		onSelect: setSelectedId
	}), [
		explode,
		conversion,
		selectedId,
		camera
	]);
	const fact = selectedId ? getFact(selectedId) : void 0;
	const roomBlurb = camera === "under" ? "Camera under the belly. Stock holes stay put. The canoe stays off until conversion is on." : "Published shell: 99 ft 5 in long, 94 ft span, aft engines, T-tail. Cabin lifts. Wet systems drop. The APU moves aft.";
	const phaseOn = PHASES.some((item) => item.id === room);
	const researchOn = RESEARCH.some((item) => item.id === room);
	function showOnModel(id, nextCamera) {
		setSelectedId(id);
		if (nextCamera) setCamera(nextCamera);
		setRoom("aft");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-dvh flex-col overflow-hidden bg-bg text-ink",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "flex items-baseline justify-between gap-3 bg-teal px-4 py-3 text-card",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-condensed text-xs tracking-widest",
					children: "OPS-ONLY ATLAS"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-condensed text-xs tracking-widest",
					children: "NOT A BLUEPRINT"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: "flex gap-2 overflow-x-auto border-b border-line bg-bone px-3 py-2",
				"aria-label": "Rooms",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						on: room === "enter",
						onClick: () => setRoom("enter"),
						label: "Enter",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "size-4",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						on: room === "aft",
						onClick: () => setRoom("aft"),
						label: "Aft section",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Box, {
							className: "size-4",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						on: phaseOn,
						onClick: () => setRoom("hangar"),
						label: "Phases",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, {
							className: "size-4",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						on: researchOn,
						onClick: () => setRoom("escobar"),
						label: "Research",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
							className: "size-4",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						on: room === "remix",
						onClick: () => setRoom("remix"),
						label: "Remix",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
							className: "size-4",
							"aria-hidden": true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
						on: room === "decks",
						onClick: () => setRoom("decks"),
						label: "Decks",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Library, {
							className: "size-4",
							"aria-hidden": true
						})
					})
				]
			}),
			phaseOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto border-b border-line bg-bg px-3 py-2",
				"aria-label": "Phases",
				children: PHASES.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
					on: room === item.id,
					onClick: () => setRoom(item.id),
					label: item.label
				}, item.id))
			}) : null,
			researchOn ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto border-b border-line bg-bg px-3 py-2",
				"aria-label": "Researchers",
				children: RESEARCH.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavButton, {
					on: room === item.id,
					onClick: () => setRoom(item.id),
					label: item.label
				}, item.id))
			}) : null,
			room === "enter" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Enter, {
				onOpen: () => setRoom("aft"),
				onRemix: () => setRoom("remix")
			}) : null,
			room === "decks" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Decks, {
				pdf,
				setPdf
			}) : null,
			room === "hangar" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HangarPhase, { onShow: showOnModel }) : null,
			room === "power" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PowerPhase, { onShow: showOnModel }) : null,
			room === "cabin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CabinPhase, { onShow: showOnModel }) : null,
			room === "cousins" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CousinsPhase, {}) : null,
			room === "sites" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SitesPhase, {}) : null,
			room === "escobar" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResearcherView, { id: "escobar" }) : null,
			room === "cullen" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResearcherView, { id: "cullen" }) : null,
			room === "remix" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RemixView, { onResearch: (id) => setRoom(id) }) : null,
			room === "aft" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-h-0 flex-1 flex-col md:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative h-72 w-full shrink-0 md:h-auto md:flex-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HangarScene, { frame })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-0 w-full flex-1 flex-col border-line md:w-96 md:flex-none md:border-l",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-h-0 flex-1 overflow-y-auto",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "border-b border-line bg-card px-4 py-4",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									fact,
									neutral: "SCHEMATIC"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "mt-2 text-xl font-semibold leading-tight",
									children: fact ? fact.title : "Aft section"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-slate",
									children: fact ? fact.body : roomBlurb
								}),
								selectedId === "canoe" && !conversion ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-warn",
									children: "Turn conversion on to see this mesh. It is not part of stock."
								}) : null,
								fact ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "mt-3 min-h-11 text-sm font-semibold text-teal",
									onClick: () => setSelectedId(null),
									children: "Release part"
								}) : null
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-2 bg-bg px-4 py-3",
							children: PART_MENU.map((item) => {
								const itemFact = getFact(item.id);
								const on = selectedId === item.id;
								const hidden = item.id === "canoe" && !conversion;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									"aria-pressed": on,
									onClick: () => setSelectedId(item.id),
									className: "min-h-11 rounded-lg border px-3 py-2 text-left " + (on ? "border-teal bg-wash" : "border-line bg-card"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-condensed text-xs tracking-widest text-teal",
										children: item.group
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "block text-sm font-semibold",
										children: [itemFact?.title, hidden ? " — off" : ""]
									})]
								}, item.id);
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dock, {
						explode,
						setExplode,
						conversion,
						setConversion: (on) => {
							setConversion(on);
							if (!on && selectedId === "canoe") setSelectedId(null);
						},
						camera,
						setCamera,
						sliderReady
					})]
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "border-t border-line px-4 py-3 text-xs leading-relaxed text-slate",
				children: "A missing door does not name a program. Mockup is not production. Shape is not a payload."
			})
		]
	});
}
function NavButton({ on, onClick, label, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		"aria-current": on ? "page" : void 0,
		className: "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold " + (on ? "border-teal bg-teal text-card" : "border-line bg-card text-ink"),
		children: [icon, label]
	});
}
function Enter({ onOpen, onRemix }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col gap-4 overflow-y-auto px-4 py-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-card p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { neutral: "OPS-ONLY" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { neutral: "FIRST SLICE" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-2xl font-semibold",
						children: "Global 6500 conversion atlas"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 leading-relaxed text-slate",
						children: "Stock shell, lofted to the published length, span, and tail height. Phases walk the hangar, power, cabin, cousins, and named sites. Research keeps posted claims next to the registry. Remix explains how to add your own sources."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-full bg-teal px-5 font-semibold text-card",
							onClick: onOpen,
							children: "Open the aft section"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-full border border-line bg-card px-5 font-semibold",
							onClick: onRemix,
							children: "How to remix"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "Lock"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Schematic solids. Not a type drawing. Not a payload." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Every card is we-have-a-record, not-proven, or people-disagree. Research pages are where those chips sit on someone else’s posts." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Do not auto-tag a tail. Do not draw a drone bay as fact. Do not put ALIAS hardware in the lavatory." })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-semibold",
					children: "Still open — not drawn"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-3 flex flex-col gap-2",
					children: STILL_OPEN.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-2 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, { fact: {
							title: item,
							honesty: "not-proven",
							label: "NOT-PROVEN",
							body: ""
						} }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
					}, item))
				})]
			})
		]
	});
}
function Decks({ pdf, setPdf }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col gap-3 overflow-y-auto px-4 py-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-card p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-2xl font-semibold",
					children: "Deck library"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-slate",
					children: "Source briefings. Opening one does not make it a blueprint. Slides download. The overview PDF opens here."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "flex flex-col gap-2",
				children: DECKS.map((deck) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: deck.pdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setPdf(pdf === deck.href ? null : deck.href),
					className: "min-h-11 w-full rounded-lg border border-line bg-card px-3 py-3 text-left",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold",
						children: deck.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-slate",
						children: deck.detail
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: deck.href,
					download: true,
					className: "block min-h-11 rounded-lg border border-line bg-card px-3 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block font-semibold",
						children: deck.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-sm text-slate",
						children: deck.detail
					})]
				}) }, deck.href))
			}),
			pdf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
				title: "Overview PDF",
				src: pdf,
				className: "h-96 w-full rounded-xl border border-line bg-card"
			}) : null
		]
	});
}
//#endregion
export { AtlasApp as t };

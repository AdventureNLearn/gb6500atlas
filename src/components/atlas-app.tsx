import { useEffect, useMemo, useState, type ReactNode } from "react";
import { BookOpen, Library, Lock, Box, Wrench } from "lucide-react";
import {
  DECKS,
  PART_MENU,
  STILL_OPEN,
  getFact,
  type CameraPreset,
  type Fact,
  type HangarFrame,
} from "@/atlas/facts";
import { deckSlides } from "@/atlas/deck-slides";
import { HangarScene } from "@/components/hangar-scene";
import { CabinPhase, CousinsPhase, HangarPhase, PowerPhase, SitesPhase } from "@/components/phase-views";
import { RemixView } from "@/components/remix-view";
import { ResearcherView } from "@/components/researcher-view";

type Room =
  | "enter"
  | "aft"
  | "hangar"
  | "power"
  | "cabin"
  | "cousins"
  | "sites"
  | "decks"
  | "escobar"
  | "cullen"
  | "remix";

const PHASES: { id: Room; label: string }[] = [
  { id: "hangar", label: "Hangar" },
  { id: "power", label: "Power" },
  { id: "cabin", label: "Cabin" },
  { id: "cousins", label: "Cousins" },
  { id: "sites", label: "Sites" },
];

const RESEARCH: { id: Room; label: string }[] = [
  { id: "escobar", label: "Ana Escobar" },
  { id: "cullen", label: "John Cullen" },
];

const CAMERAS: { id: CameraPreset; label: string; name: string }[] = [
  { id: "orbit", label: "3/4", name: "Three-quarter view" },
  { id: "side", label: "Side", name: "Side view" },
  { id: "under", label: "Under", name: "Underside camera" },
];

function Chip({ fact, neutral }: { fact?: Fact; neutral?: string }) {
  if (!fact) {
    return (
      <span className="inline-block rounded bg-teal px-2 py-1 font-condensed text-xs tracking-widest text-card">
        {neutral ?? "SCHEMATIC"}
      </span>
    );
  }
  const warn = fact.honesty !== "we-have-a-record";
  return (
    <span
      className={
        "inline-block rounded px-2 py-1 font-condensed text-xs tracking-widest text-card " +
        (warn ? "bg-warn" : "bg-rec")
      }
    >
      {fact.label}
    </span>
  );
}

function Dock({
  explode,
  setExplode,
  conversion,
  setConversion,
  camera,
  setCamera,
  sliderReady,
}: {
  explode: number;
  setExplode: (n: number) => void;
  conversion: boolean;
  setConversion: (on: boolean) => void;
  camera: CameraPreset;
  setCamera: (c: CameraPreset) => void;
  sliderReady: boolean;
}) {
  return (
    <div className="shrink-0 border-t border-line bg-card p-4">
      <div className="flex items-baseline justify-between">
        <label htmlFor="explode" className="font-condensed text-xs tracking-widest text-teal">
          EXPLODE
        </label>
        <span className="font-condensed text-sm text-slate">{explode}</span>
      </div>
      {sliderReady ? (
        <input
          id="explode"
          className="explode"
          type="range"
          min={0}
          max={100}
          value={explode}
          aria-valuetext={`${explode} percent exploded`}
          onChange={(event) => setExplode(Number(event.target.value))}
        />
      ) : (
        <div className="explode" aria-hidden />
      )}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          className={pill(!conversion)}
          onClick={() => setConversion(false)}
          aria-pressed={!conversion}
        >
          Stock
        </button>
        <button
          type="button"
          className={pill(conversion)}
          onClick={() => setConversion(true)}
          aria-pressed={conversion}
        >
          Conversion
        </button>
      </div>
      <div className="mt-2 grid grid-cols-3 gap-2">
        {CAMERAS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={pill(camera === item.id)}
            aria-label={item.name}
            aria-pressed={camera === item.id}
            onClick={() => setCamera(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="mt-3 text-sm leading-snug text-slate">
        {conversion
          ? "Conversion on. The canoe is translucent and dashed. Shape is not a payload."
          : "Stock. Conversion meshes stay hidden."}{" "}
        Drag to orbit. Pinch to zoom.
      </p>
    </div>
  );
}

function pill(on: boolean) {
  return (
    "min-h-11 rounded-full border px-3 text-sm font-semibold " +
    (on ? "border-teal bg-teal text-card" : "border-line bg-card text-ink")
  );
}

export function AtlasApp({ initialRoom = "aft" }: { initialRoom?: Room }) {
  const [room, setRoom] = useState<Room>(initialRoom);
  const [explode, setExplode] = useState(55);
  const [conversion, setConversion] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [camera, setCamera] = useState<CameraPreset>("orbit");
  const [openDeck, setOpenDeck] = useState<string | null>(null);
  const [sliderReady, setSliderReady] = useState(false);
  useEffect(() => setSliderReady(true), []);

  const frame = useMemo<HangarFrame>(
    () => ({
      explode,
      conversion,
      selectedId,
      camera,
      onSelect: setSelectedId,
    }),
    [explode, conversion, selectedId, camera],
  );

  const fact = selectedId ? getFact(selectedId) : undefined;
  const roomBlurb =
    camera === "under"
      ? "Camera under the belly. Stock holes stay put. The canoe stays off until conversion is on."
      : "Published shell: 99 ft 5 in long, 94 ft span, aft engines, T-tail. Cabin lifts. Wet systems drop. The APU moves aft.";
  const phaseOn = PHASES.some((item) => item.id === room);
  const researchOn = RESEARCH.some((item) => item.id === room);

  function showOnModel(id: string, nextCamera?: CameraPreset) {
    setSelectedId(id);
    if (nextCamera) setCamera(nextCamera);
    setRoom("aft");
  }

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-bg text-ink">
      <header className="flex items-baseline justify-between gap-3 bg-teal px-4 py-3 text-card">
        <p className="font-condensed text-xs tracking-widest">PUBLIC RESEARCH</p>
        <p className="font-condensed text-xs tracking-widest">NOT A BLUEPRINT</p>
      </header>
      <nav className="flex gap-2 overflow-x-auto border-b border-line bg-bone px-3 py-2" aria-label="Rooms">
        <NavButton on={room === "enter"} onClick={() => setRoom("enter")} label="Enter" icon={<Lock className="size-4" aria-hidden />} />
        <NavButton on={room === "aft"} onClick={() => setRoom("aft")} label="Aft section" icon={<Box className="size-4" aria-hidden />} />
        <NavButton on={phaseOn} onClick={() => setRoom("hangar")} label="Phases" icon={<Wrench className="size-4" aria-hidden />} />
        <NavButton on={researchOn} onClick={() => setRoom("escobar")} label="Research" icon={<BookOpen className="size-4" aria-hidden />} />
        <NavButton on={room === "remix"} onClick={() => setRoom("remix")} label="Remix" icon={<BookOpen className="size-4" aria-hidden />} />
        <NavButton on={room === "decks"} onClick={() => setRoom("decks")} label="Decks" icon={<Library className="size-4" aria-hidden />} />
      </nav>
      {phaseOn ? (
        <div className="flex gap-2 overflow-x-auto border-b border-line bg-bg px-3 py-2" aria-label="Phases">
          {PHASES.map((item) => (
            <NavButton key={item.id} on={room === item.id} onClick={() => setRoom(item.id)} label={item.label} />
          ))}
        </div>
      ) : null}
      {researchOn ? (
        <div className="flex gap-2 overflow-x-auto border-b border-line bg-bg px-3 py-2" aria-label="Researchers">
          {RESEARCH.map((item) => (
            <NavButton key={item.id} on={room === item.id} onClick={() => setRoom(item.id)} label={item.label} />
          ))}
        </div>
      ) : null}

      {room === "enter" ? <Enter onOpen={() => setRoom("aft")} onRemix={() => setRoom("remix")} /> : null}
      {room === "decks" ? <Decks openHref={openDeck} setOpenHref={setOpenDeck} /> : null}
      {room === "hangar" ? <HangarPhase onShow={showOnModel} /> : null}
      {room === "power" ? <PowerPhase onShow={showOnModel} /> : null}
      {room === "cabin" ? <CabinPhase onShow={showOnModel} /> : null}
      {room === "cousins" ? <CousinsPhase /> : null}
      {room === "sites" ? <SitesPhase /> : null}
      {room === "escobar" ? <ResearcherView id="escobar" /> : null}
      {room === "cullen" ? <ResearcherView id="cullen" /> : null}
      {room === "remix" ? <RemixView onResearch={(id) => setRoom(id)} /> : null}

      {room === "aft" ? (
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <div className="relative h-72 w-full shrink-0 md:h-auto md:flex-1">
            <HangarScene frame={frame} />
          </div>
          <div className="flex min-h-0 w-full flex-1 flex-col border-line md:w-96 md:flex-none md:border-l">
            <div className="min-h-0 flex-1 overflow-y-auto">
              <section className="border-b border-line bg-card px-4 py-4" aria-live="polite">
                <Chip fact={fact} neutral="SCHEMATIC" />
                <h1 className="mt-2 text-xl font-semibold leading-tight">{fact ? fact.title : "Aft section"}</h1>
                <p className="mt-2 text-sm leading-relaxed text-slate">{fact ? fact.body : roomBlurb}</p>
                {selectedId === "canoe" && !conversion ? (
                  <p className="mt-2 text-sm text-warn">Turn conversion on to see this mesh. It is not part of stock.</p>
                ) : null}
                {fact ? (
                  <button type="button" className="mt-3 min-h-11 text-sm font-semibold text-teal" onClick={() => setSelectedId(null)}>
                    Release part
                  </button>
                ) : null}
              </section>
              <div className="grid grid-cols-2 gap-2 bg-bg px-4 py-3">
                {PART_MENU.map((item) => {
                  const itemFact = getFact(item.id);
                  const on = selectedId === item.id;
                  const hidden = item.id === "canoe" && !conversion;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setSelectedId(item.id)}
                      className={
                        "min-h-11 rounded-lg border px-3 py-2 text-left " +
                        (on ? "border-teal bg-wash" : "border-line bg-card")
                      }
                    >
                      <span className="block font-condensed text-xs tracking-widest text-teal">{item.group}</span>
                      <span className="block text-sm font-semibold">
                        {itemFact?.title}
                        {hidden ? " — off" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
            <Dock
              explode={explode}
              setExplode={setExplode}
              conversion={conversion}
              setConversion={(on) => {
                setConversion(on);
                if (!on && selectedId === "canoe") setSelectedId(null);
              }}
              camera={camera}
              setCamera={setCamera}
              sliderReady={sliderReady}
            />
          </div>
        </div>
      ) : (
        <footer className="border-t border-line px-4 py-3 text-xs leading-relaxed text-slate">
          A missing door does not name a program. Mockup is not production. Shape is not a payload.
        </footer>
      )}
    </div>
  );
}

function NavButton({
  on,
  onClick,
  label,
  icon,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
  icon?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={on ? "page" : undefined}
      className={
        "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold " +
        (on ? "border-teal bg-teal text-card" : "border-line bg-card text-ink")
      }
    >
      {icon}
      {label}
    </button>
  );
}

function Enter({ onOpen, onRemix }: { onOpen: () => void; onRemix: () => void }) {
  return (
    <main className="mx-auto flex min-h-0 w-full max-w-3xl flex-1 flex-col gap-4 overflow-y-auto px-4 py-5">
      <div className="rounded-xl border border-line bg-card p-4">
        <div className="flex flex-wrap gap-2">
          <Chip neutral="PUBLIC RESEARCH" />
          <Chip neutral="OPEN SOURCE" />
        </div>
        <h1 className="mt-3 text-2xl font-semibold">Global 6500 conversion atlas</h1>
        <p className="mt-2 leading-relaxed text-slate">
          Public demonstration and research project. Open source for community development. All use cases are welcome.
        </p>
        <p className="mt-2 leading-relaxed text-slate">
          Stock shell, lofted to the published length, span, and tail height. Phases walk the hangar, power, cabin, cousins, and named sites. Research keeps posted claims next to the registry. Remix explains how to add your own sources.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" className="min-h-11 rounded-full bg-teal px-5 font-semibold text-card" onClick={onOpen}>
            Open the aft section
          </button>
          <button type="button" className="min-h-11 rounded-full border border-line bg-card px-5 font-semibold" onClick={onRemix}>
            How to remix
          </button>
        </div>
      </div>
      <div className="rounded-xl border border-line bg-card p-4">
        <h2 className="text-lg font-semibold">Lock</h2>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate">
          <li>Schematic solids. Not a type drawing. Not a payload.</li>
          <li>Every card is we-have-a-record, not-proven, or people-disagree. Research pages are where those chips sit on someone else’s posts.</li>
          <li>Do not auto-tag a tail. Do not draw a drone bay as fact. Do not put ALIAS hardware in the lavatory.</li>
        </ul>
      </div>
      <div className="rounded-xl border border-line bg-card p-4">
        <h2 className="text-lg font-semibold">Still open — not drawn</h2>
        <ul className="mt-3 flex flex-col gap-2">
          {STILL_OPEN.map((item) => (
            <li key={item} className="flex items-center gap-2 text-sm">
              <Chip fact={{ title: item, honesty: "not-proven", label: "NOT-PROVEN", body: "" }} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

function Decks({ openHref, setOpenHref }: { openHref: string | null; setOpenHref: (href: string | null) => void }) {
  const open = DECKS.find((deck) => deck.href === openHref) ?? null;
  return (
    <main className="flex min-h-0 flex-1 flex-col md:flex-row">
      <div className="flex max-h-64 min-h-0 w-full shrink-0 flex-col gap-2 overflow-y-auto border-b border-line px-4 py-4 md:max-h-none md:w-80 md:border-b-0 md:border-r">
        <h1 className="text-xl font-semibold">Deck library</h1>
        <p className="text-sm leading-relaxed text-slate">
          All eight briefings. Opening one does not make it a blueprint. The words stay the briefing’s words.
        </p>
        <ul className="flex flex-col gap-2">
          {DECKS.map((deck) => {
            const on = openHref === deck.href;
            return (
              <li key={deck.href}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setOpenHref(on ? null : deck.href)}
                  className={
                    "min-h-11 w-full rounded-lg border px-3 py-3 text-left " +
                    (on ? "border-teal bg-wash" : "border-line bg-card")
                  }
                >
                  <span className="block font-semibold">{deck.title}</span>
                  <span className="block text-sm text-slate">{deck.detail}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <section className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4">
        {open ? <DeckReader key={open.href} href={open.href} title={open.title} pdf={open.pdf} /> : (
          <p className="text-sm leading-relaxed text-slate">Pick a deck to read it here. You can still download the file.</p>
        )}
      </section>
    </main>
  );
}

function DeckReader({ href, title, pdf }: { href: string; title: string; pdf: boolean }) {
  const slides = deckSlides(href);
  const [index, setIndex] = useState(0);
  const total = slides?.length ?? 0;
  const lines = slides?.[index] ?? [];
  const heading = lines[0] ?? title;
  const body = lines.slice(1);

  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold">{title}</h2>
        <a href={href} download className="min-h-11 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold">
          Download
        </a>
      </div>
      {pdf ? (
        <iframe title={title} src={href} className="min-h-96 w-full flex-1 rounded-xl border border-line bg-card" />
      ) : slides ? (
        <>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              className="min-h-11 rounded-full border border-line bg-card px-4 text-sm font-semibold disabled:opacity-40"
              disabled={index === 0}
              onClick={() => setIndex((n) => Math.max(0, n - 1))}
            >
              Previous
            </button>
            <p className="font-condensed text-sm tracking-widest text-teal">
              {index + 1} of {total}
            </p>
            <button
              type="button"
              className="min-h-11 rounded-full border border-line bg-card px-4 text-sm font-semibold disabled:opacity-40"
              disabled={index >= total - 1}
              onClick={() => setIndex((n) => Math.min(total - 1, n + 1))}
            >
              Next
            </button>
          </div>
          <article className="rounded-xl border border-line bg-card p-4">
            <h3 className="text-xl font-semibold leading-tight">{heading}</h3>
            {body.map((line, i) =>
              line.length < 42 && line === line.toUpperCase() && !/[.!?]$/.test(line) ? (
                <p key={i} className="mt-3 font-condensed text-xs tracking-widest text-teal">
                  {line}
                </p>
              ) : (
                <p key={i} className="mt-1 text-sm leading-relaxed text-slate">
                  {line}
                </p>
              ),
            )}
          </article>
        </>
      ) : (
        <p className="text-sm text-slate">This file is linked, but the slides did not load.</p>
      )}
    </div>
  );
}

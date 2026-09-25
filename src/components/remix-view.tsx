import type { ReactNode } from "react";

export function RemixView({ onResearch }: { onResearch: (id: "escobar" | "cullen") => void }) {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 pb-8">
        <header className="rounded-xl border border-line bg-teal p-4 text-card">
          <p className="font-condensed text-sm tracking-widest">🐸 AMERICA FIRST BITCHES 🐸</p>
          <h1 className="mt-2 text-2xl font-semibold">Remix this atlas and keep building it</h1>
          <p className="mt-2 text-sm leading-relaxed">
            Copy the app, then add your own information the same way the cards already work. This project is open source for community development. All use cases are welcome. A sentence without a source does not get a green chip.
          </p>
        </header>

        <Section n="1" title="Make your own copy">
          <p>
            Use the Remix control on this app (the “Created with Grok” pill). That copies the project into your own workspace. Your copy is the one you edit. Leave the Grok mark alone. Hiding it is a project setting, not a code change.
          </p>
          <p>
            Stock is the default. Conversion parts stay hidden until someone turns Conversion on. The service panel never becomes a program name. Do not draw a drone bay as fact. Do not put ALIAS hardware in the lavatory.
          </p>
        </Section>

        <Section n="2" title="The three honesty chips">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>we-have-a-record</strong> — you can open the source. A brochure, a registry page, a deck slide, a dated post. Say what it actually says.
            </li>
            <li>
              <strong>not-proven</strong> — you have a claim, a rumor, or a guess, and you cannot show the record. “I think” stays not-proven. Write that the person said it.
            </li>
            <li>
              <strong>people-disagree</strong> — two sourced stories do not match. Put both. Do not average them into a fake fact.
            </li>
          </ul>
          <p>Incomplete beats fake-complete. If you do not know the station, say the station is not in the factsheet.</p>
        </Section>

        <Section n="3" title="Where your information goes">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <code>src/atlas/facts.json</code> — one card per part. Fields: title, honesty, label, body. The label is the chip text a person reads.
            </li>
            <li>
              <code>src/atlas/facts.ts</code> — add the id to <code>PART_MENU</code> or the part will not appear in the list. Add a deck link in <code>DECKS</code> if you have a file in <code>public/decks/</code>.
            </li>
            <li>
              <code>src/atlas/research.ts</code> — one person, a list of claims. Each claim needs title, honesty, chip, body, source, href, and date. If the link does not open, do not call it a record.
            </li>
            <li>
              <code>src/atlas/phases.ts</code> — hangar steps, power notes, cabin strip, cousin table, named sites.
            </li>
            <li>
              <code>src/atlas/create-hangar.ts</code> — the loft and the parts. Positions are meters from the nose. One unit on screen is 3.03 meters. Nose is −5, tail is +5.
            </li>
          </ul>
        </Section>

        <Section n="4" title="Add a cited claim">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Copy an existing claim in <code>src/atlas/research.ts</code>.</li>
            <li>Paste the person’s words, or a short paraphrase that does not add a fact they did not say.</li>
            <li>Put the real URL and the date of the post or document.</li>
            <li>Pick the chip from what you can prove, not from what you hope.</li>
            <li>Open the Research tab and read it back. If a stranger cannot find the source, the chip is wrong.</li>
          </ol>
          <p>
            Ana Escobar and John Cullen are the pattern.{" "}
            <button type="button" className="font-semibold text-teal underline" onClick={() => onResearch("escobar")}>
              Ana’s page
            </button>{" "}
            and{" "}
            <button type="button" className="font-semibold text-teal underline" onClick={() => onResearch("cullen")}>
              John’s page
            </button>{" "}
            only keep posts about this airframe, next to the FAA lines and the brochure.
          </p>
        </Section>

        <Section n="5" title="Add a part to the model">
          <ol className="list-decimal space-y-2 pl-5">
            <li>Add the card in <code>facts.json</code>. Say what is published and what is a block.</li>
            <li>Add the id to <code>PART_MENU</code> with a group: Airframe, Monument, Wet, Skin, Neighbor, or Conversion.</li>
            <li>
              In <code>cabinParts()</code> add a solid: <code>factId</code>, <code>kind</code> (box, cyl, sphere, nacelle), size in model units, <code>at</code> from <code>xOf(metersFromNose)</code>, and an explode offset. Up is +Y for monuments. Down is −Y for wet systems and skin. Aft is +X.
            </li>
            <li>
              Set <code>conversion: true</code> if it is not stock. The canoe is the pattern. It stays invisible until Conversion is on.
            </li>
            <li>Click the part. The card must match the mesh. If two stories disagree, the chip says people-disagree. It does not pick a winner in the geometry.</li>
          </ol>
          <p>
            The shell is lofted to the published length, span, and tail height. Sweep, window pitch, flap marks, and interior blocks are schematic. Do not type a sweep angle into a card unless the factsheet states it. This brochure does not.
          </p>
        </Section>

        <Section n="6" title="Add a phase or a page">
          <p>
            Hangar, Power, Cabin, Cousins, and Sites read arrays in <code>phases.ts</code>. Add a card there before you add a new tab. A new person is a key in <code>RESEARCHERS</code> plus a button in the Research row. A new route file under <code>src/routes/</code> is only needed if you want a direct link. The in-app tab is enough for a sitting.
          </p>
          <p>
            Decks already in <code>public/decks/</code> are the source packets. Link them from <code>DECKS</code>. Do not paste a classified figure. Do not turn the Sites page into a map of bases.
          </p>
        </Section>

        <Section n="7" title="Check it before you call it done">
          <ul className="list-disc space-y-2 pl-5">
            <li>Stock hides the canoe. Conversion shows it, dashed, and the card says the shape is not a payload.</li>
            <li>Under the belly, the camera is below the airplane. The waste panel card still does not name a program.</li>
            <li>Every new card has a chip. Every claim that cites someone has a link that opens.</li>
            <li>Phone width still scrolls. Buttons stay tall enough to hit. No live tail tracker.</li>
          </ul>
          <p>Then keep going. The open list is still the production floor plan, tank delete as a fleet standard, a drone bay, ALIAS as its own kit, and Falcon as its own file. Leave them off the model until you have a record.</p>
        </Section>
      </div>
    </main>
  );
}

function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-line bg-card p-4">
      <p className="font-condensed text-xs tracking-widest text-teal">STEP {n}</p>
      <h2 className="mt-1 text-lg font-semibold">{title}</h2>
      <div className="mt-2 space-y-3 text-sm leading-relaxed text-slate">{children}</div>
    </section>
  );
}

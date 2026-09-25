import type { ReactNode } from "react";
import type { CameraPreset } from "@/atlas/facts";
import { CABIN, COUSINS, HANGAR, POWER, SITES } from "@/atlas/phases";
import { CitedCard } from "@/components/cited-card";

type Show = (id: string, camera?: CameraPreset) => void;

export function HangarPhase({ onShow }: { onShow: Show }) {
  return (
    <PhaseShell
      kicker="HANGAR WALK"
      title="Outside first"
      lede="Six steps from the ATA 38 deck. The missing panel is visible before anyone opens a cabinet."
    >
      {HANGAR.map((card) => (
        <CitedCard
          key={card.title}
          title={card.title}
          honesty={card.honesty}
          chip={card.chip}
          body={card.body}
          action={
            card.showId
              ? { label: "Show on the model", onClick: () => onShow(card.showId as string, card.camera) }
              : undefined
          }
        />
      ))}
    </PhaseShell>
  );
}

export function PowerPhase({ onShow }: { onShow: Show }) {
  return (
    <PhaseShell
      kicker="POWER AND HEAT"
      title="Why the toilet job is never only the toilet"
      lede="Stock sources are real. The mission bus is published shop practice, drawn dashed, not installed on the stock model."
    >
      <div className="rounded-xl border border-dashed border-teal bg-wash p-4" aria-hidden>
        <p className="font-condensed text-xs tracking-widest text-teal">STOCK SOURCES</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-semibold">
          <div className="rounded-lg bg-card p-3">Generator</div>
          <div className="rounded-lg bg-card p-3">Generator</div>
          <div className="rounded-lg bg-card p-3">Generator</div>
          <div className="rounded-lg bg-card p-3">Generator</div>
        </div>
        <p className="mt-3 text-sm text-slate">APU in the tailcone, separate from those four.</p>
        <p className="mt-2 border border-dashed border-teal px-3 py-2 text-sm text-teal">
          Mission bus — not proven as installed. Not on the stock model.
        </p>
      </div>
      {POWER.map((card) => (
        <CitedCard
          key={card.title}
          title={card.title}
          honesty={card.honesty}
          chip={card.chip}
          body={card.body}
          action={card.showId ? { label: "Show on the model", onClick: () => onShow(card.showId as string) } : undefined}
        />
      ))}
    </PhaseShell>
  );
}

export function CabinPhase({ onShow }: { onShow: Show }) {
  return (
    <PhaseShell
      kicker="CABIN STRIP"
      title="What the shop inherits"
      lede="Forward to aft on a stock VIP completion. Highlighted aft blocks are the conversion fight. A mockup is not production."
    >
      {CABIN.map((card) => (
        <CitedCard
          key={card.title}
          title={card.title}
          honesty={card.honesty}
          chip={card.chip}
          body={card.body}
          action={card.showId ? { label: "Show on the model", onClick: () => onShow(card.showId as string) } : undefined}
        />
      ))}
    </PhaseShell>
  );
}

export function CousinsPhase() {
  return (
    <PhaseShell
      kicker="COUSINS"
      title="Same verb, different metal"
      lede="Civil survey airplanes and a Global 6500 both get called mapping. They are not the same tool. A King Air is not a spy jet because it has a camera port."
    >
      <div className="overflow-x-auto rounded-xl border border-line bg-card">
        <table className="w-full min-w-[36rem] text-left text-sm">
          <thead className="bg-bone font-condensed text-xs tracking-widest text-teal">
            <tr>
              <th className="px-3 py-3">Need</th>
              <th className="px-3 py-3">Civil survey</th>
              <th className="px-3 py-3">Global-class</th>
            </tr>
          </thead>
          <tbody>
            {COUSINS.map((row) => (
              <tr key={row.need} className="border-t border-line">
                <th className="px-3 py-3 font-semibold">{row.need}</th>
                <td className="px-3 py-3 text-slate">{row.civil}</td>
                <td className="px-3 py-3 text-slate">{row.global}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CitedCard
        title="Not the same airplane"
        honesty="we-have-a-record"
        chip="WE-HAVE-A-RECORD"
        body="King Air, Caravan, and PC-12 are the civil workhorses for LiDAR and cameras. The Global 6500 is a high, fast, long-endurance cabin. Do not draw a survey port on this model and call it a program."
      />
    </PhaseShell>
  );
}

export function SitesPhase() {
  return (
    <PhaseShell
      kicker="SITES"
      title="Named public ramps only"
      lede="Where metal is touched, from public delivery and integration reporting. Not a basing map. Not a target list."
    >
      {SITES.map((card) => (
        <CitedCard key={card.title} title={card.title} honesty={card.honesty} chip={card.chip} body={card.body} />
      ))}
    </PhaseShell>
  );
}

function PhaseShell({
  kicker,
  title,
  lede,
  children,
}: {
  kicker: string;
  title: string;
  lede: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <header>
          <p className="font-condensed text-xs tracking-widest text-teal">{kicker}</p>
          <h1 className="mt-1 text-2xl font-semibold">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate">{lede}</p>
        </header>
        {children}
      </div>
    </main>
  );
}

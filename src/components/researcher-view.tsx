import { AIRFRAME_RECORD, RESEARCHERS, type Researcher } from "@/atlas/research";
import { CitedCard } from "@/components/cited-card";

export function ResearcherView({ id }: { id: Researcher["id"] }) {
  const person = RESEARCHERS[id];
  return (
    <main className="min-h-0 flex-1 overflow-y-auto px-4 py-5">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4">
        <header className="rounded-xl border border-line bg-card p-4">
          <p className="font-condensed text-xs tracking-widest text-teal">AIRFRAME RESEARCH · NOT A TAIL TRACKER</p>
          <h1 className="mt-2 text-2xl font-semibold">{person.name}</h1>
          <p className="mt-1 text-sm font-semibold text-teal">
            <a href={person.profile} target="_blank" rel="noreferrer">
              {person.handle}
            </a>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate">{person.lede}</p>
        </header>
        <section className="flex flex-col gap-3" aria-label="Their posts">
          {person.claims.map((claim) => (
            <CitedCard key={claim.id} {...claim} />
          ))}
        </section>
        <section className="flex flex-col gap-3" aria-label="Record beside the posts">
          <h2 className="font-condensed text-xs tracking-widest text-teal">RECORD BESIDE THE POSTS</h2>
          {AIRFRAME_RECORD.map((claim) => (
            <CitedCard key={claim.id} {...claim} />
          ))}
        </section>
        <p className="pb-6 text-xs leading-relaxed text-slate">
          The service panel on the model is still a service panel. A missing door does not name a program. No drone bay is drawn.
        </p>
      </div>
    </main>
  );
}

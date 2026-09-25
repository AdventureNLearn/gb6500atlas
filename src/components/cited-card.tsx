import type { Honesty } from "@/atlas/facts";

export function CitedCard({
  title,
  honesty,
  chip,
  body,
  source,
  href,
  date,
  action,
}: {
  title: string;
  honesty: Honesty;
  chip: string;
  body: string;
  source?: string;
  href?: string;
  date?: string;
  action?: { label: string; onClick: () => void };
}) {
  const warn = honesty !== "we-have-a-record";
  return (
    <article className="rounded-xl border border-line bg-card p-4">
      <span
        className={
          "inline-block rounded px-2 py-1 font-condensed text-xs tracking-widest text-card " +
          (warn ? "bg-warn" : "bg-rec")
        }
      >
        {chip}
      </span>
      <h2 className="mt-2 text-lg font-semibold leading-tight">{title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-slate">{body}</p>
      {source && href ? (
        <p className="mt-3 text-sm">
          <a className="font-semibold text-teal underline" href={href} target="_blank" rel="noreferrer">
            {source}
          </a>
          {date ? <span className="text-slate"> · {date}</span> : null}
        </p>
      ) : null}
      {action ? (
        <button type="button" className="mt-3 min-h-11 text-sm font-semibold text-teal" onClick={action.onClick}>
          {action.label}
        </button>
      ) : null}
    </article>
  );
}

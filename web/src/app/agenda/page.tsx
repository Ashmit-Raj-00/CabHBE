import type { Metadata } from "next";
import { PageHero, Section } from "@/components/Section";
import { DownloadIcon } from "@/components/icons";
import { DayStatusTag } from "@/components/LiveStatus";
import { agenda, agendaPdf, speakersPoster, type AgendaSlot } from "@/content";

export const metadata: Metadata = {
  title: "Agenda — CABHBE-26",
  description: "Day-by-day programme for CABHBE-26, 6–8 December 2026, GIET University, Gunupur.",
};

const kindChip: Record<AgendaSlot["kind"], string> = {
  ceremony: "bg-red text-white",
  plenary: "bg-red text-white",
  keynote: "bg-red-tint text-red",
  session: "bg-ink text-white",
  paper: "bg-wash text-ink-mid border border-border",
  startup: "bg-wash text-ink-mid border border-border",
  break: "",
  event: "",
};

function Slot({ slot, compact = false }: { slot: AgendaSlot; compact?: boolean }) {
  if (slot.kind === "break") {
    return (
      <li className="flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-xl bg-wash px-4 py-2.5 text-sm">
        <span className="font-semibold tabular-nums text-ink-soft">{slot.time}</span>
        <span className="font-semibold text-ink-mid">{slot.title}</span>
      </li>
    );
  }

  const isSession = slot.kind === "session";
  return (
    <li
      className={`grid gap-x-5 gap-y-1.5 rounded-2xl border bg-white p-4 sm:p-5 break-inside-avoid ${
        compact ? "" : "md:grid-cols-[11rem_1fr]"
      } ${isSession ? "border-ink/15 border-l-4 border-l-red" : "border-border"}`}
    >
      <div className="text-sm font-semibold tabular-nums text-ink-soft">{slot.time}</div>
      <div className="min-w-0">
        {slot.label && (
          <span
            className={`mb-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${kindChip[slot.kind]}`}
          >
            {slot.label}
          </span>
        )}
        <div className={`font-bold leading-snug text-ink ${isSession ? "text-lg" : "text-base sm:text-[17px]"}`}>
          {slot.title}
        </div>
        {slot.who && <div className="mt-0.5 text-sm text-ink-mid">{slot.who}</div>}
        {slot.talk && (
          <p className="mt-2 text-[15px] italic leading-relaxed text-ink">“{slot.talk}”</p>
        )}
        {slot.lines && (
          <ul className="mt-2 space-y-1 text-sm leading-relaxed text-ink-mid">
            {slot.lines.map((line) => (
              <li key={line} className="flex gap-2">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-red" aria-hidden />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

function DownloadLink({ href, label, sub }: { href: string; label: string; sub: string }) {
  return (
    <a
      href={href}
      download
      className="flex items-center gap-3 rounded-2xl border border-border bg-white p-4 transition-colors hover:border-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red"
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-tint text-red">
        <DownloadIcon size={22} />
      </span>
      <span>
        <span className="block font-bold text-ink">{label}</span>
        <span className="block text-sm text-ink-soft">{sub}</span>
      </span>
    </a>
  );
}

export default function AgendaPage() {
  return (
    <>
      <PageHero
        eyebrow="Programme"
        title="Conference Agenda"
        subtitle="Three days of plenary lectures, keynotes, paper and startup presentations, a tribal village visit and networking — 6 to 8 December 2026 at GIET University, Gunupur."
      />

      <Section className="pb-0 sm:pb-0">
        <div className="grid gap-4 sm:grid-cols-2 print:hidden">
          <DownloadLink href={agendaPdf} label="Download Agenda" sub="Full programme · PDF" />
          <DownloadLink href={speakersPoster} label="Download Speakers Poster" sub="Speakers & partners · JPG" />
        </div>

        <nav aria-label="Jump to day" className="mt-6 flex flex-wrap gap-2.5 print:hidden">
          {agenda.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              className="rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-red hover:text-red"
            >
              {d.day} <span className="font-normal text-ink-soft">· {d.date.split(", ")[1]}</span>
            </a>
          ))}
        </nav>
      </Section>

      {agenda.map((d, di) => {
        const before = d.parallel ? d.slots.slice(0, d.parallelAfter) : d.slots;
        const after = d.parallel ? d.slots.slice(d.parallelAfter) : [];
        return (
          <Section key={d.id} id={d.id} className="scroll-mt-24">
            <header className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
              <div>
                <div className="text-sm font-bold uppercase tracking-wider text-red">
                  {d.day}
                  <DayStatusTag dayIndex={di} />
                </div>
                <h2 className="font-heading text-[26px] leading-tight text-ink sm:text-[32px]">{d.date}</h2>
              </div>
              <p className="text-ink-mid">{d.theme}</p>
            </header>

            <ol className="space-y-3">
              {before.map((s, i) => (
                <Slot key={`${s.time}-${i}`} slot={s} />
              ))}
            </ol>

            {d.parallel && (
              <div className="mt-6">
                <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 rounded-2xl bg-red px-5 py-4 text-white">
                  <span className="font-semibold tabular-nums text-white/80">{d.parallel.time}</span>
                  <span className="text-lg font-bold">{d.parallel.title}</span>
                  <span className="flex flex-wrap gap-2 text-sm">
                    {d.parallel.sessions.map((p, i) => (
                      <a key={p.title} href={`#${d.id}-s${i + 1}`} className="rounded-full bg-white/15 px-3 py-0.5 hover:bg-white/25">
                        {p.title}
                      </a>
                    ))}
                  </span>
                </div>
                <div className="grid gap-6 xl:grid-cols-3">
                  {d.parallel.sessions.map((p, i) => (
                    <div key={p.title} id={`${d.id}-s${i + 1}`} className="scroll-mt-24">
                      <h3 className="mb-3 text-lg font-bold text-ink">{p.title}</h3>
                      <ol className="space-y-3">
                        {p.slots.map((s, j) => (
                          <Slot key={`${s.time}-${j}`} slot={s} compact />
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {after.length > 0 && (
              <ol className="mt-6 space-y-3">
                {after.map((s, i) => (
                  <Slot key={`${s.time}-${i}`} slot={s} />
                ))}
              </ol>
            )}
          </Section>
        );
      })}

      <Section className="pt-0 sm:pt-0 print:hidden">
        <p className="rounded-2xl border border-dashed border-border bg-wash p-5 text-center text-sm text-ink-mid">
          The programme may change slightly on the day. For the official version, download the agenda PDF above.
        </p>
      </Section>
    </>
  );
}

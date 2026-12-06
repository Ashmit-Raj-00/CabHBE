"use client";

import { useEventStatus } from "@/lib/eventStatus";

/** Days-to-go before the conference, a LIVE badge during it, "Concluded" after. */
export function CountdownBadge({ compact = false }: { compact?: boolean }) {
  const status = useEventStatus();
  const size = compact ? "h-[84px] w-24" : "h-24 w-[118px]";

  if (status.state === "live") {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1 rounded-2xl bg-red text-white shadow-[0_12px_28px_-12px_rgba(184,22,43,0.8)] ${size}`}
        aria-live="polite"
      >
        <span className="flex items-center gap-1.5 text-xl font-extrabold tracking-wider">
          <span className="live-dot" aria-hidden />
          LIVE
        </span>
        <span className="text-xs font-semibold text-white/90">
          Day {status.day} of {status.totalDays}
        </span>
      </div>
    );
  }

  if (status.state === "over") {
    return (
      <div className={`flex flex-col items-center justify-center rounded-2xl border-2 border-border bg-white ${size}`}>
        <div className="font-heading text-lg font-bold text-ink">Concluded</div>
        <div className="text-xs font-semibold text-ink-mid">Thank you!</div>
      </div>
    );
  }

  return (
    <div
      className={`animate-pulsy flex flex-col items-center justify-center rounded-2xl border-2 border-red bg-white ${size}`}
      aria-live="polite"
    >
      <div className={`font-heading font-bold text-red ${compact ? "text-3xl" : "text-4xl"}`}>
        {status.daysLeft}
      </div>
      <div className="text-xs font-semibold text-ink-mid">
        {status.daysLeft === 1 ? "Day To Go" : "Days To Go"}
      </div>
    </div>
  );
}

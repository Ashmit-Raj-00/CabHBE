"use client";

import Link from "next/link";
import { Button } from "./Button";
import { ArrowRightIcon } from "./icons";
import { agenda } from "@/content";
import { useEventStatus } from "@/lib/eventStatus";

/** Red strip above the header while the conference is running. */
export function LiveBanner() {
  const status = useEventStatus();
  if (status.state !== "live") return null;
  const today = agenda[status.day - 1];

  return (
    <div className="bg-red text-white print:hidden">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-sm sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-extrabold tracking-wider">
          <span className="live-dot" aria-hidden />
          LIVE NOW
        </span>
        <span className="font-semibold">
          CABHBE-26 is underway — Day {status.day} of {status.totalDays}
          {today && <span className="hidden font-normal text-white/85 sm:inline"> · {today.theme}</span>}
        </span>
        {today && (
          <Link
            href={`/agenda#${today.id}`}
            className="inline-flex items-center gap-1 font-bold underline underline-offset-4 hover:text-gold"
          >
            Today&apos;s agenda <ArrowRightIcon size={16} />
          </Link>
        )}
      </div>
    </div>
  );
}

/** The small line next to the status badge in the home page hero card. */
export function HeroStatusLabel() {
  const status = useEventStatus();
  if (status.state === "live") {
    return (
      <div className="flex items-center gap-1.5 text-sm font-bold text-red">
        <span className="live-dot" aria-hidden /> Happening now · Day {status.day}
      </div>
    );
  }
  return (
    <div className="text-sm font-semibold text-ink-soft">
      {status.state === "over" ? "Held on" : "Conference begins"}
    </div>
  );
}

/** Hero buttons: during the event the agenda comes first. */
export function HeroActions() {
  const status = useEventStatus();
  if (status.state === "live") {
    const today = agenda[status.day - 1];
    return (
      <>
        <Button href={`/agenda${today ? `#${today.id}` : ""}`} variant="cream">
          Today&apos;s Agenda <ArrowRightIcon size={20} />
        </Button>
        <Button href="/registration" variant="outline-light">
          Spot Registration
        </Button>
      </>
    );
  }
  if (status.state === "over") {
    return (
      <Button href="/agenda" variant="cream">
        View the Programme <ArrowRightIcon size={20} />
      </Button>
    );
  }
  return (
    <>
      <Button href="/registration" variant="cream">
        Register Now
      </Button>
      <Button href="/agenda" variant="outline-light">
        View Agenda <ArrowRightIcon size={20} />
      </Button>
    </>
  );
}

/** "Live · Today" / "Completed" tag beside a day heading on the Agenda page. */
export function DayStatusTag({ dayIndex }: { dayIndex: number }) {
  const status = useEventStatus();
  const n = dayIndex + 1;
  if ((status.state === "live" && n < status.day) || status.state === "over") {
    return (
      <span className="ml-2 rounded-full bg-wash px-2.5 py-0.5 align-middle text-xs font-bold uppercase tracking-wide text-ink-soft">
        Completed
      </span>
    );
  }
  if (status.state === "live" && n === status.day) {
    return (
      <span className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-red px-2.5 py-0.5 align-middle text-xs font-extrabold uppercase tracking-wider text-white">
        <span className="live-dot" aria-hidden /> Live · Today
      </span>
    );
  }
  return null;
}

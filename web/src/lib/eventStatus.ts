"use client";

import { useSyncExternalStore } from "react";
import { dates } from "@/content";

// Conference hours are counted in India time (IST, UTC+05:30), wherever the
// visitor is.
const IST = "+05:30";
const DAY = 86_400_000;
const start = Date.parse(`${dates.conferenceStart}T00:00:00${IST}`);
const end = Date.parse(`${dates.conferenceEnd}T23:59:59${IST}`);
export const totalDays = Math.round((end + 1000 - start) / DAY);

export type EventStatus =
  | { state: "upcoming"; daysLeft: number }
  | { state: "live"; day: number; totalDays: number }
  | { state: "over" };

/** A plain string so React can compare snapshots: "upcoming:3", "live:1", "over". */
function keyAt(t: number): string {
  if (t < start) return `upcoming:${Math.ceil((start - t) / DAY)}`;
  if (t <= end) return `live:${Math.floor((t - start) / DAY) + 1}`;
  return "over";
}

function parse(key: string): EventStatus {
  const [state, n] = key.split(":");
  if (state === "upcoming") return { state, daysLeft: Number(n) };
  if (state === "live") return { state, day: Number(n), totalDays };
  return { state: "over" };
}

const buildTime = Number(process.env.BUILD_TIME) || start;

function subscribe(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

/** Before, during or after the conference — re-checked every 30 seconds. */
export function useEventStatus(): EventStatus {
  const key = useSyncExternalStore(
    subscribe,
    () => keyAt(Date.now()),
    // Pre-rendered HTML uses the build time; the browser then updates it.
    () => keyAt(buildTime),
  );
  return parse(key);
}

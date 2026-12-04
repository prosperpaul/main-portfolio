"use client";

import { useEffect, useState } from "react";
import { FaClock, FaLocationDot } from "react-icons/fa6";

const TIME_ZONE = "Africa/Lagos";

function lagosNow() {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  const hour = Number(new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, hour: "numeric", hour12: false }).format(now));
  return { time, awake: hour >= 8 && hour < 22 };
}

export default function Availability() {
  // Null on the server so the first client render matches; filled in after mount.
  const [now, setNow] = useState<ReturnType<typeof lagosNow> | null>(null);

  useEffect(() => {
    setNow(lagosNow());
    const id = setInterval(() => setNow(lagosNow()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-2xl border border-line bg-card p-6 light:shadow-soft">
      <div className="mb-4 flex items-center gap-3">
        <span className="relative flex size-3">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60" />
          <span className="relative inline-flex size-3 rounded-full bg-green-500" />
        </span>
        <span className="font-semibold text-ink">Open to new projects</span>
      </div>

      <ul className="flex flex-col gap-3 text-sm text-ink-soft">
        <li className="flex items-center gap-3">
          <FaLocationDot className="shrink-0 text-accent" />
          Lagos, Nigeria · <span className="font-medium text-ink tabular-nums">{now?.time ?? "--:--"}</span> local time
        </li>
        <li className="flex items-center gap-3">
          <FaClock className="shrink-0 text-accent" />
          {now && !now.awake
            ? "It’s late in Lagos, so I’ll reply first thing in the morning."
            : "Usually replies within a few hours."}
        </li>
      </ul>
    </div>
  );
}

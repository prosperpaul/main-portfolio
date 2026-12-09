"use client";

import { useState, type ReactNode } from "react";
import type { SpeedResult } from "@/app/api/speed/route";
import BriefBuilder, { type BriefPrefill } from "./BriefBuilder";
import SpeedCheck from "./SpeedCheck";

/** Links the speed check to the brief: "Make my site faster" pre-fills the brief with the result. */
export default function ContactInteractive({ aside }: { aside: ReactNode }) {
  const [prefill, setPrefill] = useState<{ id: number; data: BriefPrefill }>({ id: 0, data: {} });

  const handleFix = (result: SpeedResult) => {
    setPrefill((p) => ({
      id: p.id + 1,
      data: {
        type: result.score >= 90 ? undefined : "Fix my slow site",
        message: `My site ${result.url} scored ${result.score}/100 on mobile in your speed check. I'd like to make it faster.`,
      },
    }));
    requestAnimationFrame(() =>
      document.getElementById("brief")?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  };

  return (
    <>
      <SpeedCheck onFix={handleFix} />
      <div className="grid items-start gap-8 md:grid-cols-[1fr_1.4fr] md:gap-10">
        <div className="flex min-w-0 flex-col gap-6">{aside}</div>
        {/* Re-mounts with the new pre-filled values whenever a speed result is sent over */}
        <BriefBuilder key={prefill.id} prefill={prefill.data} />
      </div>
    </>
  );
}

import React from "react";

export default function HUD({ score, best, round, lives, timeLeftMs }) {
  const pct = Math.max(0, Math.min(100, (timeLeftMs / 1200) * 100));

  return (
    <div className="w-full flex flex-wrap items-center justify-between gap-3 text-sm sm:text-base">
      <div className="flex items-center gap-3">
        <span className="px-3 py-1 rounded-full bg-slate-800/70 shadow glow ring-1 ring-slate-700">
          Score: <b>{score}</b>
        </span>
        <span className="px-3 py-1 rounded-full bg-slate-800/70 ring-1 ring-slate-700">
          Best: <b>{best}</b>
        </span>
        <span className="px-3 py-1 rounded-full bg-slate-800/70 ring-1 ring-slate-700">
          Round: <b>{round}</b>
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="px-3 py-1 rounded-full bg-slate-800/70 ring-1 ring-slate-700">
          Lives: <b>{lives}</b>
        </span>
      </div>
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden ring-1 ring-slate-700">
        <div
          className="h-full bg-sky-400 transition-[width]"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

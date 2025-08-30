import React from "react";

export default function Controls({ state, onStart, onPause, onResume, onRestart, onShowLeaderboard }) {
  const { isRunning, isPaused, isGameOver, isWin } = state;

  return (
    <div className="flex flex-wrap gap-2 items-center">
      {!isRunning && !isGameOver && !isWin && (
        <button onClick={onStart} className="px-4 py-2 rounded-2xl bg-sky-500 hover:bg-sky-400 active:scale-95 transition shadow-glow">
          Start
        </button>
      )}
      {isRunning && !isPaused && (
        <button onClick={onPause} className="px-4 py-2 rounded-2xl bg-amber-500 hover:bg-amber-400 active:scale-95 transition">
          Pause
        </button>
      )}
      {isRunning && isPaused && (
        <button onClick={onResume} className="px-4 py-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 active:scale-95 transition">
          Resume
        </button>
      )}
      {(isGameOver || isWin) && (
        <button onClick={onRestart} className="px-4 py-2 rounded-2xl bg-sky-500 hover:bg-sky-400 active:scale-95 transition">
          Restart
        </button>
      )}
      <button onClick={onShowLeaderboard} className="px-4 py-2 rounded-2xl bg-slate-800 hover:bg-slate-700 ring-1 ring-slate-600">
        Leaderboard
      </button>
    </div>
  );
}

import React, { useEffect, useState } from "react";

export default function Leaderboard({ onClose, best }) {
  const [rows, setRows] = useState([]);
  const [name, setName] = useState("You");

  useEffect(() => {
    fetch("/leaderboard.json")
      .then(r => r.json())
      .then(d => setRows(d))
      .catch(() => setRows([]));
  }, []);

  const addYourScore = () => {
    const updated = [...rows, { name: name || "You", score: best }]
      .sort((a, b) => b.score - a.score)
      .slice(0, 10);
    setRows(updated);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900 ring-1 ring-slate-700 shadow-xl p-4 sm:p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Leaderboard (mock)</h3>
          <button className="px-3 py-1 rounded-lg bg-slate-800 ring-1 ring-slate-700" onClick={onClose}>Close</button>
        </div>
        <div className="flex gap-2 items-center">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="flex-1 px-3 py-2 rounded-xl bg-slate-800 ring-1 ring-slate-700 outline-none"
          />
          <button className="px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400" onClick={addYourScore}>
            Add Best ({best})
          </button>
        </div>
        <div className="max-h-72 overflow-auto rounded-xl ring-1 ring-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800 sticky top-0">
              <tr>
                <th className="px-3 py-2">#</th>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Score</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={i} className="odd:bg-slate-900 even:bg-slate-800/60">
                  <td className="px-3 py-2">{i + 1}</td>
                  <td className="px-3 py-2">{r.name}</td>
                  <td className="px-3 py-2">{r.score}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-400">
          *This is a mock leaderboard using static JSON. For a real leaderboard, connect a backend or a serverless DB.
        </p>
      </div>
    </div>
  );
}

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence } from "framer-motion";
import HUD from "./components_HUD.jsx";
import Controls from "./components_Controls.jsx";
import TargetBubble from "./components_TargetBubble.jsx";
import Leaderboard from "./components_Leaderboard.jsx";
import { useLocalStorage } from "./hooks_useLocalStorage.js";

const ROUNDS_TO_WIN = 20;
const BASE_TIME_MS = 1200; // initial time to hit (ms)
const MIN_TIME_MS = 450; // fastest allowed
const BOARD_PADDING = 24; // px safe area from edges
const BUBBLE_MIN = 44; // px tap-friendly
const BUBBLE_MAX = 80;

export default function App() {
  const boardRef = useRef(null);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useLocalStorage("rbh_best", 0);
  const [lives, setLives] = useState(3);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  // current target
  const [target, setTarget] = useState(null); // { x, y, size, deadline }
  const [timeLeftMs, setTimeLeftMs] = useState(BASE_TIME_MS);

  const isGameOver = lives <= 0 && !isPaused;
  const isWin = round >= ROUNDS_TO_WIN && isRunning;

  const timeForRound = useMemo(() => {
    const t = Math.max(MIN_TIME_MS, BASE_TIME_MS - round * 35);
    return t;
  }, [round]);

  const pickRandomPos = useCallback(() => {
    const board = boardRef.current;
    if (!board) return { x: 100, y: 100, size: 60 };
    const rect = board.getBoundingClientRect();
    const size =
      Math.floor(Math.random() * (BUBBLE_MAX - BUBBLE_MIN + 1)) + BUBBLE_MIN;
    const maxX = rect.width - size - BOARD_PADDING;
    const maxY = rect.height - size - BOARD_PADDING;
    const x =
      Math.floor(Math.random() * (maxX - BOARD_PADDING + 1)) + BOARD_PADDING;
    const y =
      Math.floor(Math.random() * (maxY - BOARD_PADDING + 1)) + BOARD_PADDING;
    return { x, y, size };
  }, []);

  const spawnTarget = useCallback(
    (customDeadlineMs) => {
      const { x, y, size } = pickRandomPos();
      const deadline = Date.now() + (customDeadlineMs ?? timeForRound);
      setTarget({ x, y, size, deadline });
      setTimeLeftMs(customDeadlineMs ?? timeForRound);
    },
    [pickRandomPos, timeForRound]
  );

  const resetGame = useCallback(() => {
    setIsRunning(false);
    setIsPaused(false);
    setRound(0);
    setScore(0);
    setLives(3);
    setTarget(null);
    setTimeLeftMs(BASE_TIME_MS);
  }, []);

  const startGame = useCallback(() => {
    resetGame();
    setIsRunning(true);
    setTimeout(() => spawnTarget(), 0);
  }, [resetGame, spawnTarget]);

  // Pause/Resume logic keeps remaining time for current target
  const remainingRef = useRef(null);
  const pauseGame = useCallback(() => {
    if (!isRunning || isPaused) return;
    setIsPaused(true);
    if (target) {
      remainingRef.current = Math.max(0, target.deadline - Date.now());
    }
  }, [isRunning, isPaused, target]);

  const resumeGame = useCallback(() => {
    if (!isPaused) return;
    setIsPaused(false);
    if (remainingRef.current != null) {
      spawnTarget(remainingRef.current);
      remainingRef.current = null;
    }
  }, [isPaused, spawnTarget]);

  const restartGame = useCallback(() => {
    startGame();
  }, [startGame]);

  // Handle bubble hit
  const handleHit = useCallback(() => {
    if (!isRunning || isPaused || !target) return;
    const reactionBonus = Math.max(0, timeLeftMs);
    const gained = 100 + Math.floor(reactionBonus / 10); // reward quick taps
    setScore((s) => s + gained);
    setRound((r) => r + 1);
    spawnTarget();
  }, [isRunning, isPaused, target, timeLeftMs, spawnTarget]);

  // Timer loop via rAF for smooth progress bar
  useEffect(() => {
    if (!isRunning || isPaused || !target) return;
    let rafId;

    const tick = () => {
      const left = Math.max(0, target.deadline - Date.now());
      setTimeLeftMs(left);
      if (left <= 0) {
        // Missed target
        setLives((l) => l - 1);
        setRound((r) => r + 1);
        spawnTarget();
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [isRunning, isPaused, target, spawnTarget]);

  // Handle game over / win and best score
  useEffect(() => {
    if ((isGameOver || isWin) && score > best) {
      setBest(score);
    }
    if (isWin) {
      // stop spawning
      setIsRunning(false);
      setTarget(null);
    }
    if (isGameOver) {
      setIsRunning(false);
      setTarget(null);
    }
  }, [isGameOver, isWin, score, best, setBest]);

  const state = { isRunning, isPaused, isGameOver, isWin };

  return (
    <div className="h-full game-gradient noselect">
      <div className="max-w-5xl mx-auto h-full flex flex-col gap-4 p-4">
        <header className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/20 ring-1 ring-sky-400/40 animate-pulseGlow" />
            <h1 className="text-xl sm:text-2xl font-semibold">
              Reaction <span className="text-sky-400">Bubble Hit</span>
            </h1>
          </div>
          <Controls
            state={state}
            onStart={startGame}
            onPause={pauseGame}
            onResume={resumeGame}
            onRestart={restartGame}
            onShowLeaderboard={() => setShowLeaderboard(true)}
          />
        </header>

        <HUD
          score={score}
          best={best}
          round={round}
          lives={lives}
          timeLeftMs={timeLeftMs}
        />

        <div
          ref={boardRef}
          className="relative flex-1 rounded-3xl ring-1 ring-slate-700 bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden"
        >
          <AnimatePresence>
            {target && isRunning && !isPaused && !isGameOver && !isWin && (
              <TargetBubble
                key={String(target.deadline)}
                x={target.x}
                y={target.y}
                size={target.size}
                onHit={handleHit}
              />
            )}
          </AnimatePresence>

          {/* Overlays */}
          {!isRunning && !isPaused && !isGameOver && !isWin && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center space-y-4 p-6 rounded-2xl bg-slate-900/70 ring-1 ring-slate-700 shadow-xl">
                <h2 className="text-2xl font-semibold">Ready?</h2>
                <p className="text-slate-300">
                  Tap the bubble before the bar empties. Rounds get faster!
                </p>
                <button
                  onClick={startGame}
                  className="px-5 py-2 rounded-2xl bg-sky-500 hover:bg-sky-400 shadow-glow"
                >
                  Start Game
                </button>
              </div>
            </div>
          )}

          {isPaused && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="text-center space-y-4 p-6 rounded-2xl bg-slate-900/70 ring-1 ring-slate-700 shadow-xl">
                <h2 className="text-2xl font-semibold">Paused</h2>
                <p className="text-slate-300">
                  Take a breather. Resume when ready.
                </p>
                <button
                  onClick={resumeGame}
                  className="px-5 py-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400"
                >
                  Resume
                </button>
              </div>
            </div>
          )}

          {isGameOver && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="text-center space-y-3 p-6 rounded-2xl bg-slate-900/80 ring-1 ring-slate-700 shadow-xl">
                <h2 className="text-2xl font-semibold">Game Over</h2>
                <p className="text-slate-300">
                  Score: <b>{score}</b> &middot; Best: <b>{best}</b>
                </p>
                <div className="flex justify-center gap-2">
                  <button
                    onClick={restartGame}
                    className="px-5 py-2 rounded-2xl bg-sky-500 hover:bg-sky-400"
                  >
                    Restart
                  </button>
                  <button
                    onClick={() => setShowLeaderboard(true)}
                    className="px-5 py-2 rounded-2xl bg-slate-800 ring-1 ring-slate-700"
                  >
                    Leaderboard
                  </button>
                </div>
              </div>
            </div>
          )}

          {isWin && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="text-center space-y-3 p-6 rounded-2xl bg-slate-900/80 ring-1 ring-slate-700 shadow-xl">
                <h2 className="text-2xl font-semibold">You Win!</h2>
                <p className="text-slate-300">
                  Cleared {ROUNDS_TO_WIN} rounds. Score: <b>{score}</b>
                </p>
                <div className="flex justify-center gap-2">
                  <button
                    onClick={restartGame}
                    className="px-5 py-2 rounded-2xl bg-sky-500 hover:bg-sky-400"
                  >
                    Play Again
                  </button>
                  <button
                    onClick={() => setShowLeaderboard(true)}
                    className="px-5 py-2 rounded-2xl bg-slate-800 ring-1 ring-slate-700"
                  >
                    Leaderboard
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        <footer className="text-center text-xs text-slate-400 pb-2">
          <p>
            Built with React, Tailwind & Framer Motion • Saves Best Score in
            localStorage
          </p>
        </footer>
      </div>

      {showLeaderboard && (
        <Leaderboard best={best} onClose={() => setShowLeaderboard(false)} />
      )}
    </div>
  );
}

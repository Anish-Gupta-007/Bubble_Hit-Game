import React from "react";
import { motion } from "framer-motion";

export default function TargetBubble({ x, y, size, onHit }) {
  return (
    <motion.button
      aria-label="Target bubble"
      className="absolute rounded-full focus:outline-none focus:ring-4 focus:ring-sky-500/40"
      onClick={onHit}
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.5, opacity: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 18 }}
      style={{
        left: x,
        top: y,
        width: size,
        height: size,
        background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.35), rgba(56,189,248,0.9))",
        boxShadow: "0 8px 30px rgba(56,189,248,0.35), inset 0 2px 6px rgba(255,255,255,0.35)",
      }}
    />
  );
}

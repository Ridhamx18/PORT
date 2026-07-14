"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
    let current = 0;
    const step = () => {
      current += 12 + (Date.now() % 10); // deterministic-ish, no Math.random in render
      if (current >= 100) {
        setProgress(100);
        setTimeout(() => setLoading(false), 500);
      } else {
        setProgress(Math.min(current, 99));
        setTimeout(step, 80);
      }
    };
    setTimeout(step, 100);
  }, []);

  // Don't render on server at all — avoids hydration mismatch entirely
  if (!mounted) return null;

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 999999,
            background: "#020010",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Glow blobs */}
          <div style={{ position: "absolute", top: "30%", left: "20%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.12), transparent)", filter: "blur(60px)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "30%", right: "20%", width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.12), transparent)", filter: "blur(60px)", pointerEvents: "none" }} />

          <div style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
            {/* Spinning rings */}
            <div style={{ position: "relative", width: 96, height: 96, margin: "0 auto 32px" }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute", inset: 0, borderRadius: "50%",
                  border: "3px solid transparent",
                  borderTopColor: "#00d4ff",
                  borderRightColor: "#a855f7",
                }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                style={{
                  position: "absolute", inset: 10, borderRadius: "50%",
                  border: "2px solid transparent",
                  borderTopColor: "#06ffd2",
                  borderBottomColor: "#a855f7",
                }}
              />
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 28, fontWeight: 900, background: "linear-gradient(135deg, #00d4ff, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>R</span>
              </div>
            </div>

            <h1 style={{ fontSize: 26, fontWeight: 900, marginBottom: 6, background: "linear-gradient(135deg, #00d4ff 0%, #a855f7 50%, #06ffd2 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Rajput Ridham
            </h1>
            <p style={{ color: "#64748b", fontSize: 13, marginBottom: 40 }}>Initializing Portfolio...</p>

            {/* Progress bar */}
            <div style={{ width: 280, margin: "0 auto" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "#475569" }}>
                <span>Loading</span>
                <span>{Math.min(Math.round(progress), 100)}%</span>
              </div>
              <div style={{ height: 6, background: "rgba(255,255,255,0.05)", borderRadius: 999, overflow: "hidden" }}>
                <motion.div
                  animate={{ width: `${Math.min(progress, 100)}%` }}
                  transition={{ duration: 0.15 }}
                  style={{ height: "100%", borderRadius: 999, background: "linear-gradient(to right, #00d4ff, #a855f7, #06ffd2)" }}
                />
              </div>
            </div>

            {/* Animated dots */}
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 32 }}>
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  animate={{ opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                  style={{ width: 8, height: 8, borderRadius: "50%", background: "#00d4ff" }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

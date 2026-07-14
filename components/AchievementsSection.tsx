"use client";
import { motion } from "framer-motion";
import { achievements, certifications } from "@/lib/data";

const sectionStyle: React.CSSProperties = {
  backgroundColor: "#020010",
  backgroundImage: "linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)",
  backgroundSize: "60px 60px",
  padding: "100px 0",
  position: "relative",
  overflow: "hidden",
};

const gradMap: Record<string, string> = {
  "from-yellow-400 to-orange-500": "linear-gradient(135deg,#facc15,#f97316)",
  "from-blue-400 to-cyan-500": "linear-gradient(135deg,#60a5fa,#06b6d4)",
  "from-purple-400 to-pink-500": "linear-gradient(135deg,#c084fc,#ec4899)",
  "from-green-400 to-teal-500": "linear-gradient(135deg,#4ade80,#14b8a6)",
  "from-blue-500 to-cyan-500": "linear-gradient(135deg,#3b82f6,#06b6d4)",
  "from-purple-500 to-pink-500": "linear-gradient(135deg,#a855f7,#ec4899)",
  "from-cyan-500 to-blue-500": "linear-gradient(135deg,#06b6d4,#3b82f6)",
  "from-orange-500 to-red-500": "linear-gradient(135deg,#f97316,#ef4444)",
  "from-green-500 to-teal-500": "linear-gradient(135deg,#22c55e,#14b8a6)",
};

export default function AchievementsSection() {
  return (
    <section id="achievements" style={sectionStyle}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ width: 500, height: 300, borderRadius: "50%", background: "radial-gradient(ellipse,rgba(168,85,247,0.05),transparent)", filter: "blur(60px)" }} />
      </div>

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span style={{ color: "#a855f7", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Milestones</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7,#06ffd2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 }}>Achievements</h2>
          <div style={{ width: 96, height: 4, background: "linear-gradient(to right,#00d4ff,#a855f7)", borderRadius: 999, margin: "0 auto" }} />
        </motion.div>

        {/* Achievement cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20, marginBottom: 80 }}>
          {achievements.map((item, i) => {
            const grad = gradMap[item.color] || "linear-gradient(135deg,#00d4ff,#a855f7)";
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: 24, textAlign: "center", cursor: "default" }}
              >
                <div style={{ width: 64, height: 64, borderRadius: 18, background: grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, margin: "0 auto 16px", boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}>
                  {item.icon}
                </div>
                <div style={{ fontSize: 28, fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 6 }}>{item.value}</div>
                <div style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 14, marginBottom: 8 }}>{item.title}</div>
                <p style={{ fontSize: 12, color: "#475569", lineHeight: 1.5 }}>{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
        >
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <span style={{ color: "#00d4ff", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Credentials</span>
            <h3 style={{ fontSize: "clamp(1.5rem,4vw,2rem)", fontWeight: 800, color: "#f1f5f9" }}>Certifications</h3>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
            {certifications.map((cert, i) => {
              const grad = gradMap[cert.color] || "linear-gradient(135deg,#00d4ff,#a855f7)";
              return (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.92 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.06 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 20, display: "flex", alignItems: "center", gap: 16, cursor: "default" }}
                >
                  <div style={{ width: 48, height: 48, borderRadius: 14, background: grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                    {cert.icon}
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 600, color: "#f1f5f9", fontSize: 13, marginBottom: 4 }}>{cert.name}</h4>
                    <p style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>{cert.issuer}</p>
                    <span style={{ padding: "2px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600, color: "#fff", background: grad }}>{cert.date}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

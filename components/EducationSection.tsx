"use client";
import { motion } from "framer-motion";
import { education } from "@/lib/data";

const sectionStyle: React.CSSProperties = {
  backgroundColor: "#020010",
  backgroundImage: "linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)",
  backgroundSize: "60px 60px",
  padding: "100px 0",
  position: "relative",
  overflow: "hidden",
};

const gradMap: Record<string, string> = {
  "from-blue-500 to-purple-500": "linear-gradient(135deg,#3b82f6,#a855f7)",
  "from-cyan-500 to-teal-500": "linear-gradient(135deg,#06b6d4,#14b8a6)",
};

export default function EducationSection() {
  return (
    <section id="education" style={sectionStyle}>
      <div style={{ position: "absolute", top: "50%", right: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(6,255,210,0.05),transparent)", filter: "blur(60px)", transform: "translateY(-50%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span style={{ color: "#00d4ff", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>My Journey</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7,#06ffd2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 }}>Education</h2>
          <div style={{ width: 96, height: 4, background: "linear-gradient(to right,#00d4ff,#a855f7)", borderRadius: 999, margin: "0 auto" }} />
        </motion.div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Line */}
          <div style={{ position: "absolute", left: 20, top: 0, bottom: 0, width: 2, background: "linear-gradient(to bottom,#00d4ff,#a855f7,#06ffd2)", opacity: 0.3, borderRadius: 999 }} />

          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {education.map((edu, i) => {
              const grad = gradMap[edu.color] || "linear-gradient(135deg,#00d4ff,#a855f7)";
              return (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.15 }}
                  style={{ paddingLeft: 60, position: "relative" }}
                >
                  {/* Dot */}
                  <motion.div
                    initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + i * 0.15, type: "spring" }}
                    style={{ position: "absolute", left: 12, top: 32, width: 18, height: 18, borderRadius: "50%", background: grad, boxShadow: `0 0 16px ${i === 0 ? "#00d4ff" : "#06ffd2"}`, zIndex: 1 }}
                  />

                  {/* Card */}
                  <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: 24 }}>
                    <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 16, marginBottom: 16 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <div style={{ width: 48, height: 48, borderRadius: 14, background: grad, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0 }}>
                          {edu.icon}
                        </div>
                        <div>
                          <h3 style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 16, marginBottom: 4 }}>{edu.degree}</h3>
                          <p style={{ fontSize: 13, fontWeight: 600, background: grad, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{edu.field}</p>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <p style={{ fontSize: 11, color: "#475569", marginBottom: 6 }}>{edu.duration}</p>
                        <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: 11, fontWeight: 700, color: "#fff", background: grad }}>{edu.status}</span>
                      </div>
                    </div>
                    <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.7, marginBottom: 16 }}>{edu.description}</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#64748b" }}>
                        <span>🏛️</span>{edu.institution}
                      </div>
                      {edu.cgpa && (
                        <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                          <span style={{ fontSize: 11, color: "#475569" }}>CGPA</span>
                          <span style={{ fontSize: 28, fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{edu.cgpa}</span>
                          <span style={{ fontSize: 11, color: "#475569" }}>/10</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

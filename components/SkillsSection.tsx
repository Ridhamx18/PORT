"use client";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";

const sectionStyle: React.CSSProperties = {
  backgroundColor: "#020010",
  backgroundImage: "linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)",
  backgroundSize: "60px 60px",
  padding: "100px 0",
  position: "relative",
  overflow: "hidden",
};

const glassCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  backdropFilter: "blur(20px)",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 20,
  padding: 24,
};

const categoryColors: Record<string, string> = {
  "Programming Languages": "linear-gradient(135deg,#00d4ff,#2563eb)",
  "Frontend": "linear-gradient(135deg,#a855f7,#ec4899)",
  "Backend": "linear-gradient(135deg,#22c55e,#14b8a6)",
  "Database": "linear-gradient(135deg,#f97316,#ef4444)",
  "AI & ML": "linear-gradient(135deg,#00d4ff,#2563eb)",
  "Tools": "linear-gradient(135deg,#8b5cf6,#a855f7)",
};

export default function SkillsSection() {
  const categories = Object.entries(skills);

  return (
    <section id="skills" style={sectionStyle}>
      <div style={{ position: "absolute", top: 0, right: 0, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,212,255,0.05),transparent)", filter: "blur(60px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span style={{ color: "#a855f7", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>What I Know</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7,#06ffd2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 }}>Skills &amp; Expertise</h2>
          <div style={{ width: 96, height: 4, background: "linear-gradient(to right,#00d4ff,#a855f7)", borderRadius: 999, margin: "0 auto" }} />
        </motion.div>

        {/* Skills grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 20, marginBottom: 64 }}>
          {categories.map(([category, items], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: catIdx * 0.08 }}
              style={glassCard}
            >
              {/* Category header */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ width: 4, height: 32, borderRadius: 999, background: categoryColors[category] || "linear-gradient(135deg,#00d4ff,#a855f7)" }} />
                <h3 style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 13, letterSpacing: "0.05em" }}>{category}</h3>
              </div>
              {/* Skill bars */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {items.map((skill, idx) => (
                  <div key={skill.name}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 15 }}>{skill.icon}</span>
                        <span style={{ fontSize: 13, fontWeight: 500, color: "#cbd5e1" }}>{skill.name}</span>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: "#00d4ff" }}>{skill.level}%</span>
                    </div>
                    <div style={{ height: 6, background: "rgba(255,255,255,0.05)", borderRadius: 999, overflow: "hidden" }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: catIdx * 0.05 + idx * 0.05, ease: "easeOut" }}
                        style={{ height: "100%", borderRadius: 999, background: skill.level > 80 ? "linear-gradient(to right,#00d4ff,#06ffd2)" : "linear-gradient(to right,#00d4ff,#a855f7)" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center" }}
        >
          <p style={{ color: "#475569", fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 20 }}>Technologies I Work With</p>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
            {["Python","JavaScript","TypeScript","React","Next.js","Node.js","TensorFlow","MongoDB","MySQL","Git","Tailwind CSS","Express.js","Figma","Postman"].map((tech) => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.1, y: -3 }}
                style={{ padding: "8px 16px", borderRadius: 999, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", fontSize: 12, fontWeight: 500, color: "#94a3b8", cursor: "default" }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

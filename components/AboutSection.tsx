"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";
import { useInView as useIntersection } from "react-intersection-observer";
import { personalInfo, stats } from "@/lib/data";
import { MapPin, Mail, Phone, Code2, Brain, Globe } from "lucide-react";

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
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: 16,
};

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const { ref: countRef, inView: countInView } = useIntersection({ threshold: 0.2, triggerOnce: true });

  return (
    <section id="about" style={sectionStyle}>
      {/* Bg accent */}
      <div style={{ position: "absolute", top: "50%", left: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.06), transparent)", filter: "blur(60px)", transform: "translateY(-50%)", pointerEvents: "none" }} />

      <div ref={ref} style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span style={{ color: "#00d4ff", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Who I Am</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7,#06ffd2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 }}>About Me</h2>
          <div style={{ width: 96, height: 4, background: "linear-gradient(to right,#00d4ff,#a855f7)", borderRadius: 999, margin: "0 auto" }} />
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 64, alignItems: "center" }}>
          {/* Left: Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
            style={{ display: "flex", flexDirection: "column", alignItems: "center" }}
          >
            <div style={{ position: "relative", marginBottom: 40 }}>
              {/* Spinning ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: -16, borderRadius: "50%", border: "2px solid transparent", borderTopColor: "#00d4ff", borderRightColor: "#a855f7" }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                style={{ position: "absolute", inset: -24, borderRadius: "50%", border: "1px dashed rgba(168,85,247,0.2)" }}
              />
              {/* Avatar */}
              <div style={{ width: 200, height: 200, borderRadius: "50%", background: "linear-gradient(135deg,#020020,#0a0040)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 40px rgba(0,212,255,0.2)" }}>
                <span style={{ fontSize: 56, fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>RRD</span>
              </div>
              {/* Tech badges */}
              {[
                { label: "AI/ML", color: "linear-gradient(135deg,#00d4ff,#2563eb)", top: -8, right: -16 },
                { label: "React", color: "linear-gradient(135deg,#a855f7,#ec4899)", bottom: -8, left: -16 },
                { label: "Python", color: "linear-gradient(135deg,#22c55e,#14b8a6)", top: "50%", right: -32 },
              ].map(({ label, color, ...pos }) => (
                <motion.div
                  key={label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: label === "React" ? 1 : label === "Python" ? 0.5 : 0 }}
                  style={{ position: "absolute", ...pos, padding: "6px 12px", borderRadius: 999, background: color, fontSize: 11, fontWeight: 700, color: "#fff", boxShadow: "0 4px 12px rgba(0,0,0,0.3)", whiteSpace: "nowrap" }}
                >
                  {label}
                </motion.div>
              ))}
            </div>

            {/* Info pills */}
            <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%", maxWidth: 320 }}>
              {[
                { Icon: MapPin, text: "India", color: "#f87171" },
                { Icon: Mail, text: personalInfo.email, color: "#00d4ff" },
                { Icon: Phone, text: personalInfo.phone, color: "#4ade80" },
              ].map(({ Icon, text, color }) => (
                <div key={text} style={{ ...glassCard, display: "flex", alignItems: "center", gap: 12, padding: "12px 16px" }}>
                  <Icon size={16} style={{ color }} />
                  <span style={{ fontSize: 13, color: "#cbd5e1" }}>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 style={{ fontSize: "clamp(1.4rem,3vw,1.8rem)", fontWeight: 700, color: "#f1f5f9", marginBottom: 20 }}>
              Passionate about{" "}
              <span style={{ background: "linear-gradient(135deg,#00d4ff,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                AI &amp; Innovation
              </span>
            </h3>

            <p style={{ color: "#94a3b8", lineHeight: 1.8, marginBottom: 32, fontSize: 15 }}>
              {personalInfo.about}
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 40 }}>
              {[
                { icon: <Brain size={13} />, label: "Artificial Intelligence" },
                { icon: <Code2 size={13} />, label: "Machine Learning" },
                { icon: <Globe size={13} />, label: "Web Development" },
                { icon: <Code2 size={13} />, label: "Problem Solving" },
                { icon: <Brain size={13} />, label: "Deep Learning" },
              ].map(({ icon, label }) => (
                <span key={label} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 999, background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)", fontSize: 12, color: "#67e8f9", fontWeight: 500 }}>
                  {icon}{label}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div ref={countRef} style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 12 }}>
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  style={{ ...glassCard, padding: 20, textAlign: "center" }}
                >
                  <div style={{ fontSize: 26, fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 4 }}>
                    {countInView ? (
                      <CountUp end={stat.value} duration={2.5} decimals={stat.decimals} suffix={stat.suffix} />
                    ) : "0"}
                  </div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

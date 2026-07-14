"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

const sectionStyle: React.CSSProperties = {
  backgroundColor: "#020010",
  backgroundImage: "linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)",
  backgroundSize: "60px 60px",
  padding: "100px 0",
  position: "relative",
  overflow: "hidden",
};

const FILTERS = ["All", "AI/ML", "Web Dev"];

export default function ProjectsSection() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" style={sectionStyle}>
      <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: 600, height: 200, background: "radial-gradient(ellipse,rgba(168,85,247,0.05),transparent)", filter: "blur(40px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 48 }}
        >
          <span style={{ color: "#00d4ff", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>What I've Built</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7,#06ffd2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 }}>Featured Projects</h2>
          <div style={{ width: 96, height: 4, background: "linear-gradient(to right,#00d4ff,#a855f7)", borderRadius: 999, margin: "0 auto" }} />
        </motion.div>

        {/* Filters */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 48 }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                padding: "10px 24px",
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 600,
                cursor: "pointer",
                border: "none",
                background: filter === f
                  ? "linear-gradient(135deg,#00d4ff,#a855f7)"
                  : "rgba(255,255,255,0.04)",
                color: filter === f ? "#fff" : "#94a3b8",
                transition: "all 0.3s",
                outline: filter !== f ? "1px solid rgba(255,255,255,0.1)" : "none",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 24 }}>
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 8;
    setTilt({ x, y });
  };

  const gradientMap: Record<string, string> = {
    "from-blue-500 to-cyan-500": "linear-gradient(135deg,#3b82f6,#06b6d4)",
    "from-purple-500 to-pink-500": "linear-gradient(135deg,#a855f7,#ec4899)",
    "from-green-500 to-teal-500": "linear-gradient(135deg,#22c55e,#14b8a6)",
    "from-orange-500 to-red-500": "linear-gradient(135deg,#f97316,#ef4444)",
    "from-violet-500 to-purple-500": "linear-gradient(135deg,#8b5cf6,#a855f7)",
    "from-cyan-500 to-blue-500": "linear-gradient(135deg,#06b6d4,#3b82f6)",
  };
  const gradient = gradientMap[project.color] || "linear-gradient(135deg,#00d4ff,#a855f7)";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 20,
        overflow: "hidden",
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: "transform 0.15s ease, border-color 0.3s",
        cursor: "default",
      }}
    >
      {/* Image area */}
      <div style={{ height: 160, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: gradient, opacity: 0.15 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 72, height: 72, borderRadius: 16, background: gradient, opacity: 0.7, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32 }}>
            {project.category === "AI/ML" ? "🤖" : "🌐"}
          </div>
        </div>
        <div style={{ position: "absolute", top: 12, right: 12 }}>
          <span style={{ padding: "4px 12px", borderRadius: 999, fontSize: 11, fontWeight: 700, color: "#fff", background: gradient }}>
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: 20 }}>
        <h3 style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 16, marginBottom: 8 }}>{project.title}</h3>
        <p style={{ color: "#64748b", fontSize: 13, lineHeight: 1.6, marginBottom: 16, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
          {project.description}
        </p>
        {/* Tech tags */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 16 }}>
          {project.tech.slice(0, 4).map((t) => (
            <span key={t} style={{ padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 500, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#94a3b8" }}>{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span style={{ padding: "3px 10px", borderRadius: 999, fontSize: 11, color: "#475569", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>+{project.tech.length - 4}</span>
          )}
        </div>
        {/* Links */}
        <div style={{ display: "flex", gap: 10 }}>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "10px 0", borderRadius: 10, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", fontSize: 13, fontWeight: 500, color: "#94a3b8", textDecoration: "none" }}>
            <FaGithub size={14} /> GitHub
          </a>
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, padding: "10px 0", borderRadius: 10, background: gradient, fontSize: 13, fontWeight: 500, color: "#fff", textDecoration: "none" }}>
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

"use client";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { personalInfo, typingTexts } from "@/lib/data";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Download, ArrowDown, Mail } from "lucide-react";

const typeSequence = typingTexts.flatMap((text) => [text, 2000]);

export default function HeroSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#020010",
        backgroundImage:
          "linear-gradient(rgba(0,212,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.04) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}
    >
      {/* Radial glow */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.12) 0%, rgba(168,85,247,0.08) 40%, transparent 70%)", filter: "blur(60px)" }} />
      </div>

      {/* Floating blobs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", top: "25%", left: "10%", width: 256, height: 256, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.06), rgba(168,85,247,0.06))", pointerEvents: "none" }}
      />
      <motion.div
        animate={{ x: [0, -30, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ position: "absolute", bottom: "25%", right: "10%", width: 192, height: 192, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.06), rgba(6,255,210,0.06))", pointerEvents: "none" }}
      />

      {/* Content */}
      <div style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 16px", maxWidth: 900, margin: "0 auto" }}>
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 999, background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)", color: "#00d4ff", fontSize: 13, marginBottom: 32 }}
        >
          <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#00d4ff", animation: "pulse 2s infinite" }} />
          Available for Internship &amp; Collaboration
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
          style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)", fontWeight: 900, lineHeight: 1.1, marginBottom: 16 }}
        >
          <span style={{ display: "block", color: "#f1f5f9" }}>Rajput Ridham</span>
          <span style={{ display: "block", background: "linear-gradient(135deg, #00d4ff 0%, #a855f7 50%, #06ffd2 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Dharmeshbhai
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
          style={{ color: "#94a3b8", fontSize: "clamp(13px, 2vw, 15px)", marginBottom: 24, maxWidth: 640, margin: "0 auto 24px" }}
        >
          {personalInfo.subtitle}
        </motion.p>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          style={{ fontSize: "clamp(1.1rem, 3vw, 1.6rem)", fontWeight: 700, marginBottom: 40, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, height: 44 }}
        >
          <span style={{ color: "#475569" }}>&lt;</span>
          <TypeAnimation
            sequence={typeSequence}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            style={{ background: "linear-gradient(135deg, #a855f7 0%, #00d4ff 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          />
          <span style={{ color: "#475569" }}>/&gt;</span>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 }}
          style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: 16, marginBottom: 48 }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo("projects")}
            style={{ padding: "14px 32px", borderRadius: 12, background: "linear-gradient(135deg, #00d4ff, #2563eb)", color: "#fff", fontWeight: 700, fontSize: 15, border: "none", cursor: "pointer", boxShadow: "0 4px 24px rgba(0,212,255,0.2)" }}
          >
            View Projects
          </motion.button>
          <motion.a
            href={personalInfo.resumeUrl} download
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 12, background: "linear-gradient(135deg, #9333ea, #ec4899)", color: "#fff", fontWeight: 700, fontSize: 15, textDecoration: "none", boxShadow: "0 4px 24px rgba(168,85,247,0.2)" }}
          >
            <Download size={18} />
            Download Resume
          </motion.a>
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
            onClick={() => scrollTo("contact")}
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "14px 32px", borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.12)", color: "#f1f5f9", fontWeight: 700, fontSize: 15, cursor: "pointer" }}
          >
            <Mail size={18} />
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          style={{ display: "flex", justifyContent: "center", gap: 16 }}
        >
          {[
            { Icon: FaGithub, href: personalInfo.github },
            { Icon: FaLinkedin, href: personalInfo.linkedin },
            { Icon: FaInstagram, href: personalInfo.instagram },
            { Icon: FaXTwitter, href: personalInfo.twitter },
          ].map(({ Icon, href }, i) => (
            <motion.a
              key={i} href={href} target="_blank" rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.15 }}
              style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#94a3b8", textDecoration: "none" }}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll down */}
      <motion.button
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
        onClick={() => scrollTo("about")}
        style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, color: "#475569", background: "none", border: "none", cursor: "pointer" }}
      >
        <span style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>Scroll Down</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ArrowDown size={20} />
        </motion.div>
      </motion.button>
    </section>
  );
}

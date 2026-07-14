"use client";
import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Mail, Phone, Download, MapPin } from "lucide-react";

const sectionStyle: React.CSSProperties = {
  backgroundColor: "#020010",
  backgroundImage: "linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)",
  backgroundSize: "60px 60px",
  padding: "100px 0",
  position: "relative",
  overflow: "hidden",
};

const socials = [
  { Icon: FaGithub, label: "GitHub", handle: "@yourusername", href: personalInfo.github, color: "linear-gradient(135deg,#374151,#111827)", desc: "Check out my repositories" },
  { Icon: FaLinkedin, label: "LinkedIn", handle: "Rajput Ridham", href: personalInfo.linkedin, color: "linear-gradient(135deg,#2563eb,#1d4ed8)", desc: "Connect professionally" },
  { Icon: FaInstagram, label: "Instagram", handle: "@yourusername", href: personalInfo.instagram, color: "linear-gradient(135deg,#ec4899,#9333ea)", desc: "Follow my journey" },
  { Icon: FaXTwitter, label: "Twitter / X", handle: "@yourusername", href: personalInfo.twitter, color: "linear-gradient(135deg,#374151,#111827)", desc: "Tech thoughts & updates" },
  { Icon: Mail, label: "Email", handle: personalInfo.email, href: `mailto:${personalInfo.email}`, color: "linear-gradient(135deg,#0891b2,#2563eb)", desc: "Business inquiries" },
  { Icon: Phone, label: "Phone", handle: personalInfo.phone, href: `tel:${personalInfo.phone}`, color: "linear-gradient(135deg,#16a34a,#0d9488)", desc: "Available (India timezone)" },
];

export default function ConnectSection() {
  return (
    <section id="connect" style={sectionStyle}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
        <div style={{ width: 500, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(6,255,210,0.04),transparent)", filter: "blur(60px)" }} />
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span style={{ color: "#00d4ff", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Stay Connected</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7,#06ffd2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 }}>Connect With Me</h2>
          <div style={{ width: 96, height: 4, background: "linear-gradient(to right,#00d4ff,#a855f7)", borderRadius: 999, margin: "0 auto 16px" }} />
          <p style={{ color: "#64748b", fontSize: 14, maxWidth: 400, margin: "0 auto" }}>Find me on any platform. Always up for a good conversation!</p>
        </motion.div>

        {/* Social grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16, marginBottom: 48 }}>
          {socials.map(({ Icon, label, handle, href, color, desc }, i) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.07 }}
              whileHover={{ scale: 1.03, y: -5 }}
              style={{ display: "flex", alignItems: "center", gap: 16, padding: 20, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, textDecoration: "none", cursor: "pointer" }}
            >
              <div style={{ width: 52, height: 52, borderRadius: 15, background: color, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={24} color="#fff" />
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "#f1f5f9", fontSize: 14, marginBottom: 2 }}>{label}</div>
                <div style={{ fontSize: 12, color: "#64748b", marginBottom: 4 }}>{handle}</div>
                <div style={{ fontSize: 11, color: "#475569" }}>{desc}</div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Resume + location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
          style={{ textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: 24, flexWrap: "wrap" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#64748b" }}>
            <MapPin size={14} style={{ color: "#f87171" }} />
            {personalInfo.location}
          </div>
          <motion.a
            href={personalInfo.resumeUrl}
            download
            whileHover={{ scale: 1.05 }}
            style={{ display: "flex", alignItems: "center", gap: 8, padding: "12px 28px", borderRadius: 12, background: "linear-gradient(135deg,#9333ea,#ec4899)", color: "#fff", fontWeight: 700, fontSize: 14, textDecoration: "none", boxShadow: "0 4px 20px rgba(168,85,247,0.2)" }}
          >
            <Download size={16} />
            Download Resume
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

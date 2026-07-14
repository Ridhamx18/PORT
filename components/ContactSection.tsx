"use client";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { personalInfo } from "@/lib/data";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

const sectionStyle: React.CSSProperties = {
  backgroundColor: "#020010",
  backgroundImage: "linear-gradient(rgba(0,212,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,212,255,0.03) 1px,transparent 1px)",
  backgroundSize: "60px 60px",
  padding: "100px 0",
  position: "relative",
  overflow: "hidden",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: 12,
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(0,212,255,0.15)",
  color: "#e2e8f0",
  fontSize: 14,
  outline: "none",
  transition: "all 0.3s",
  boxSizing: "border-box",
};

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle"|"sending"|"success"|"error">("idle");
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
        from_name: form.name, from_email: form.email,
        subject: form.subject, message: form.message, to_name: "Rajput Ridham",
      }, "YOUR_PUBLIC_KEY");
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  const socials = [
    { Icon: FaGithub, href: personalInfo.github, label: "GitHub" },
    { Icon: FaLinkedin, href: personalInfo.linkedin, label: "LinkedIn" },
    { Icon: FaInstagram, href: personalInfo.instagram, label: "Instagram" },
    { Icon: FaXTwitter, href: personalInfo.twitter, label: "Twitter" },
  ];

  const contactInfo = [
    { Icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { Icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone}` },
    { Icon: MapPin, label: "Location", value: personalInfo.location, href: null },
  ];

  return (
    <section id="contact" style={sectionStyle}>
      <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 600, height: 200, background: "radial-gradient(ellipse,rgba(0,212,255,0.05),transparent)", filter: "blur(40px)", pointerEvents: "none" }} />

      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: 64 }}
        >
          <span style={{ color: "#00d4ff", fontSize: 12, fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", display: "block", marginBottom: 12 }}>Let's Talk</span>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3rem)", fontWeight: 900, background: "linear-gradient(135deg,#00d4ff,#a855f7,#06ffd2)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 16 }}>Get In Touch</h2>
          <div style={{ width: 96, height: 4, background: "linear-gradient(to right,#00d4ff,#a855f7)", borderRadius: 999, margin: "0 auto 16px" }} />
          <p style={{ color: "#64748b", fontSize: 14, maxWidth: 400, margin: "0 auto" }}>Open to internships, collaborations, and freelance opportunities.</p>
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 40 }}>
          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ display: "flex", flexDirection: "column", gap: 16 }}
          >
            {/* Available badge */}
            <div style={{ background: "rgba(34,197,94,0.06)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 16, padding: "20px 24px", textAlign: "center" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#4ade80", margin: "0 auto 10px", animation: "pulse 2s infinite" }} />
              <p style={{ color: "#4ade80", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>Available for Internship &amp; Collaboration</p>
              <p style={{ color: "#475569", fontSize: 12 }}>Open to exciting opportunities</p>
            </div>

            {/* Contact info */}
            {contactInfo.map(({ Icon, label, value, href }) => (
              <div key={label} style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: "14px 20px", display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: "rgba(0,212,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={17} style={{ color: "#00d4ff" }} />
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "#475569", marginBottom: 2 }}>{label}</p>
                  {href ? (
                    <a href={href} style={{ fontSize: 13, color: "#cbd5e1", textDecoration: "none" }}>{value}</a>
                  ) : (
                    <p style={{ fontSize: 13, color: "#cbd5e1" }}>{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Socials */}
            <div>
              <p style={{ fontSize: 11, color: "#475569", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Find me on</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {socials.map(({ Icon, href, label }) => (
                  <motion.a
                    key={label} href={href} target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12, textDecoration: "none", color: "#94a3b8", fontSize: 13, fontWeight: 500 }}
                  >
                    <Icon size={16} /> {label}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: 32, display: "flex", flexDirection: "column", gap: 20 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" style={inputStyle} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Email *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" style={inputStyle} />
                </div>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Subject *</label>
                <input type="text" name="subject" value={form.subject} onChange={handleChange} required placeholder="Project Collaboration / Internship" style={inputStyle} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, color: "#64748b", marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Message *</label>
                <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Tell me about your project..." style={{ ...inputStyle, resize: "none" }} />
              </div>

              {status === "success" && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderRadius: 12, background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.2)", color: "#4ade80", fontSize: 13 }}>
                  <CheckCircle size={16} /> Message sent! I'll reply soon.
                </div>
              )}
              {status === "error" && (
                <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 16px", borderRadius: 12, background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)", color: "#f87171", fontSize: 13 }}>
                  <AlertCircle size={16} /> Failed to send. Please email directly.
                </div>
              )}

              <motion.button
                type="submit" disabled={status === "sending"}
                whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, padding: "16px", borderRadius: 14, background: "linear-gradient(135deg,#00d4ff,#a855f7)", color: "#fff", fontWeight: 700, fontSize: 15, border: "none", cursor: status === "sending" ? "not-allowed" : "pointer", opacity: status === "sending" ? 0.7 : 1, boxShadow: "0 4px 20px rgba(0,212,255,0.2)" }}
              >
                {status === "sending" ? (
                  <><motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} style={{ width: 18, height: 18, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff" }} /> Sending...</>
                ) : (
                  <><Send size={17} /> Send Message</>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

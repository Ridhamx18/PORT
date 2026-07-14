"use client";
import { motion } from "framer-motion";
import { personalInfo } from "@/lib/data";
import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/5 bg-[#010008]">
      {/* Top gradient */}
      <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black gradient-text mb-3">Ridham Rajput</div>
            <p className="text-slate-500 text-sm leading-relaxed">
              B.Tech CSE (AI & ML) Student, passionate about building intelligent, beautiful software.
            </p>
          </div>

          {/* Quick links */}
          <div className="sm:text-center">
            <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Quick Links</h4>
            <div className="flex flex-wrap sm:justify-center gap-3">
              {["About", "Skills", "Projects", "Education", "Contact"].map((link) => (
                <button
                  key={link}
                  onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: "smooth" })}
                  className="text-sm text-slate-500 hover:text-cyan-400 transition-colors"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div className="sm:text-right">
            <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-widest mb-4">Follow Me</h4>
            <div className="flex gap-3 sm:justify-end">
              {[
                { Icon: FaGithub, href: personalInfo.github },
                { Icon: FaLinkedin, href: personalInfo.linkedin },
                { Icon: FaInstagram, href: personalInfo.instagram },
                { Icon: FaXTwitter, href: personalInfo.twitter },
              ].map(({ Icon, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.2 }}
                  className="w-9 h-9 rounded-lg glass border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-cyan-500/30 transition-all"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm flex items-center gap-1.5">
            © 2025 Rajput Ridham Dharmeshbhai · Made with
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-red-500"
            >
              <FaHeart size={12} />
            </motion.span>
            using React, Three.js & Tailwind CSS
          </p>

          <motion.button
            onClick={scrollTop}
            whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(0, 212, 255, 0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/20 text-cyan-400 text-sm font-medium hover:from-cyan-500/30 hover:to-purple-500/30 transition-all"
          >
            <ArrowUp size={14} />
            Back to Top
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

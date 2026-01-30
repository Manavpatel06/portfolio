"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { socialLinks } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            className="text-center md:text-left"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
              Manav Patel
            </h3>
            <p className="text-slate-400 text-sm">
              Full-Stack Developer & Computer Vision Engineer
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#projects" className="block text-slate-400 hover:text-purple-400 transition-colors text-sm">
                Projects
              </a>
              <a href="#skills" className="block text-slate-400 hover:text-purple-400 transition-colors text-sm">
                Skills
              </a>
              <a href="#contact" className="block text-slate-400 hover:text-purple-400 transition-colors text-sm">
                Contact
              </a>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex justify-center md:justify-end gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <motion.a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-800 text-slate-300 hover:bg-purple-600 hover:text-white transition-all"
              whileHover={{ scale: 1.1, rotate: 10 }}
            >
              <FaGithub />
            </motion.a>
            <motion.a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white transition-all"
              whileHover={{ scale: 1.1, rotate: -10 }}
            >
              <FaLinkedin />
            </motion.a>
            <motion.a
              href={`mailto:${socialLinks.email}`}
              className="p-3 rounded-full bg-slate-800 text-slate-300 hover:bg-pink-600 hover:text-white transition-all"
              whileHover={{ scale: 1.1 }}
            >
              <FaEnvelope />
            </motion.a>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-sm text-center md:text-left">
            © {currentYear} Manav Patel. All rights reserved.
          </p>
          <motion.button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all"
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}

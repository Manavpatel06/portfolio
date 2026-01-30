"use client";

import { motion } from "framer-motion";
import { FaBookmark, FaExternalLinkAlt } from "react-icons/fa";
import { publications } from "@/data/portfolio";
import { RevealOnScroll } from "./animations";

export function Publications() {
  return (
    <section className="py-20 px-4 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-40 left-10 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

      <div className="max-w-5xl mx-auto relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <div className="flex justify-center mb-4">
              <FaBookmark className="text-4xl text-blue-400" />
            </div>
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-4">
              Publications & Research
            </h2>
            <p className="text-slate-400 text-lg">
              Contributing to the field through research and academic publications
            </p>
          </div>
        </RevealOnScroll>

        <div className="space-y-6">
          {publications.map((pub, index) => (
            <RevealOnScroll key={pub.id} delay={index * 0.15}>
              <motion.div
                className="p-6 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-xl border border-slate-700 hover:border-blue-500 transition-all duration-300 group"
                whileHover={{
                  boxShadow: "0 0 30px rgba(59, 130, 246, 0.2)",
                  y: -5,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {pub.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-3">{pub.authors}</p>
                    {pub.abstract && (
                      <p className="text-slate-300 mb-4">{pub.abstract}</p>
                    )}
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                      <span className="px-3 py-1 bg-blue-600/20 text-blue-300 rounded-full border border-blue-600/30">
                        {pub.conference}
                      </span>
                      <span className="text-slate-400">{pub.year}</span>
                    </div>
                  </div>
                  {pub.link && (
                    <motion.a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-shrink-0 p-3 bg-blue-600 rounded-full text-white hover:bg-blue-500 transition-all"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <FaExternalLinkAlt />
                    </motion.a>
                  )}
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

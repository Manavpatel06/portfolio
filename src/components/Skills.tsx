"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/portfolio";
import { RevealOnScroll } from "./animations";

export function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section className="py-20 px-4 bg-slate-950 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Skills & Expertise
            </h2>
            <p className="text-slate-400 text-lg">
              Proficient in modern technologies and best practices
            </p>
          </div>
        </RevealOnScroll>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {skills.map((skillGroup, index) => (
            <RevealOnScroll key={skillGroup.category} delay={index * 0.1}>
              <motion.div
                className="p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl border border-slate-700 hover:border-purple-500 transition-all duration-300 group"
                variants={itemVariants}
                whileHover={{
                  boxShadow: "0 0 30px rgba(147, 51, 234, 0.2)",
                  y: -5,
                }}
              >
                <h3 className="text-xl font-bold text-purple-300 mb-4 group-hover:text-purple-200 transition-colors">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <motion.span
                      key={skill}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600/30 to-blue-600/30 text-slate-200 rounded-lg border border-purple-500/30 text-sm font-medium hover:border-purple-500 transition-all cursor-pointer"
                      whileHover={{
                        backgroundColor: "rgba(147, 51, 234, 0.4)",
                        scale: 1.05,
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

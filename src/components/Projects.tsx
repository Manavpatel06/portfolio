"use client";

import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "@/data/portfolio";
import { RevealOnScroll, ScaleOnHover } from "./animations";

export function Projects() {
  const featuredProjects = projects.filter((p) => p.featured);
  const otherProjects = projects.filter((p) => !p.featured);

  return (
    <section className="py-20 px-4 bg-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <RevealOnScroll>
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent mb-4">
              Featured Projects
            </h2>
            <p className="text-slate-400 text-lg">
              Showcasing my best work in CV, AI/ML, and Full-Stack Development
            </p>
          </div>
        </RevealOnScroll>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <RevealOnScroll key={project.id} delay={index * 0.2}>
              <ScaleOnHover>
                <motion.div
                  className="group bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl overflow-hidden border border-slate-700 hover:border-purple-500 transition-all duration-300 h-full flex flex-col"
                  whileHover={{ boxShadow: "0 0 30px rgba(147, 51, 234, 0.3)" }}
                >
                  {/* Project Image Placeholder */}
                  <div className="h-48 bg-gradient-to-br from-purple-600/20 to-blue-600/20 relative overflow-hidden flex items-center justify-center">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10"
                      animate={{ x: ["100%", "-100%"] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <span className="text-slate-400 text-sm font-mono">Image coming soon</span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 mb-4 flex-1">{project.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full border border-purple-600/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4">
                      {project.github && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors"
                          whileHover={{ x: 5 }}
                        >
                          <FaGithub /> Code
                        </motion.a>
                      )}
                      {project.live && (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                          whileHover={{ x: 5 }}
                        >
                          <FaExternalLinkAlt /> Live
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </ScaleOnHover>
            </RevealOnScroll>
          ))}
        </div>

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <div>
            <RevealOnScroll>
              <h3 className="text-3xl font-bold text-white mb-8 text-center">Other Projects</h3>
            </RevealOnScroll>
            <div className="grid md:grid-cols-3 gap-6">
              {otherProjects.map((project, index) => (
                <RevealOnScroll key={project.id} delay={index * 0.15}>
                  <motion.div
                    className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 hover:border-blue-500 transition-all group"
                    whileHover={{ boxShadow: "0 0 20px rgba(59, 130, 246, 0.2)" }}
                  >
                    <h4 className="text-lg font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-sm text-slate-400 mb-3">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="text-xs px-2 py-1 bg-slate-700 text-slate-300 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                    {project.github && (
                      <motion.a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm"
                        whileHover={{ x: 5 }}
                      >
                        <FaGithub /> View Code
                      </motion.a>
                    )}
                  </motion.div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

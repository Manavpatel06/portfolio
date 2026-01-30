"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowLeft, FaExternalLinkAlt, FaFilePdf } from "react-icons/fa";
import { publications } from "@/data/portfolio";
import { PublicationsScene } from "@/components/3d/Scenes";

export default function PublicationsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 relative">
      {/* 3D Background */}
      <div className="fixed inset-0 z-0 opacity-20">
        <PublicationsScene />
      </div>

      <div className="relative z-10 py-20 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-slate-400 hover:text-purple-400 transition-colors mb-8 group"
          >
            <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-blue-400 to-pink-400 bg-clip-text text-transparent">
            Publications
          </h1>
          <p className="text-xl text-slate-400">
            Research contributions in machine learning and computer vision
          </p>
          </motion.div>

        {/* Publications List */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="space-y-8">
            {publications.map((pub, index) => (
              <motion.div
                key={pub.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 hover:border-purple-500 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-slate-100 mb-2 group-hover:text-purple-300 transition-colors">
                      {pub.title}
                    </h2>
                    <p className="text-purple-400 font-medium mb-2">{pub.conference}</p>
                    <p className="text-slate-400 text-sm">{pub.year}</p>
                  </div>
                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                    >
                      <FaExternalLinkAlt size={20} />
                    </a>
                  )}
                </div>

                {pub.authors && (
                  <p className="text-slate-400 mb-4">
                    <span className="font-medium">Authors:</span> {pub.authors}
                  </p>
                )}

                {pub.abstract && (
                  <p className="text-slate-300 leading-relaxed">{pub.abstract}</p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.section>
        </div>
      </div>
    </div>
  );
}

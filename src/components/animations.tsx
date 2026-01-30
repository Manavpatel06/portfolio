"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
}

export function RevealOnScroll({ children, delay = 0, duration = 0.8 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration }}
      viewport={{ once: true, amount: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export function FadeInUp({ children, delay = 0 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );
}

export function ScaleOnHover({ children }: RevealProps) {
  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      {children}
    </motion.div>
  );
}

export function GlitchText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <motion.span
      className={`relative ${className}`}
      whileHover={{
        textShadow: [
          "0px 0px 8px rgb(147, 51, 234)",
          "2px 2px 8px rgb(147, 51, 234)",
          "-2px -2px 8px rgb(59, 130, 246)",
        ],
      }}
      transition={{ duration: 0.3 }}
    >
      {text}
    </motion.span>
  );
}

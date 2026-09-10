'use client';

import { motion } from 'framer-motion';

/** Every route fades up behind the load curtain. */
export default function Template({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4, delay: 0.36, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

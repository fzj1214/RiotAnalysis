import React from 'react';
import { motion } from 'framer-motion';

export const ThankYouPage: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-900 to-red-900">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1 }}
      className="text-center text-white px-4"
    >
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-3xl md:text-5xl font-bold mb-8"
      >
        感谢这一年
      </motion.h2>
      
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-12"
      >
        感谢所有的经历、挑战和成长，期待更美好的明天
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.9 }}
        className="text-2xl md:text-3xl font-bold text-yellow-400"
      >
        2025，我们来了！
      </motion.div>
    </motion.div>
  </div>
);
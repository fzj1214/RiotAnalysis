import React from 'react';
import { motion } from 'framer-motion';

interface ScrollHintProps {
  text?: string;
  className?: string;
}

export const ScrollHint: React.FC<ScrollHintProps> = ({ 
  text = "向下滑动继续",
  className = ""
}) => {
  return (
    <motion.div
      animate={{ y: [0, 10, 0] }}
      transition={{ duration: 2, repeat: Infinity }}
      className={`absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 ${className}`}
    >
      <div className="text-white/70 text-xs sm:text-sm mb-2 text-center">{text}</div>
      <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full mx-auto relative">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-2 sm:w-1 sm:h-3 bg-white/70 rounded-full absolute left-1/2 transform -translate-x-1/2 top-1.5 sm:top-2"
        />
      </div>
    </motion.div>
  );
};
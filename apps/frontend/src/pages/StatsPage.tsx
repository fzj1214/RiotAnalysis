import React from 'react';
import { motion } from 'framer-motion';

export const StatsPage: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900">
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center text-white px-4 sm:px-6 lg:px-8 w-full max-w-6xl mx-auto"
    >
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-8 sm:mb-12">数据回顾</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6"
        >
          <div className="text-3xl sm:text-4xl font-bold text-yellow-400 mb-2">365</div>
          <div className="text-sm sm:text-base lg:text-lg opacity-90">天数</div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6"
        >
          <div className="text-3xl sm:text-4xl font-bold text-green-400 mb-2">1,234</div>
          <div className="text-sm sm:text-base lg:text-lg opacity-90">小时学习</div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 sm:col-span-2 lg:col-span-1"
        >
          <div className="text-3xl sm:text-4xl font-bold text-blue-400 mb-2">56</div>
          <div className="text-sm sm:text-base lg:text-lg opacity-90">项目完成</div>
        </motion.div>
      </div>
    </motion.div>
  </div>
);
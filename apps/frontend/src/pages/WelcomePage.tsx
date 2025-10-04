import React from 'react';
import { motion } from 'framer-motion';
import riotGamesBackground from '../assets/images/lol1.jpg';

export const WelcomePage: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    {/* 背景图片 */}
    <div 
      className="absolute inset-0 bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: `url(${riotGamesBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-black/40" />
    </div>
    
    {/* 主要内容 */}
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto"
    >
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
        2025 年度总结
      </h1>
      <p className="text-base sm:text-lg md:text-xl opacity-90 max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed">
        回顾这一年的精彩时刻，见证成长与收获
      </p>
    </motion.div>
  </div>
);
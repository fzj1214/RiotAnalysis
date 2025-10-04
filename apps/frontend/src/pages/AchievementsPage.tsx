import React from 'react';
import { motion } from 'framer-motion';

export const AchievementsPage: React.FC = () => (
  <div className="relative w-full h-full flex items-center justify-center bg-gradient-to-br from-green-900 via-teal-900 to-blue-900">
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="text-center text-white px-4 max-w-4xl mx-auto"
    >
      <h2 className="text-3xl md:text-5xl font-bold mb-12">主要成就</h2>
      
      <div className="space-y-6">
        {[
          { title: '技术突破', desc: '掌握了新的编程技能和框架' },
          { title: '项目成功', desc: '完成了多个重要项目的开发' },
          { title: '团队协作', desc: '在团队中发挥了重要作用' },
          { title: '持续学习', desc: '保持了良好的学习习惯' }
        ].map((achievement, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-left"
          >
            <h3 className="text-xl font-semibold mb-2 text-yellow-400">
              {achievement.title}
            </h3>
            <p className="opacity-90">{achievement.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </div>
);
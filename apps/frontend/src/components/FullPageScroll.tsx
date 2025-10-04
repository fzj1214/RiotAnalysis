import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface FullPageScrollProps {
  children: React.ReactNode[];
  className?: string;
  showScrollHint?: boolean;           // 是否显示滑动提示
  scrollHints?: string[];             // 每页的提示文案数组
  hideHintOnScroll?: boolean;         // 滚动时是否隐藏提示
}

export const FullPageScroll: React.FC<FullPageScrollProps> = ({ 
  children, 
  className = '',
  showScrollHint = true,
  scrollHints = [],
  hideHintOnScroll = false
}) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const [scrollDirection, setScrollDirection] = useState<'forward' | 'backward'>('forward');
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartY = useRef<number>(0);

  const totalSections = children.length;

  // 处理滚轮事件
  const handleWheel = (e: WheelEvent) => {
    e.preventDefault();
    
    if (isScrolling) return;

    const delta = e.deltaY;
    
    if (delta > 0 && currentSection < totalSections - 1) {
      // 向下滚动
      goToSection(currentSection + 1);
    } else if (delta < 0 && currentSection > 0) {
      // 向上滚动
      goToSection(currentSection - 1);
    }
  };

  // 处理触摸事件（移动端）
  const handleTouchStart = (e: TouchEvent) => {
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (isScrolling) return;

    const touchEndY = e.changedTouches[0].clientY;
    const deltaY = touchStartY.current - touchEndY;
    const threshold = 50; // 最小滑动距离

    if (Math.abs(deltaY) > threshold) {
      if (deltaY > 0 && currentSection < totalSections - 1) {
        // 向上滑动，显示下一页
        goToSection(currentSection + 1);
      } else if (deltaY < 0 && currentSection > 0) {
        // 向下滑动，显示上一页
        goToSection(currentSection - 1);
      }
    }
  };

  // 处理键盘事件
  const handleKeyDown = (e: KeyboardEvent) => {
    if (isScrolling) return;

    switch (e.key) {
      case 'ArrowDown':
      case 'PageDown':
        e.preventDefault();
        if (currentSection < totalSections - 1) {
          goToSection(currentSection + 1);
        }
        break;
      case 'ArrowUp':
      case 'PageUp':
        e.preventDefault();
        if (currentSection > 0) {
          goToSection(currentSection - 1);
        }
        break;
      case 'Home':
        e.preventDefault();
        goToSection(0);
        break;
      case 'End':
        e.preventDefault();
        goToSection(totalSections - 1);
        break;
    }
  };

  // 跳转到指定页面
  const goToSection = (index: number) => {
    if (index >= 0 && index < totalSections && !isScrolling) {
      setIsScrolling(true);
      
      // 设置滚动方向
      setScrollDirection(index > currentSection ? 'forward' : 'backward');
      
      setCurrentSection(index);
      
      // 如果启用了滚动时隐藏提示，则隐藏提示
      if (hideHintOnScroll) {
        setShowHint(false);
        // 滚动完成后重新显示提示
        setTimeout(() => {
          setShowHint(true);
        }, 1000);
      }
      
      // 防止快速滚动
      setTimeout(() => {
        setIsScrolling(false);
      }, 800);
    }
  };

  // 绑定事件监听器
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 阻止默认滚动行为
    const preventScroll = (e: Event) => e.preventDefault();
    
    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchend', handleTouchEnd, { passive: true });
    document.addEventListener('keydown', handleKeyDown);
    
    // 阻止页面滚动
    document.body.style.overflow = 'hidden';
    document.addEventListener('scroll', preventScroll, { passive: false });
    document.addEventListener('touchmove', preventScroll, { passive: false });

    return () => {
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchend', handleTouchEnd);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('scroll', preventScroll);
      document.removeEventListener('touchmove', preventScroll);
      document.body.style.overflow = 'auto';
    };
  }, [currentSection, isScrolling, totalSections]);

  // 获取当前页面的提示文案
  const getCurrentHintText = () => {
    if (scrollHints.length > 0 && scrollHints[currentSection]) {
      return scrollHints[currentSection];
    }
    
    // 默认提示文案
    if (currentSection === totalSections - 1) {
      return "滑动回到顶部";
    }
    return "向下滑动继续";
  };

  // 渲染滑动提示组件
  const renderScrollHint = () => {
    if (!showScrollHint || !showHint) return null;

    return (
      <div className="absolute bottom-6 sm:bottom-8 left-0 right-0 flex justify-center z-20">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center"
        >
          <div className="text-white/70 text-xs sm:text-sm mb-2 text-center">
            {getCurrentHintText()}
          </div>
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-white/50 rounded-full relative">
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-0.5 h-2 sm:w-1 sm:h-3 bg-white/70 rounded-full absolute left-1/2 transform -translate-x-1/2 top-1.5 sm:top-2"
            />
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <div 
      ref={containerRef}
      className={`fixed inset-0 overflow-hidden ${className}`}
    >
      {/* 连续滑动式页面切换 - 自然过渡效果 */}
      <div className="relative w-full h-full">
        <motion.div
          animate={{ 
            y: `${-currentSection * 100}vh`
          }}
          transition={{ 
            duration: 0.7, 
            ease: [0.25, 0.46, 0.45, 0.94],
            type: "tween"
          }}
          className="relative w-full"
          style={{ height: `${totalSections * 100}vh` }}
        >
          {children.map((child, index) => (
            <div
              key={index}
              className="relative w-full h-screen flex-shrink-0"
              style={{ 
                height: '100vh'
              }}
            >
              {child}
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* 集成的滑动提示 */}
      {renderScrollHint()}
    </div>
  );
};
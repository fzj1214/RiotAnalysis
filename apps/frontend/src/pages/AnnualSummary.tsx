import React from 'react';
import { FullPageScroll } from '../components/FullPageScroll';
import { WelcomePage } from './WelcomePage';
import { StatsPage } from './StatsPage';
import { AchievementsPage } from './AchievementsPage';
import { ThankYouPage } from './ThankYouPage';

// 主组件
export const AnnualSummary: React.FC = () => {
  const pages = [
    <WelcomePage key="welcome" />,
    <StatsPage key="stats" />,
    <AchievementsPage key="achievements" />,
    <ThankYouPage key="thankyou" />
  ];

  return (
    <div className="w-full h-screen">
      {/* 桌面端宽屏适配容器 */}
      <div className="relative w-full h-full">
        {/* 主内容区域 - 移动端全宽，桌面端限制最大宽度并居中 */}
        <div className="w-full h-full max-w-none xl:max-w-[1200px] 2xl:max-w-[1400px] mx-auto relative">
          <FullPageScroll className="bg-black">
            {pages}
          </FullPageScroll>
        </div>
        
        {/* 桌面端侧边装饰 - 仅在超宽屏显示 */}
        <div className="hidden 2xl:block absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black/20 to-transparent pointer-events-none" />
        <div className="hidden 2xl:block absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black/20 to-transparent pointer-events-none" />
      </div>
    </div>
  );
};
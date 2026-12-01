import React from 'react';
import { Home, MessageSquare, Plus, ShieldCheck, User } from 'lucide-react';
import type { AppScreen } from '../types';

interface BottomNavProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  hasUnreadChat?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeScreen,
  onNavigate,
  hasUnreadChat = false,
}) => {
  const isEnroll = activeScreen === 'enroll';

  const navItemClass = (isActive: boolean) =>
    `flex flex-col items-center justify-center gap-1 py-1.5 min-h-[52px] transition-colors cursor-pointer ${
      isActive ? 'text-[#4C47E8]' : 'text-[#8B95A5] hover:text-[#475569]'
    }`;

  return (
    <nav
      aria-label="하단 메인 내비게이션"
      className="sticky bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EAEDF5] px-2 pt-1 pb-2"
    >
      <div className="grid grid-cols-5 items-end relative">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={navItemClass(activeScreen === 'home')}
        >
          <Home
            className="w-[22px] h-[22px]"
            strokeWidth={activeScreen === 'home' ? 2.4 : 1.9}
            fill={activeScreen === 'home' ? 'currentColor' : 'none'}
          />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">홈</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('safety')}
          className={navItemClass(activeScreen === 'safety')}
        >
          <ShieldCheck
            className="w-[22px] h-[22px]"
            strokeWidth={activeScreen === 'safety' ? 2.4 : 1.9}
          />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">안전구역</span>
        </button>

        {/* Center Raised Floating '+' Enroll Button */}
        <button
          type="button"
          onClick={() => onNavigate('enroll')}
          className="flex flex-col items-center justify-center -mt-6 pb-1 cursor-pointer group"
          aria-label="내 물건 팔기 등록"
        >
          <span
            className={`w-[52px] h-[52px] rounded-full flex items-center justify-center text-white transition-transform duration-150 active:scale-95 ${
              isEnroll
                ? 'bg-[#4C47E8] shadow-[0_6px_18px_rgba(76,71,232,0.38)]'
                : 'bg-[#FA5A2E] shadow-[0_6px_18px_rgba(250,90,46,0.42)] group-hover:bg-[#E84C22]'
            }`}
          >
            <Plus className="w-6 h-6" strokeWidth={2.7} />
          </span>
          <span
            className={`text-[11px] font-bold leading-none mt-1.5 whitespace-nowrap ${
              isEnroll ? 'text-[#4C47E8]' : 'text-[#111827]'
            }`}
          >
            등록
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('chat')}
          className={`${navItemClass(activeScreen === 'chat')} relative`}
        >
          <span className="relative">
            <MessageSquare
              className="w-[22px] h-[22px]"
              strokeWidth={activeScreen === 'chat' ? 2.4 : 1.9}
              fill={activeScreen === 'chat' ? 'currentColor' : 'none'}
            />
            {hasUnreadChat && activeScreen !== 'chat' && (
              <span className="absolute -top-0.5 -right-1 w-2 h-2 rounded-full bg-[#FA5A2E] ring-2 ring-white" />
            )}
          </span>
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">채팅</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('my')}
          className={navItemClass(activeScreen === 'my')}
        >
          <User
            className="w-[22px] h-[22px]"
            strokeWidth={activeScreen === 'my' ? 2.4 : 1.9}
            fill={activeScreen === 'my' ? 'currentColor' : 'none'}
          />
          <span className="text-[11px] font-semibold leading-none whitespace-nowrap">마이</span>
        </button>
      </div>
    </nav>
  );
};

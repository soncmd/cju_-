import React from 'react';
import { Home, BookOpen, MapPin, UserCheck } from 'lucide-react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const items = [
    { id: 'home' as TabType, label: '홈', icon: Home },
    { id: 'departments' as TabType, label: '학과안내', icon: BookOpen },
    { id: 'campus' as TabType, label: '캠퍼스', icon: MapPin },
    { id: 'admissions' as TabType, label: '입학안내', icon: UserCheck }
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-5 pt-3 bg-white/95 dark:bg-ink-black/95 backdrop-blur-lg border-t border-[#c2c6d3]/20 shadow-[0_-8px_30px_rgba(0,52,111,0.06)] z-50 rounded-t-2xl">
      {items.map((item) => {
        const IconComp = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-2xl transition-all duration-200 cursor-pointer min-w-[70px] ${
              isActive
                ? 'bg-primary-blue/10 text-primary-blue scale-105 font-bold'
                : 'text-on-surface-variant hover:text-primary-blue'
            }`}
          >
            <IconComp className={`w-5.5 h-5.5 mb-1 transition-transform ${isActive ? 'scale-110 text-primary-blue' : 'text-[#737783]'}`} />
            <span className="text-[11px] tracking-tight">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}

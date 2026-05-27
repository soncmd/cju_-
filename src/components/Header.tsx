import React, { useState } from 'react';
import { Menu, X, BookOpen, MapPin, UserCheck, Home, Phone, Star, Building } from 'lucide-react';
import { TabType } from '../types';

interface HeaderProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export default function Header({ activeTab, setActiveTab }: HeaderProps) {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const navItems = [
    { id: 'home' as TabType, label: '홈', icon: Home, desc: '메인 소식 및 가이드' },
    { id: 'departments' as TabType, label: '학과안내', icon: BookOpen, desc: '단과대학 & 학과안내지성 정보' },
    { id: 'campus' as TabType, label: '캠퍼스', icon: MapPin, desc: '캠퍼스 투어 & 맵, 편의시설' },
    { id: 'admissions' as TabType, label: '입학안내', icon: UserCheck, desc: '수시/정시 일정 및 모의 진단기' }
  ];

  const handleNavItemClick = (tabId: TabType) => {
    setActiveTab(tabId);
    setIsDrawerOpen(false);
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-[#c2c6d3]/30 transition-shadow">
        <div className="flex justify-between items-center w-full px-4 md:px-8 py-4 max-w-7xl mx-auto">
          {/* Menu Drawer Toggle Button */}
          <button 
            id="drawer-toggle-btn"
            onClick={() => setIsDrawerOpen(true)}
            className="text-primary-blue hover:bg-soft-blue p-2.5 rounded-full transition-colors active:scale-95 cursor-pointer flex items-center justify-center"
            aria-label="메뉴 열기"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo Brand Link */}
          <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
            <img 
              alt="청주대학교 로고" 
              className="h-8 md:h-10 object-contain" 
              src="https://lh3.googleusercontent.com/aida/ADBb0ujTQzNN4cJQ3hMsOGdDxIGLCuKiBvb1wYKhJsjA8tRAuFYxFfOK1npT_nw2Gjhy-aoiQgUN7L6NWfQvroJhczOOHakGGI_4TYwHBgaETxXvMi4FK8OfByRYfSXkMRscXnZWBis2NeZA2Y8LqAkKNqmOEfVE3zqrnT8oYcPvX3R4ktN1mTXFIOErLFxZ4cQAycWehgYgoP1W9m2e7MaST0tTVn-3t2L6Efj9kdRPV9gQzwZp2l4GoeRm-ZTR" 
            />
          </div>

          {/* Desktop Direct Admissions Action CTA */}
          <button 
            id="header-apply-btn"
            onClick={() => setActiveTab('admissions')}
            className="bg-primary-blue text-white font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-deep-navy active:scale-95 transition-all shadow-sm cursor-pointer"
          >
            지원하기
          </button>
        </div>
      </header>

      {/* Navigation Drawer Overlay */}
      {isDrawerOpen && (
        <div 
          id="drawer-overlay"
          onClick={() => setIsDrawerOpen(false)}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity duration-300"
        />
      )}

      {/* Sidebar Navigation Drawer */}
      <nav 
        id="side-navigation-drawer"
        className={`fixed left-0 top-0 h-full z-50 bg-white shadow-2xl w-4/5 sm:w-80 transform transition-transform duration-300 overflow-y-auto ${
          isDrawerOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8 border-b pb-4 border-[#c2c6d3]/20">
            <div>
              <h2 className="font-display font-semibold text-xl text-primary-blue">청주대학교 모바일</h2>
              <p className="text-[10px] font-bold tracking-wider text-[#737783] uppercase mt-1">CHUNGJU NATIONAL UNIVERSITY</p>
            </div>
            <button 
              id="drawer-close-btn"
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 hover:bg-[#e2e9ef] rounded-full transition-colors cursor-pointer"
              aria-label="메뉴 닫기"
            >
              <X className="w-5 h-5 text-on-surface-variant" />
            </button>
          </div>

          <div className="space-y-4">
            <p className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest px-2">주요 메뉴</p>
            <ul className="space-y-2">
              {navItems.map((item) => {
                const IconComp = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavItemClick(item.id)}
                      className={`w-full flex items-start gap-4 p-4 rounded-xl transition-all group text-left cursor-pointer ${
                        isActive 
                          ? 'bg-soft-blue text-primary-blue' 
                          : 'text-on-surface-variant hover:bg-soft-blue/50'
                      }`}
                    >
                      <div className={`mt-0.5 p-2 rounded-lg ${isActive ? 'bg-primary-blue/10 text-primary-blue' : 'bg-gray-100 text-[#737783] group-hover:bg-primary-blue/5 group-hover:text-primary-blue'}`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-sm block">{item.label}</span>
                        <span className="text-xs text-[#737783] font-normal block mt-0.5">{item.desc}</span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#c2c6d3]/20 space-y-4 px-2">
              <span className="text-xs font-bold text-on-surface-variant/60 uppercase tracking-widest block">문의 및 상담</span>
              <a href="tel:043-229-8114" className="flex items-center gap-3 text-sm text-primary-blue font-bold hover:underline">
                <Phone className="w-4 h-4 text-primary-blue" />
                대표 전화: 043-229-8114
              </a>
              <div className="bg-soft-blue p-4 rounded-xl text-xs text-on-surface-variant leading-relaxed">
                <p className="font-semibold text-primary-blue">상담 시간 안내</p>
                <p className="mt-1">평일 오전 9시 ~ 오후 6시</p>
                <p>(주말 및 공휴일 휴무)</p>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

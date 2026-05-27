import React, { useState } from 'react';
import { FACILITIES } from '../data';
import { MapPin, Phone, Clock, Compass, Grid, Sparkles, Building2, CheckCircle, Info } from 'lucide-react';
import { Facility } from '../types';

export default function CampusView() {
  const [activeFacility, setActiveFacility] = useState<Facility>(FACILITIES[0]);
  const [filter, setFilter] = useState<'all' | 'admin' | 'amenity' | 'welfare' | 'dormitory'>('all');

  // Filter facilities
  const filteredFacilities = FACILITIES.filter((fac) => {
    if (filter === 'all') return true;
    return fac.category === filter;
  });

  const handleFacilitySelect = (fac: Facility) => {
    setActiveFacility(fac);
  };

  const handleCopyTel = (tel: string) => {
    navigator.clipboard.writeText(tel);
    alert(`전화번호(${tel})가 복사되었습니다.`);
  };

  return (
    <div className="py-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen pb-28 animate-fade-in">
      {/* Page header */}
      <div className="mb-10 text-center md:text-left">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl text-primary-blue mb-2">실감공간 한국 캠퍼스 안내</h2>
        <p className="text-on-surface-variant text-sm">청목과 우암산의 정기를 가득 품은 청주대학교의 첨단 시설과 거점 위치를 확인해 보세요.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Side: Facilities List + Filters */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Categories Grid Filters */}
          <div className="bg-white rounded-2xl p-4 border border-[#c2c6d3]/20 shadow-sm">
            <span className="text-xs font-bold text-[#737783] mb-3 block px-1">위치 카테고리 필터</span>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'all', label: '전체' },
                { id: 'admin', label: '행정/강의' },
                { id: 'amenity', label: '학습/도서' },
                { id: 'welfare', label: '복지/편의' },
                { id: 'dormitory', label: '체육/기숙' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setFilter(btn.id as any)}
                  className={`text-xs px-3.5 py-2 rounded-xl border transition-all cursor-pointer font-semibold ${
                    filter === btn.id
                      ? 'bg-primary-blue text-white border-primary-blue'
                      : 'bg-soft-blue/40 border-transparent text-on-surface-variant hover:bg-soft-blue/80'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Location Listings scroll */}
          <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2 custom-scroll">
            <span className="text-xs font-bold text-[#737783] uppercase tracking-wider px-1 block">캠퍼스 주요 거점 ({filteredFacilities.length})</span>
            {filteredFacilities.map((fac) => {
              const isActive = fac.id === activeFacility.id;
              return (
                <button
                  key={fac.id}
                  onClick={() => handleFacilitySelect(fac)}
                  className={`w-full text-left p-4 rounded-2xl transition-all border group cursor-pointer flex items-center justify-between ${
                    isActive
                      ? 'bg-white border-primary-blue shadow-md text-primary-blue'
                      : 'bg-white border-[#c2c6d3]/15 hover:border-primary-blue/30 text-on-surface'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl flex items-center justify-center transition-colors ${
                      isActive ? 'bg-primary-blue/10 text-primary-blue' : 'bg-soft-blue text-primary-blue group-hover:bg-primary-blue/5'
                    }`}>
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="font-bold text-sm block group-hover:underline">{fac.name}</span>
                      <span className="text-xs text-[#737783] block mt-0.5 truncate max-w-xs">{fac.hours}</span>
                    </div>
                  </div>
                  <CheckCircle className={`w-5 h-5 text-electric-green shrink-0 ${isActive ? 'opacity-100' : 'opacity-0'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Side: Mock SVG interactive campus layout & Detailed Info Cards */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Interactive Mock SVG Campus Map layout */}
          <div className="bg-white rounded-3xl p-6 border border-[#c2c6d3]/20 shadow-sm overflow-hidden relative">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xs font-bold text-[#1c2b53] inline-flex items-center gap-1.5 uppercase tracking-wider">
                <Compass className="w-4 h-4 text-primary-blue animate-spin-slow" />
                캠퍼스 맵 레이아웃 모의조감도
              </span>
              <span className="text-[10px] bg-electric-green/20 text-[#00346f] font-bold px-2 py-0.5 rounded-full">
                정방향 북향
              </span>
            </div>

            {/* Custom stylized map overlay using absolute grids & SVGs */}
            <div className="w-full h-64 sm:h-80 bg-soft-blue/60 rounded-2xl border border-blue-100/40 relative overflow-hidden flex items-center justify-center">
              
              {/* Abstract decorative Campus vector landscape */}
              <svg className="absolute inset-0 w-full h-full object-cover opacity-80" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Background hills */}
                <path d="M-10,105 Q10,75 40,85 T90,65 T120,95 L120,110 L-10,110 Z" fill="#ebf4f6" />
                <path d="M-10,110 Q20,85 60,95 T110,75 T130,120 L-10,120 Z" fill="#dceef3" />
                
                {/* Main campus loop roadways */}
                <path d="M10,40 C35,20 65,30 85,50 C95,65 75,85 50,85 C20,85 5,60 10,40 Z" fill="none" stroke="#e2e9ef" strokeWidth="6" strokeLinecap="round" />
                <path d="M10,40 C35,20 65,30 85,50 C95,65 75,85 50,85 C20,85 5,60 10,40 Z" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 3" />
                
                <path d="M50,10 L50,85" fill="none" stroke="#e2e9ef" strokeWidth="4" />
                <path d="M20,45 L80,45" fill="none" stroke="#e2e9ef" strokeWidth="4" />
              </svg>

              {/* Plotted dynamic coordinates markers */}
              {FACILITIES.map((fac) => {
                const isSelected = fac.id === activeFacility.id;
                return (
                  <button
                    key={fac.id}
                    onClick={() => setActiveFacility(fac)}
                    style={{ left: `${fac.coordinate.x}%`, top: `${fac.coordinate.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                  >
                    {/* Ring highlight animation for active items */}
                    {isSelected && (
                      <span className="absolute -inset-4 bg-primary-blue/15 rounded-full animate-ping pointer-events-none" />
                    )}
                    <div className={`p-1.5 rounded-full border-2 shadow-lg transition-transform hover:scale-125 ${
                      isSelected 
                        ? 'bg-[#00FF9C] border-primary-blue text-primary-blue z-20 scale-110' 
                        : 'bg-white border-[#737783] text-[#737783] z-10'
                    }`}>
                      <MapPin className="w-3.5 h-3.5" />
                    </div>

                    {/* Popover label on hover */}
                    <span className="absolute top-6 left-1/2 -translate-x-1/2 bg-[#1c2b53] text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-30">
                      {fac.name}
                    </span>
                  </button>
                );
              })}

              <div className="absolute bottom-3 left-3 bg-[#1c2b53]/80 backdrop-blur-sm text-white px-3 py-1.5 rounded-lg text-[9px] font-bold flex flex-col gap-0.5 shadow">
                <p>● 우암산 기슭 캠퍼스 벨트</p>
                <p className="text-white/70">마커를 클릭하시면 세부 상세 정보가 연동됩니다.</p>
              </div>
            </div>

            {/* Selected Location Info Sheet */}
            <div className="mt-6 border-t border-gray-100/60 pt-6 animate-fade-in" key={activeFacility.id}>
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div>
                  <span className="text-[10px] bg-primary-blue/15 text-primary-blue py-1 px-3 rounded-full font-bold">
                    {activeFacility.category === 'admin' && '행정/강의동'}
                    {activeFacility.category === 'amenity' && '학습/도서관'}
                    {activeFacility.category === 'welfare' && '복지/편의공간'}
                    {activeFacility.category === 'dormitory' && '생활관 및 구내시설'}
                  </span>
                  <h3 className="font-display font-extrabold text-xl text-primary-blue mt-2 mb-1">{activeFacility.name}</h3>
                </div>
                
                {/* Telephone speed-dial direct link copy */}
                <button 
                  onClick={() => handleCopyTel(activeFacility.tel)}
                  className="bg-soft-blue text-primary-blue text-xs font-bold py-2 px-3 rounded-xl hover:bg-[#e2e9ef] transition-colors inline-flex items-center gap-1.5 select-none cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5" />
                  대표전화: {activeFacility.tel}
                </button>
              </div>

              <p className="text-on-surface-variant font-sans text-xs sm:text-sm leading-relaxed mt-4 bg-soft-blue/30 p-4 border-l-4 border-electric-green rounded-r-2xl">
                {activeFacility.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 flex items-center gap-3">
                  <Clock className="w-4 h-4 text-primary-blue shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#737783] block leading-none font-bold uppercase">상세 운영시간</span>
                    <span className="text-xs text-on-surface font-semibold block mt-1.5">{activeFacility.hours}</span>
                  </div>
                </div>

                <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100 flex items-center gap-3">
                  <Building2 className="w-4 h-4 text-primary-blue shrink-0" />
                  <div>
                    <span className="text-[10px] text-[#737783] block leading-none font-bold uppercase">소수 시설 관할</span>
                    <span className="text-xs text-on-surface font-semibold block mt-1.5">청주대학교 총무과 안내 데스크 연동</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Beaker, Globe, Sparkles, Milestone, ArrowRight, BookOpen, Compass, Award, ExternalLink, Calendar, PlusCircle } from 'lucide-react';
import { TabType } from '../types';
import { COLLEGES } from '../data';

interface HomeViewProps {
  setActiveTab: (tab: TabType) => void;
  setSelectedCollegeId?: (id: string | null) => void;
}

export default function HomeView({ setActiveTab, setSelectedCollegeId }: HomeViewProps) {
  const [selectedEvent, setSelectedEvent] = useState<null | { title: string; desc: string; tag: string }>(null);

  // Mapped colleges for the Quick Scroll
  const displayColleges = COLLEGES;

  // Campus Life events mapped to image hotspots
  const campusLifeEvents = [
    {
      index: 1,
      tag: '학술 연구',
      title: '스마트 스터디 세션',
      desc: '우ام관 중앙 잔디밭에서 학우들과 자율 조별 과제 및 디자인 씽킹 모임을 진행하고 있는 열정적인 청주대인들의 모습입니다.',
      imgUrl: 'https://lh3.googleusercontent.com/aida/ADBb0ujt71YgfzL7U7aGaD_wo-oPBcPKyIudcobgm_kAxzg3Y_XjpcT3471rveLch5vWVKvQ78PmlktbJV0YkaCQHXED096Ee8KtX8Wxp0cFWXW-IHTIwUIFpBV_YnUK8YvLX-J8E3Mp9yWNc16MPtfButl_tGROPFZGXjq63rdMw-WN4BkJ1fGvnmE7oNbRxMuAZAFk1cifw3nphSqPSty84N73BbqBs4qnNuZVhlIYQsdAeQd_cnjvtWxrRxNY'
    },
    {
      index: 2,
      tag: '동아리 및 자치활동',
      title: '청춘 점프업 서포터즈 발대식',
      desc: '청주대학교 취업지원단 주최 하에 대학 창업과 청춘 서포터즈 1기가 최종 선발되어, 밝고 희망찬 애교심과 포부를 표현하는 단체 발대식 현장입니다.',
      imgUrl: 'https://lh3.googleusercontent.com/aida/ADBb0ui4QCQAIEQbZNBjb91gQ7Lv4XgwsEeHMs2kFTbFbfXtVBVK5FRwykuBPZHkGR2w_cLwEU_3ADpFYaJ8Y-pyHRglH8dbEAQpvwC9iGkXaRLWCpNRKBGTzj5w7BXWVjwkmbV1zEGZIQLNE1v_mRl0PnqQkVXDuzeKA0VScoIT9LcsPauXouujJHDwDDGMouSIZ-RFYaKcynJn6w_pqJjdiC2cWEPxth7fcNLlBSicqjwr3c7YI-lE2jNxlrQd'
    },
    {
      index: 3,
      tag: '캠퍼스 풍경',
      title: '우암마을 중앙광장',
      desc: '사계절 푸른 조경을 유지하는 도서관 보도블럭과, 현대적인 구조물이 어우러져 청원구의 랜드마크로 사랑받는 청주대 광장입니다.',
      imgUrl: 'https://lh3.googleusercontent.com/aida/ADBb0ujt71YgfzL7U7aGaD_wo-oPBcPKyIudcobgm_kAxzg3Y_XjpcT3471rveLch5vWVKvQ78PmlktbJV0YkaCQHXED096Ee8KtX8Wxp0cFWXW-IHTIwUIFpBV_YnUK8YvLX-J8E3Mp9yWNc16MPtfButl_tGROPFZGXjq63rdMw-WN4BkJ1fGvnmE7oNbRxMuAZAFk1cifw3nphSqPSty84N73BbqBs4qnNuZVhlIYQsdAeQd_cnjvtWxrRxNY'
    },
    {
      index: 4,
      tag: '정기 프로젝트',
      title: 'V-Company 수강생 대모집',
      desc: '가정 수시 및 정시 밀착형 실기 체험형 프로젝트! 교수님과 직접 실전 사업 및 가상 기업(Virtual Company) 세션을 설립해 전공 시뮬레이터를 완비하는 청주대 대표 수업입니다.',
      imgUrl: 'https://lh3.googleusercontent.com/aida/ADBb0uijiOFPxjDZSZzNxAQ_8v4FQyGT9mKTegzEgINwAnOIEHNeddsMtOptCZ5PmMYG7_au-HViVp2g5AsaFYZwOLeJ71GVjoH4FEwzEJIxsWVwnFgGJbomAzTdac0tmNuiappBSZ8MO0LuZ75mBeRPIHptcCopbgKd1P6lLSGJ8cZ5LY4r1lmx8_9WAfDJ4rl2OUhA257QNO2ydawBp3j9jpY0lgHLq7H0F4h744os5O-Vt7WMS3BNqiOqAiBi'
    },
    {
      index: 5,
      tag: '문화 예술제',
      title: '영화/연극 정기 정시 졸업작품전',
      desc: '지역 주민과 동문을 아울러 예술대학 종합 홀에서 진행되는 예비 아티스트들의 창조적 정기 영상 상영회 및 극예술 현장입니다.',
      imgUrl: 'https://lh3.googleusercontent.com/aida/ADBb0ujt71YgfzL7U7aGaD_wo-oPBcPKyIudcobgm_kAxzg3Y_XjpcT3471rveLch5vWVKvQ78PmlktbJV0YkaCQHXED096Ee8KtX8Wxp0cFWXW-IHTIwUIFpBV_YnUK8YvLX-J8E3Mp9yWNc16MPtfButl_tGROPFZGXjq63rdMw-WN4BkJ1fGvnmE7oNbRxMuAZAFk1cifw3nphSqPSty84N73BbqBs4qnNuZVhlIYQsdAeQd_cnjvtWxrRxNY'
    }
  ];

  const handleLearnMoreCollege = (collegeId: string) => {
    if (setSelectedCollegeId) {
      setSelectedCollegeId(collegeId);
    }
    setActiveTab('departments');
  };

  return (
    <div className="animate-fade-in">
      {/* Dynamic Hero Section */}
      <section className="relative h-[85vh] md:h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/35 to-transparent z-10" />
          <img 
            className="w-full h-full object-cover select-none" 
            alt="수려한 청주대학교 봄날 전경" 
            src="https://lh3.googleusercontent.com/aida/ADBb0ujt71YgfzL7U7aGaD_wo-oPBcPKyIudcobgm_kAxzg3Y_XjpcT3471rveLch5vWVKvQ78PmlktbJV0YkaCQHXED096Ee8KtX8Wxp0cFWXW-IHTIwUIFpBV_YnUK8YvLX-J8E3Mp9yWNc16MPtfButl_tGROPFZGXjq63rdMw-WN4BkJ1fGvnmE7oNbRxMuAZAFk1cifw3nphSqPSty84N73BbqBs4qnNuZVhlIYQsdAeQd_cnjvtWxrRxNY"
          />
        </div>
        <div className="relative z-20 text-center px-6 max-w-4xl mx-auto">
          <span className="inline-block bg-electric-green text-[#121212] font-semibold text-xs tracking-wider uppercase py-1.5 px-5 rounded-full mb-6 shadow-md shadow-electric-green/20">
            SINCE 1947
          </span>
          <h1 className="font-display font-extrabold text-[#ffffff] leading-tight text-4xl sm:text-5xl md:text-6xl tracking-tight">
            역사에 묻고 미래에 답하다
          </h1>
          <p className="text-white/95 font-sans mt-6 text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            실학성세 4.0으로 펼쳐지는 청주대학교의 혁신적인 교육 시스템을 만나보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12 max-w-md mx-auto">
            <button 
              onClick={() => setActiveTab('admissions')}
              className="bg-electric-green text-[#121212] font-bold text-sm sm:text-base py-4 px-8 rounded-xl hover:scale-105 transition-transform shadow-lg shadow-electric-green/10 cursor-pointer"
            >
              2024 신입생 모집
            </button>
            <button 
              onClick={() => setActiveTab('campus')}
              className="border-2 border-white text-white font-bold text-sm sm:text-base py-4 px-8 rounded-xl backdrop-blur-sm hover:bg-white/10 transition-all cursor-pointer"
            >
              캠퍼스 둘러보기
            </button>
          </div>
        </div>
      </section>

      {/* Highlights Bento Grid */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="mb-14">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-primary-blue mb-4">청주대 하이라이트</h2>
          <div className="w-24 h-1.5 bg-electric-green rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6 h-auto">
          {/* Card A: 연구역량 - Span 2 col, Span 2 row */}
          <div className="md:col-span-2 md:row-span-2 bg-[#00346f] rounded-3xl p-8 md:p-10 text-white relative overflow-hidden group hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
            <div className="relative z-10">
              <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
                <Beaker className="text-electric-green w-8 h-8" />
              </div>
              <h3 className="font-display font-bold text-2xl md:text-3xl mb-4 leading-tight text-white">최상위 연구 역량</h3>
              <p className="font-sans text-sm md:text-base text-white/80 leading-relaxed max-w-md">
                ICT-Energy, BT-보건의료과학 분야 등 4차 산업혁명을 주도하는 청주대학교의 강력한 연구 경쟁력을 경험하세요.
              </p>
            </div>
            <div className="mt-8 relative z-10 flex gap-4">
              <span className="text-xs bg-white/10 text-electric-green py-1 px-3 rounded-full font-semibold">BK21 선정사업단</span>
              <span className="text-xs bg-white/10 text-electric-green py-1 px-3 rounded-full font-semibold">정부R&D 최상위</span>
            </div>
            <div className="absolute -bottom-16 -right-16 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
          </div>

          {/* Card B: 글로벌 캠퍼스 - Span 2 col */}
          <div onClick={() => setActiveTab('departments')} className="md:col-span-2 bg-secondary-container rounded-3xl p-8 relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[180px]">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-display font-bold text-xl text-on-secondary-container mb-2">글로벌 캠퍼스</h3>
                <p className="font-sans text-sm text-on-secondary-container/80 leading-relaxed max-w-sm">
                  30여 개국 220여 개 대학과의 견고한 자매결연, 글로벌 인턴십 및 어학 연수 네트워크 보유.
                </p>
              </div>
              <div className="w-12 h-12 bg-white/50 rounded-xl flex items-center justify-center text-primary-blue shadow-sm">
                <Globe className="w-6 h-6" />
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-primary-blue mt-4 group-hover:underline">
              자생 인재 파견 현황 보기 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>

          {/* Card C: 문화 - Span 1 col */}
          <div onClick={() => setActiveTab('campus')} className="bg-tertiary-container rounded-3xl p-6 relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[160px]">
            <div>
              <div className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center text-on-tertiary-container mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-on-tertiary-container mb-1">문화</h3>
              <p className="text-[11px] text-on-tertiary-container/80 font-medium">활력 넘치는 축제 대동제와 창작 극장</p>
            </div>
            <span className="text-xs font-bold text-on-tertiary-container mt-4 inline-flex items-center gap-1">우암축제 현장 <ArrowRight className="w-3 h-3" /></span>
          </div>

          {/* Card D: 비전 - Span 1 col */}
          <div onClick={() => setActiveTab('admissions')} className="bg-[#e2e9ef] rounded-3xl p-6 relative overflow-hidden group cursor-pointer hover:shadow-xl transition-all duration-300 flex flex-col justify-between min-h-[160px]">
            <div>
              <div className="w-10 h-10 bg-white/80 rounded-lg flex items-center justify-center text-primary-blue mb-4 shadow-sm">
                <Milestone className="w-5 h-5" />
              </div>
              <h3 className="font-display font-bold text-lg text-primary-brand mb-1">비전</h3>
              <p className="text-[11px] text-on-surface-variant/85 font-medium">전공 심화 장학 제도 및 맞춤식 컨설턴트</p>
            </div>
            <span className="text-xs font-bold text-primary-blue mt-4 inline-flex items-center gap-1">장학제도 조회 <ArrowRight className="w-3 h-3" /></span>
          </div>
        </div>
      </section>

      {/* Program / Colleges Horizontal Scroll */}
      <section className="bg-soft-blue py-20 md:py-24">
        <div className="px-4 md:px-8 max-w-7xl mx-auto mb-14">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-primary-blue mb-4">단과대학 및 학과 안내</h2>
          <p className="text-on-surface-variant text-sm md:text-base">우리의 미래를 설계하는 청주대학교 특성화 대학군</p>
        </div>
        
        <div className="flex overflow-x-auto gap-6 px-4 md:px-[calc((100vw-1280px)/2)] hide-scrollbar pb-6 scroll-smooth snap-x">
          {displayColleges.map((college) => (
            <div 
              key={college.id} 
              className="min-w-[290px] md:min-w-[340px] bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl hover:scale-[1.01] transition-all border border-[#c2c6d3]/30 flex flex-col justify-between snap-center"
            >
              <div>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 py-2 ${college.bgClass}`}>
                  <BookOpen className={`w-7 h-7 ${college.textClass}`} />
                </div>
                <h4 className="font-display font-bold text-lg md:text-xl text-primary-blue mb-3">{college.name}</h4>
                <p className="text-xs text-[#737783] block uppercase font-mono tracking-wider -mt-1.5 mb-2">{college.englishName}</p>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {college.description}
                </p>
              </div>
              <button 
                onClick={() => handleLearnMoreCollege(college.id)}
                className="mt-8 font-bold text-sm text-primary-blue inline-flex items-center gap-1.5 group hover:underline text-left cursor-pointer"
              >
                더 알아보기 <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Campus Life Snippets */}
      <section className="py-20 md:py-28 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="mb-14 text-center">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl text-primary-blue mb-3">캠퍼스 라이프</h2>
          <p className="text-on-surface-variant text-sm sm:text-base max-w-md mx-auto">젊음의 열기로 가득한 청주대학교의 생생한 일상</p>
          <p className="text-xs text-[#737783] mt-2">이미지를 클릭하시면 상세 갤러리 설명을 보실 수 있습니다.</p>
        </div>

        {/* Dynamic Photo Grid Layout matching the request image with absolute high-fidelity */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {campusLifeEvents.map((evt) => {
            // Apply unique styles for image 2 to match aspect [4/5] or row-span-2 on tablet/desktop
            const isSpan = evt.index === 2;
            return (
              <div 
                key={evt.index}
                onClick={() => setSelectedEvent(evt)}
                className={`group relative overflow-hidden rounded-3xl cursor-pointer ${
                  isSpan ? 'row-span-2 aspect-[4/5] md:aspect-auto' : 'aspect-square'
                }`}
              >
                <img 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  alt={evt.title}
                  src={evt.imgUrl}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="text-[10px] bg-electric-green text-[#121212] font-extrabold px-2 py-0.5 rounded-full w-max mb-1.5">
                    {evt.tag}
                  </span>
                  <p className="text-white font-bold text-sm sm:text-base leading-snug">{evt.title}</p>
                  <p className="text-white/70 text-[10px] sm:text-xs mt-1 truncate">{evt.desc}</p>
                </div>
                {/* Normal Static subtle tag on border */}
                <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[10px] px-2.5 py-1 rounded-full pointer-events-none transition-opacity group-hover:opacity-0">
                  {evt.title}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Admissions Quick Teaser Section */}
      <section className="bg-primary-blue text-white py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">
          <div className="w-full md:w-1/2">
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl leading-tight mb-8">
              청주대학교와 함께<br />미래를 시작하세요
            </h2>
            <div className="space-y-4">
              <button 
                onClick={() => setActiveTab('admissions')}
                className="w-full flex items-center justify-between p-6 bg-white/10 rounded-2xl hover:bg-white/15 transition-all group text-left cursor-pointer"
              >
                <div>
                  <h4 className="font-display font-bold text-lg mb-0.5 text-white">신입학 안내</h4>
                  <p className="text-white/70 text-xs sm:text-sm">수시, 정시, 편입학 통합 온라인 가이드라인</p>
                </div>
                <ArrowRight className="text-electric-green group-hover:translate-x-2 transition-transform w-5 h-5" />
              </button>

              <button 
                onClick={() => setActiveTab('admissions')}
                className="w-full flex items-center justify-between p-6 bg-white/10 rounded-2xl hover:bg-white/15 transition-all group text-left cursor-pointer"
              >
                <div>
                  <h4 className="font-display font-bold text-lg mb-0.5 text-white">장학제도 모의진단</h4>
                  <p className="text-white/70 text-xs sm:text-sm">소득분위별, 우수 성적 별 내 맞춤식 혜택 찾기</p>
                </div>
                <ArrowRight className="text-electric-green group-hover:translate-x-2 transition-transform w-5 h-5" />
              </button>

              <button 
                onClick={() => setActiveTab('admissions')}
                className="w-full flex items-center justify-between p-6 bg-white/10 rounded-2xl hover:bg-white/15 transition-all group text-left cursor-pointer"
              >
                <div>
                  <h4 className="font-display font-bold text-lg mb-0.5 text-white">성적 모의 계산기</h4>
                  <p className="text-white/70 text-xs sm:text-sm">학생부 환산 내신 등급 안전 합격 진단기</p>
                </div>
                <ArrowRight className="text-electric-green group-hover:translate-x-2 transition-transform w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Angled High Fidelity Showcase */}
          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative max-w-sm rounded-[35px] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-all duration-500 border-4 border-white/20">
              <img 
                className="w-full h-auto object-cover select-none" 
                alt="수강생 모집 포스터 가이드"
                src="https://lh3.googleusercontent.com/aida/ADBb0uijiOFPxjDZSZzNxAQ_8v4FQyGT9mKTegzEgINwAnOIEHNeddsMtOptCZ5PmMYG7_au-HViVp2g5AsaFYZwOLeJ71GVjoH4FEwzEJIxsWVwnFgGJbomAzTdac0tmNuiappBSZ8MO0LuZ75mBeRPIHptcCopbgKd1P6lLSGJ8cZ5LY4r1lmx8_9WAfDJ4rl2OUhA257QNO2ydawBp3j9jpY0lgHLq7H0F4h744os5O-Vt7WMS3BNqiOqAiBi"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-blue/90 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="text-xs bg-electric-green text-[#121212] font-semibold tracking-wider uppercase py-1 px-3.5 rounded-full w-max mb-2">
                  Virtual Company 융합세션
                </span>
                <p className="text-white font-extrabold text-lg leading-snug">
                  체험형 전공 설계 프로젝트
                </p>
                <p className="text-white/70 text-xs mt-1">기업형 교과 과정 매칭으로 즉시 취업 연계</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Event Overlay Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="bg-white rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl animate-scale-up">
            <img 
              className="w-full h-56 object-cover" 
              src={selectedEvent.imgUrl} 
              alt={selectedEvent.title} 
            />
            <div className="p-6">
              <span className="text-xs bg-primary-blue/10 text-primary-blue font-bold px-2.5 py-1 rounded-full">
                {selectedEvent.tag}
              </span>
              <h3 className="font-display font-bold text-xl text-primary-blue mt-3 mb-2">{selectedEvent.title}</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed whitespace-pre-line">{selectedEvent.desc}</p>
              <button 
                onClick={() => setSelectedEvent(null)}
                className="w-full mt-6 bg-[#edf4fa] text-primary-blue text-sm font-bold py-3.5 rounded-xl hover:bg-[#e2e9ef] transition-colors cursor-pointer"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { COLLEGES } from '../data';
import { Search, Compass, Award, ExternalLink, ChevronRight, BookOpen } from 'lucide-react';

interface DepartmentsViewProps {
  selectedCollegeId: string | null;
  setSelectedCollegeId: (id: string | null) => void;
}

export default function DepartmentsView({ selectedCollegeId, setSelectedCollegeId }: DepartmentsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCollege, setActiveCollege] = useState(selectedCollegeId || COLLEGES[0].id);

  useEffect(() => {
    if (selectedCollegeId) {
      setActiveCollege(selectedCollegeId);
    }
  }, [selectedCollegeId]);

  const handleCollegeSelect = (id: string) => {
    setActiveCollege(id);
    setSelectedCollegeId(id);
    setSearchQuery(''); // clear search when switching colleges
  };

  // Find the selected College object
  const currentCollege = COLLEGES.find((c) => c.id === activeCollege) || COLLEGES[0];

  // Search filter representing matching majors across all colleges OR current college
  const allMatchedMajors = COLLEGES.flatMap(col => 
    col.majors.map(m => ({ ...m, collegeName: col.name, collegeId: col.id }))
  ).filter(m => 
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    m.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="py-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen pb-28 animate-fade-in">
      {/* View Title */}
      <div className="mb-10 text-center md:text-left">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl text-primary-blue mb-2">지성공간 학과안내</h2>
        <p className="text-on-surface-variant text-sm">청주대학교의 대표적인 7개 단과대학 및 가치 중심 교육 전공을 탐색해보세요.</p>
      </div>

      {/* College Search Bar */}
      <div className="relative mb-8 max-w-xl mx-auto md:mx-0">
        <input 
          type="text" 
          placeholder="관심 학과 또는 키워드를 검색하세요 (예: 컴퓨터, 간호, 경영)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white border border-[#c2c6d3]/40 rounded-xl py-3.5 pl-11 pr-4 text-sm font-sans focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent transition-all shadow-sm"
        />
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#737783] w-5 h-5" />
      </div>

      {searchQuery ? (
        /* Search Mode results */
        <div>
          <h3 className="text-xs font-bold text-[#737783] uppercase tracking-wider mb-4">
            학과 검색 결과 ({allMatchedMajors.length}건)
          </h3>
          {allMatchedMajors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allMatchedMajors.map((major, idx) => (
                <div 
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-[#c2c6d3]/20 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-[10px] bg-primary-blue/10 text-primary-blue font-bold py-1 px-3 rounded-full">
                        {major.collegeName}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-lg text-primary-blue mb-2">{major.name}</h4>
                    <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {major.description}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-gray-100">
                    <p className="text-xs font-bold text-[#737783] mb-2 uppercase">졸업 후 유망 진로</p>
                    <div className="flex flex-wrap gap-1.5">
                      {major.careers.map((career, cIdx) => (
                        <span key={cIdx} className="text-[10px] bg-soft-blue text-primary-blue py-0.5 px-2 rounded-md font-medium">
                          {career}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-[#c2c6d3]">
              <p className="text-on-surface-variant text-sm font-medium">부합하는 학과 검색 결과가 없습니다.</p>
              <p className="text-xs text-[#737783] mt-1">다른 키워드나 명칭을 입력해 보세요.</p>
            </div>
          )}
        </div>
      ) : (
        /* Standard Navigation Grid Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Navigation: Colleges selector pills */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <span className="text-xs font-bold text-[#737783] uppercase tracking-widest px-2 mb-1 block">단과대학 단위</span>
            <div className="flex flex-col gap-2">
              {COLLEGES.map((college) => {
                const isActive = college.id === activeCollege;
                return (
                  <button
                    key={college.id}
                    onClick={() => handleCollegeSelect(college.id)}
                    className={`w-full text-left p-4 rounded-2xl transition-all flex items-center justify-between group cursor-pointer border ${
                      isActive 
                        ? 'bg-primary-blue text-white shadow-md border-primary-blue' 
                        : 'bg-white border-[#c2c6d3]/20 hover:bg-soft-blue/50 text-on-surface'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl flex items-center justify-center ${
                        isActive ? 'bg-white/10 text-white' : 'bg-soft-blue text-primary-blue'
                      }`}>
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="font-bold text-sm block">{college.name}</span>
                        <span className={`text-[10px] uppercase font-mono tracking-wider ${
                          isActive ? 'text-white/70' : 'text-[#737783]'
                        }`}>{college.englishName}</span>
                      </div>
                    </div>
                    <ChevronRight className={`w-4 h-4 transition-transform ${
                      isActive ? 'text-white translate-x-1' : 'text-[#737783] group-hover:translate-x-1'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Content Area: Detailed view of majors under the selected college */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#c2c6d3]/20 shadow-sm">
              <span className="text-[10px] bg-electric-green text-[#121212] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                실학 성세 특성화 대학
              </span>
              <h2 className="font-display font-extrabold text-2xl text-primary-blue mt-3">{currentCollege.name}</h2>
              <p className="text-xs font-medium text-[#737783] font-mono tracking-wider -mt-0.5">{currentCollege.englishName}</p>
              
              <p className="text-[#151d21]/90 text-sm leading-relaxed mt-4 bg-soft-blue/50 p-4 border-l-4 border-primary-blue rounded-r-xl">
                {currentCollege.description}
              </p>

              {/* Specific majors */}
              <div className="mt-8 space-y-6">
                <h3 className="text-sm font-extrabold text-[#1c2b53] border-b pb-2">소속 세부 학과 리스트 ({currentCollege.majors.length})</h3>
                
                <div className="space-y-6">
                  {currentCollege.majors.map((major, mIdx) => (
                    <div key={mIdx} className="bg-white rounded-xl p-5 border border-gray-100 hover:border-soft-blue hover:shadow-md transition-shadow">
                      <h4 className="font-display font-extrabold text-base text-primary-blue mb-2">{major.name}</h4>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        {major.description}
                      </p>
                      
                      {/* Careers mapping */}
                      <div className="mt-4 pt-4 border-t border-gray-100/60 flex flex-col sm:flex-row sm:items-center gap-3">
                        <span className="text-[11px] font-extrabold text-[#737783] uppercase tracking-wider shrink-0">졸업 후 진로</span>
                        <div className="flex flex-wrap gap-1.5Col">
                          {major.careers.map((career, cIdx) => (
                            <span 
                              key={cIdx} 
                              className="text-[10px] bg-soft-blue text-primary-blue font-bold py-0.5 px-2 rounded-md outline-none"
                            >
                              {career}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

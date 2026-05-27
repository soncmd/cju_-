import React, { useState } from 'react';
import { ADMISSION_CALENDAR } from '../data';
import { Check, Clipboard, Calculator, Award, ArrowUpRight, HelpCircle } from 'lucide-react';

export default function AdmissionsView() {
  // Scholarship Calculator state
  const [incomeClass, setIncomeClass] = useState(5); // 소득분위 1~10
  const [grade, setGrade] = useState(3); // 내신/수능 등급 1~9

  // GPA converting state
  const [korGrade, setKorGrade] = useState(3);
  const [mathGrade, setMathGrade] = useState(3);
  const [engGrade, setEngGrade] = useState(3);
  const [sciGrade, setSciGrade] = useState(3);

  const [activeTabSub, setActiveTabSub] = useState<'calendar' | 'scholarship' | 'gpa'>('calendar');

  // Calculates Scholarship benefits
  const getScholarshipResult = () => {
    let title = '기본 드림 장학금';
    let benefit = '학기당 100만 원 지원';
    let criterion = '수속 시 소득분위 8분위 이하 지원 조건 충족';

    if (grade <= 1.5) {
      title = '우암 특별 장학금';
      benefit = '4년간 등록금 전액 면제 (입학금 포함) + 매월 30만 원 인하 후원금';
      criterion = '학생부 내신 교과 평균 1.5등급 이내 또는 수능 지정 등급 영역 합 4 이내';
    } else if (grade <= 2.5) {
      title = '실학 성세 장학금';
      benefit = '2년간 등록금 50% 감면 지원';
      criterion = '학생부 내신 교과 평균 2.5등급 이내 대상';
    } else if (incomeClass <= 3) {
      title = '청원 푸른날개 희망장학금';
      benefit = '학기당 등록금 70% 면제 우대';
      criterion = '소득분위 3분위 이하이면서 직전학기 평점 2.0 이상인 취약계층 특전';
    } else if (incomeClass <= 8) {
      title = '국가장학 소득동행 장학금';
      benefit = '소득분위 연계 국가장학금 정량 최대금 상응 지급';
      criterion = '한국장학재단 신청 보증 대상자';
    }

    return { title, benefit, criterion };
  };

  const scholarship = getScholarshipResult();

  // GPA calculation logic (Cheongju University mock 1000-point converting score)
  // Converting formula: Score = 1000 - (Averaged Grade - 1) * 80 (example)
  const avgGrade = (korGrade + mathGrade + engGrade + sciGrade) / 4;
  const computedScore = Math.max(0, Math.min(1000, Math.round(1000 - (avgGrade - 1) * 85)));

  let admissionSafety = '보통 / 합격 안정권 대기';
  let safetyColor = 'text-amber-500 bg-amber-50';
  let recommendation = '적정 하향 안전 카드입니다. 다만 실기와 면접 전형이 있을 경우 변수가 될 수 있으므로, 이전 년도 최초합격점수와 비례 조사해주십시오.';

  if (computedScore >= 900) {
    admissionSafety = '최초 합격 안정군 (매우 안전)';
    safetyColor = 'text-emerald-500 bg-emerald-50';
    recommendation = '매우 안전한 수치입니다. 주력 특성화 학과 또는 가치 장학생 상위 전형을 노리기 적합하니 적극 하이 패스로 입학처로 문의하십시오.';
  } else if (computedScore < 700) {
    admissionSafety = '위험 / 소신 상향 지원 요망';
    safetyColor = 'text-red-500 bg-red-50';
    recommendation = '소신 상향 지원 카드입니다. 실기 고사 가산점 비율이 높거나 면접 비중이 40% 이상인 대면 전형을 혼용하여 교차 공략하는 편이 훨씬 유리할 수 있습니다.';
  }

  return (
    <div className="py-12 px-4 md:px-8 max-w-7xl mx-auto min-h-screen pb-28 animate-fade-in">
      {/* Page Title */}
      <div className="mb-10 text-center md:text-left">
        <h2 className="font-display font-extrabold text-2xl md:text-3xl text-primary-blue mb-2">원스톱 입학 가이드</h2>
        <p className="text-on-surface-variant text-sm">신수시 및 정시 편입학의 완벽한 전략 수립을 위한 모의 기능과 핵심 일정들을 원스톱으로 지원합니다.</p>
      </div>

      {/* Internal View Sub-tabs with high style */}
      <div className="flex border-b border-[#c2c6d3]/25 mb-8 overflow-x-auto hide-scrollbar gap-2">
        {[
          { id: 'calendar', label: '모집 수시/정시 일정' },
          { id: 'scholarship', label: '장학금 모의 자가진단' },
          { id: 'gpa', label: '내신 내점수 계산기' }
        ].map((subTab) => (
          <button
            key={subTab.id}
            onClick={() => setActiveTabSub(subTab.id as any)}
            className={`text-sm py-3 px-5 border-b-2 font-bold transition-all whitespace-nowrap cursor-pointer ${
              activeTabSub === subTab.id
                ? 'border-primary-blue text-primary-blue'
                : 'border-transparent text-[#737783] hover:text-primary-blue'
            }`}
          >
            {subTab.label}
          </button>
        ))}
      </div>

      {activeTabSub === 'calendar' && (
        /* PART 1: ADMISSIONS SCHEDULE CALENDAR */
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 md:p-8 border border-[#c2c6d3]/20 shadow-sm">
            <h3 className="text-lg font-bold text-primary-blue mb-6 border-b pb-3">2027학년도 주요 대학 전형 일정</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ADMISSION_CALENDAR.map((cal) => (
                <div 
                  key={cal.id} 
                  className={`rounded-2xl p-6 border transition-all ${
                    cal.isHighlight 
                      ? 'border-primary-blue bg-soft-blue/30 shadow-md' 
                      : 'border-gray-100 bg-white'
                  }`}
                >
                  <span className={`text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1 rounded-full ${
                    cal.isHighlight ? 'bg-primary-blue text-white' : 'bg-gray-100 text-[#737783]'
                  }`}>
                    {cal.category} 전형
                  </span>
                  <h4 className="font-display font-bold text-base mt-4 text-primary-blue leading-snug">{cal.title}</h4>
                  
                  <ul className="mt-6 space-y-4 text-xs text-on-surface-variant">
                    <li className="flex flex-col gap-1">
                      <span className="font-bold text-[#737783]">온라인 원서접수 기간</span>
                      <span className="font-semibold text-[#1c2b53]">{cal.period}</span>
                    </li>
                    <li className="flex flex-col gap-1 border-t border-gray-100 pt-3">
                      <span className="font-bold text-[#737783]">오프라인 서류 제출 마감</span>
                      <span className="font-semibold text-on-surface">{cal.docDeadline}</span>
                    </li>
                    <li className="flex flex-col gap-1 border-t border-gray-100 pt-3">
                      <span className="font-bold text-[#737783]">합격자 최초 발표 발표일</span>
                      <span className="font-bold text-primary-blue">{cal.announcement}</span>
                    </li>
                  </ul>
                  
                  {cal.isHighlight && (
                    <div className="mt-6 p-3 bg-electric-green/10 text-primary-blue rounded-xl text-[10px] font-bold">
                      ★ 신입생 모집 기간 중 지원자 폭주가 예상되므로 마감 시간 2시간 전 원서 제출을 권장합니다.
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Basic Document instructions */}
            <div className="mt-8 bg-gray-50 rounded-xl p-5 border border-gray-100 flex gap-4 text-xs justify-between leading-relaxed text-on-surface-variant">
              <div>
                <p className="font-bold text-primary-blue text-sm mb-1">인터넷 접수 대행처 공식 안내</p>
                <p>본 일정은 한국대학교육협의회 승인 과정 중 차도가 있을 수 있습니다.</p>
                <p>제출 주소 : [28503] 충청북도 청주시 청원구 대성로 298 청주대학교 입학처 사정관실 담당자 앞</p>
              </div>
              <a 
                href="https://www.uwayapply.com" 
                target="_blank" 
                rel="noreferrer" 
                className="bg-primary-blue text-white font-bold h-max py-2 px-4 rounded-xl shadow whitespace-nowrap hover:scale-103 transition-transform text-right shrink-0"
              >
                진학학사 어플라이 바로가기
              </a>
            </div>
          </div>
        </div>
      )}

      {activeTabSub === 'scholarship' && (
        /* PART 2: SCHOLARSHIP DIAGNOSTIC */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left inputs */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#c2c6d3]/20 shadow-sm space-y-6">
            <h3 className="font-display font-extrabold text-base text-primary-blue">자가 장학 계산 진입 정보</h3>
            
            {/* Range slider for National Scholarship income grade */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold mb-2">
                <span className="text-[#1c2b53]">국가장학 소득분위 (1 ~ 10분위)</span>
                <span className="text-primary-blue bg-soft-blue px-2 py-0.5 rounded font-mono">{incomeClass} 분위</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={incomeClass}
                onChange={(e) => setIncomeClass(Number(e.target.value))}
                className="w-full accent-primary-blue cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737783] mt-1 font-mono">
                <span>1분위 (소득 최하위)</span>
                <span>10분위 (소득 최상위)</span>
              </div>
            </div>

            {/* Selector range for highschool / csat Average grade */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold mb-2">
                <span className="text-[#1c2b53]">학생부 내신/수능 통합 등급 (1 ~ 9등급)</span>
                <span className="text-primary-blue bg-soft-blue px-2 py-0.5 rounded font-mono">{grade} 등급</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="9" 
                step="0.1"
                value={grade}
                onChange={(e) => setGrade(Number(e.target.value))}
                className="w-full accent-primary-blue cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#737783] mt-1 font-mono">
                <span>1등급 (최우수 수석)</span>
                <span>9등급 (하위)</span>
              </div>
            </div>

            <div className="text-xs text-[#737783] bg-gray-50 p-4 border-l-2 border-gray-300 rounded leading-relaxed">
              <span className="font-bold text-[#1c2b53] block mb-1">인정 범위 기준법</span>
              소득분위 산정은 국민건강보험공단 DB와 연계한 국학재단 소정의 요건을 준용하며, 교과 내신은 상위 과목 12과목을 추출 평점합산합니다.
            </div>
          </div>

          {/* Right outputs */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#c2c6d3]/20 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start border-b pb-4">
                <div>
                  <span className="text-[10px] bg-electric-green text-[#121212] font-semibold px-2.5 py-1 rounded-full w-max">
                    맞춤 예상 장학 혜택
                  </span>
                  <h4 className="font-display font-extrabold text-2xl text-primary-blue mt-3">{scholarship.title}</h4>
                </div>
                <Award className="w-12 h-12 text-primary-blue" />
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <span className="text-[10px] text-[#737783] font-bold block uppercase leading-none">선고 예상액 (실수혜금)</span>
                  <span className="text-lg font-bold text-primary-blue block mt-2 p-4 bg-soft-blue/40 rounded-xl leading-relaxed">
                    {scholarship.benefit}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] text-[#737783] font-bold block uppercase leading-none">심사 전제 기준요건</span>
                  <span className="text-xs text-on-surface-variant block mt-2 leading-relaxed">
                    {scholarship.criterion}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 p-4 bg-emerald-50 text-emerald-800 rounded-xl text-xs leading-relaxed font-semibold flex items-start gap-2.5">
              <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p>본 진단 결과는 실학 진학 자료를 바탕으로 산출한 예상 모의 결과입니다.</p>
                <p className="text-[11px] font-normal text-emerald-800/80 mt-1">상당한 오차 정보가 발생할 수 고 유수 정밀 장학은 등록 시점 입학처 최종 결정안을 참조해 주세요.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTabSub === 'gpa' && (
        /* PART 3: GPA CONVERTER & SAFETY SIMULATION */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left inputs */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#c2c6d3]/20 shadow-sm space-y-5">
            <h3 className="font-display font-extrabold text-base text-primary-blue border-b pb-2">핵심 4개 주요 분과 내신 등급</h3>
            
            {/* Input field Korean */}
            <div>
              <label className="text-xs font-bold text-[#1c2b53] block mb-1">국어 영역 평균 등급 (1~9)</label>
              <select 
                value={korGrade}
                onChange={(e) => setKorGrade(Number(e.target.value))}
                className="w-full bg-soft-blue/40 border border-[#c2c6d3]/20 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-blue focus:border-transparent transition-all cursor-pointer font-semibold text-primary-blue"
              >
                {[1,2,3,4,5,6,7,8,9].map(n => <option key={n} value={n}>{n} 등급</option>)}
              </select>
            </div>

            {/* Input field Math */}
            <div>
              <label className="text-xs font-bold text-[#1c2b53] block mb-1">수학 영역 평균 등급 (1~9)</label>
              <select 
                value={mathGrade}
                onChange={(e) => setMathGrade(Number(e.target.value))}
                className="w-full bg-soft-blue/40 border border-[#c2c6d3]/20 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-blue focus:border-transparent transition-all cursor-pointer font-semibold text-primary-blue"
              >
                {[1,2,3,4,5,6,7,8,9].map(n => <option key={n} value={n}>{n} 등급</option>)}
              </select>
            </div>

            {/* Input field English */}
            <div>
              <label className="text-xs font-bold text-[#1c2b53] block mb-1">영어 영역 평균 등급 (1~9)</label>
              <select 
                value={engGrade}
                onChange={(e) => setEngGrade(Number(e.target.value))}
                className="w-full bg-soft-blue/40 border border-[#c2c6d3]/20 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-blue focus:border-transparent transition-all cursor-pointer font-semibold text-primary-blue"
              >
                {[1,2,3,4,5,6,7,8,9].map(n => <option key={n} value={n}>{n} 등급</option>)}
              </select>
            </div>

            {/* Input field Social/Science */}
            <div>
              <label className="text-xs font-bold text-[#1c2b53] block mb-1">탐구 (사회/과학) 평균 등급 (1~9)</label>
              <select 
                value={sciGrade}
                onChange={(e) => setSciGrade(Number(e.target.value))}
                className="w-full bg-soft-blue/40 border border-[#c2c6d3]/20 rounded-xl py-2 px-3 text-sm focus:outline-none focus:ring-1 focus:ring-primary-blue focus:border-transparent transition-all cursor-pointer font-semibold text-primary-blue"
              >
                {[1,2,3,4,5,6,7,8,9].map(n => <option key={n} value={n}>{n} 등급</option>)}
              </select>
            </div>
            
            <p className="text-[10px] text-[#737783] leading-normal pt-2">
              ※ 학과별 교과전형 환산 시 한문, 체육, 기타 제2외국어 과목을 전형 수위에 따라 융합 포함할 수 있습니다.
            </p>
          </div>

          {/* Right Simulation Score */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-[#c2c6d3]/20 shadow-sm">
            <h3 className="text-sm font-extrabold text-[#737783] mb-4 uppercase">성적 모의 변환 연산판</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-soft-blue/40 p-5 rounded-2xl text-center border border-blue-100/30">
                <span className="text-[10px] font-bold text-[#737783] block uppercase">내 내신 평균 평점</span>
                <span className="text-2xl font-extrabold text-[#1c2b53] block mt-1.5">{avgGrade.toFixed(2)} 등급</span>
              </div>

              <div className="bg-soft-blue/40 p-5 rounded-2xl text-center border border-blue-100/30">
                <span className="text-[10px] font-bold text-[#737783] block uppercase">청주대 변환 환산식 (1,000점 만점)</span>
                <span className="text-2xl font-extrabold text-[#1c2b53] block mt-1.5">{computedScore} 점</span>
              </div>
            </div>

            <div className="mt-6 border-t border-gray-100 pt-6">
              <span className="text-[10px] text-[#737783] font-bold block uppercase mb-2">과년도 합격등급 대비 지원안전지표</span>
              <div className={`p-4 rounded-xl font-bold flex items-center justify-between text-sm ${safetyColor}`}>
                <span>{admissionSafety}</span>
                <span className="text-xs bg-white py-1 px-3 rounded-md shadow-sm font-semibold inline-flex items-center gap-1.5">
                  안전 진도계
                </span>
              </div>

              <p className="text-xs text-on-surface-variant mt-4 leading-relaxed bg-[#f5faff] p-4 rounded-xl border border-[#c2c6d3]/15">
                <span className="font-bold text-[#1c2b53] block mb-1">입학처 상세 조언 및 합격전략 안내</span>
                {recommendation}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

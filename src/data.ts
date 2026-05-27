import { College, Facility } from './types';

export const COLLEGES: College[] = [
  {
    id: 'business',
    name: '비즈니스대학',
    englishName: 'College of Business',
    description: '글로벌 경쟁력을 갖추고 실무에 강한 경영 및 통상 전문가를 육성합니다.',
    iconName: 'CollegeBusiness', // Custom mapped icon or lucide
    bgClass: 'bg-[#00346f]/10 boundary-primary-blue/20',
    textClass: 'text-primary-blue',
    accentClass: 'bg-primary-blue/10 border-primary-blue',
    majors: [
      {
        name: '경영학부',
        description: '글로벌 정보사회에 부응하는 첨단 경영이론과 체계적인 실무 교육을 통해 혁신형 경영 리더를 양성합니다.',
        careers: ['대기업 기획실', '인사/홍보부서', '공기업', '금융기관', '창업 및 컨설팅']
      },
      {
        name: '경제통상학과',
        description: '세계 경제의 흐름을 통찰할 수 있는 거시 경제 지석과 글로벌 마켓 무역 분석가로 성장하기 위한 교과 과정입니다.',
        careers: ['무역 상사', '해외 영업', '관세법인', '투자증권사', '국제기구 전문가']
      },
      {
        name: '관광항공경영학부',
        description: '호텔, 관광, 항공 서비스 인더스트리의 글로벌 표준 서비스 역량과 마케팅/전략 마인드를 체화한 전문 인력을 확보합니다.',
        careers: ['항공승무원', '특급호텔 지배인', 'MICE 국제회의 기획', '면세점', '국내외 항공 노선 관리자']
      },
      {
        name: '회계세무학과',
        description: '기업 의사결정의 핵심 뼈대인 회계 처리 지식과 전산 세무 실무를 전담 교육하여 최고의 회계 및 세무 전문가를 양성합니다.',
        careers: ['공인회계사(CPA)', '세무사(CTA)', '일반 공무원 회계직', '일반 기업 재무팀']
      }
    ]
  },
  {
    id: 'engineering',
    name: '공과대학',
    englishName: 'College of Engineering',
    description: '4차 산업혁명 인공지능, 스마트 제조를 선도하는 융합 미래 공학자를 길러냅니다.',
    iconName: 'CollegeEngineering',
    bgClass: 'bg-electric-green/10',
    textClass: 'text-[#005832]',
    accentClass: 'bg-electric-green/20 border-electric-green',
    majors: [
      {
        name: '컴퓨터공학과',
        description: '자바, 파이썬 기반 백엔드 아키텍처, 머신러닝, 네트워크 보안 및 웹/앱 클라이언트 개발 역량을 마스터합니다.',
        careers: ['소프트웨어 개발자', '시스템 인프라 엔지니어', '클라우드 아키텍트', 'IT 대기업']
      },
      {
        name: '인공지능소프트웨어학과',
        description: '풍부한 빅데이터 추출 전처리 기술과 핵심 딥러닝 인프라, 컴퓨터 비전 및 생성형 AI 모델 활용 소프트웨어 학문입니다.',
        careers: ['AI 알고리즘 엔지니어', '의료 이미지 처리 전문가', '빅데이터 사이언티스트', '자율주행 R&D']
      },
      {
        name: '전기제어반도체공학부',
        description: '초미세 하드웨어 반도체 제작부터 전력 송배전 및 무인 자율 이동체 무선 전자기 제어 지식을 융복합 습득합니다.',
        careers: ['삼성전자/SK하이닉스', '한국전력공사', '반도체 공정 장비 엔지니어', '스마트 팩토리 설계']
      },
      {
        name: '시스템 건축엔지니어링',
        description: '친환경 스마트 건축물, BIM 모듈러 공법 및 대형 사회간접학 인프라의 거대한 구조 설계를 직접 핸들링합니다.',
        careers: ['대형 건설사', '건축 감리사', '구조 안전 진단원', '공익 공적 개발 자문']
      }
    ]
  },
  {
    id: 'arts',
    name: '예술대학',
    englishName: 'College of Arts',
    description: '트렌드를 선도하는 아티스트와 크리에이티브 미디어 디자인 전문가를 탄생시킵니다.',
    iconName: 'CollegeArts',
    bgClass: 'bg-secondary-container/20',
    textClass: 'text-on-secondary-container',
    accentClass: 'bg-secondary-container/40 border-[#485681]',
    majors: [
      {
        name: '시각디자인학부',
        description: 'UX/UI, 브랜드 아이덴티티, 미디어 메타버스 그래픽 디자인 핵심 실습을 통해 매력적인 디지털 스토리텔러를 설계합니다.',
        careers: ['광고대행사 AD', 'UX/UI 디자인 에이전시', '메타버스 비주얼 디자이너', '출판 및 브랜드 컨설팅']
      },
      {
        name: '산업·패션디자인학과',
        description: '아이디어 구상부터 실물 생성까지 가구, 제품, 모빌리티 디자이너는 물론 글로벌 패션 컬렉션을 직접 제작하는 전문가 코스.',
        careers: ['자동차 외장 디자이너', '패션 브랜드 MD / 디자이너', '3D 입체 모델러', '인테리어 연출']
      },
      {
        name: '실용음악·연극영화학과',
        description: '체계적인 보컬/기악 작곡 세션 트레이닝과 시나리오 작필, 연출, 방송 장비 실전 시뮬레이션을 경험합니다.',
        careers: ['싱어송라이터', '음향 감독', '영화 감독', '뮤지컬 배우', '공연 기획자']
      }
    ]
  },
  {
    id: 'health',
    name: '보건의료대학',
    englishName: 'College of Health Sciences',
    description: '생명존중 사상에 빛나는 국가 보건 및 첨단 의료, 제약 분석 전문가를 육성합니다.',
    iconName: 'CollegeHealth',
    bgClass: 'bg-error-container/20',
    textClass: 'text-on-error-container',
    accentClass: 'bg-error-container/40 border-[#ba1a1a]',
    majors: [
      {
        name: '간호학과',
        description: '시뮬레이션 실습 센터 완비! 최고의 임상 실습 프로그램과 높은 국가고시 합격률을 자랑하는 전통 학과입니다.',
        careers: ['대학병원 임상 간호사', '보건소 공무원', '보험 심사직', '미국 보건 간호사(NCLEX)']
      },
      {
        name: '제약제조바이오공학과',
        description: '신약 백신 기획 설계, 유전체 바이오 공학, 천연물 정제 분리 핵심 실무를 배우고 청원 바이오밸리와 밀접 연계합니다.',
        careers: ['제약사 R&D 연구원', '바이오 의약품 연구소', '식품의약품안전처', '품질 분석 전문가(QA/QC)']
      },
      {
        name: '스포츠의학전공',
        description: '선수 재활 치료 마사지, 운동 생리학 분석, 운동 처방 전문가를 양성해 헬스웰니스 시대를 주도합니다.',
        careers: ['프로스포츠 구단 트레이너', '스포츠 센터 디렉터', '병원 건강증진센터 센터장']
      }
    ]
  },
  {
    id: 'humanities',
    name: '인문사회대학',
    englishName: 'College of Humanities & Social Sciences',
    description: '언어와 문화에 대한 깊이 있는 통찰을 바탕으로 미디어 문예 창작과 사회 거버넌스 인재를 꿈꿉니다.',
    iconName: 'CollegeHumanities',
    bgClass: 'bg-surface-container-high',
    textClass: 'text-[#424751]',
    accentClass: 'bg-[#dce3e9] border-[#737783]',
    majors: [
      {
        name: '신문방송한국문학과',
        description: '1인 미디어 제작, 뉴미디어 비평, 시·소설 창작 실무를 아울러 스토리텔링 능력이 극대화된 디지털 크리에이터를 양성합니다.',
        careers: ['방송국 PD', '카피라이터', '언론 취재 기자', '소셜미디어 마케터', '시네마 극작가']
      },
      {
        name: '법정행정학부',
        description: '공공부문 및 사적 자치제도에 대한 정합성 높은 거시 행정 법리 교육을 통해 국가 발전을 실천해 나갈 리더를 세웁니다.',
        careers: ['공무원(국가직/지방직)', '경찰 및 사법 공직', '로펌 리걸 테크', '국회의원실 비서관']
      }
    ]
  }
];

export const FACILITIES: Facility[] = [
  {
    id: 'main-hq',
    name: '청석홀 (본관)',
    category: 'admin',
    description: '대학의 핵심 컨트롤타워로서 총장실, 기획처, 교무처, 입학처 등 핵심 행정 조직이 모여 학교 운영의 방향을 제시합니다.',
    hours: '09:00 - 18:00 (토, 일 휴무)',
    tel: '043-229-8114',
    coordinate: { x: 50, y: 35 }
  },
  {
    id: 'central-lib',
    name: '중앙도서관',
    category: 'amenity',
    description: '첨단 디지털 학업 인프라와 쾌적한 묵독 스페이스, 전자 세미나룸을 완비한 청주대학교 학습지성의 전당이자 심장부입니다.',
    hours: '열람실: 06:00 - 23:00 / 자료실: 09:00 - 21:00',
    tel: '043-229-8731',
    coordinate: { x: 45, y: 55 }
  },
  {
    id: 'student-hall',
    name: '우암마을 학생회관',
    category: 'welfare',
    description: '동동이 활동방, 우체국, 신한은행 출장소, 안경원, 학생 상담 센터, 메인 원식 구내식당 및 CU 편의점이 입점해 있는 공간입니다.',
    hours: '08:00 - 21:00 (학기 중 상시)',
    tel: '043-229-8301',
    coordinate: { x: 30, y: 48 }
  },
  {
    id: 'future-hall',
    name: '미래창조관 (IT융합)',
    category: 'admin',
    description: '소프트웨어 중심대학 사업의 본거지로서 VR/AR 무한상상실, 인공지능 실습실, 스타트업 창업 보육 센터가 구성되어 있습니다.',
    hours: '09:00 - 22:00',
    tel: '043-229-8540',
    coordinate: { x: 65, y: 65 }
  },
  {
    id: 'dorm-jinyong',
    name: '진용관 (여자기숙사)',
    category: 'dormitory',
    description: '외장 안전 출입 카드키, 전용 전산실, 사우나 복지 시설, 세탁실 및 아늑한 식당을 갖춘 친환경 2인 1실 주거 아파트식 학사입니다.',
    hours: '통금시간: 23:50 ~ 익일 05:00',
    tel: '043-229-8971',
    coordinate: { x: 20, y: 30 }
  },
  {
    id: 'complex-gym',
    name: '석우체육관',
    category: 'dormitory',
    description: '충북도내 최대 규모의 아레나형 체육관으로서 매년 대동제 축제, 입학식, 외부 대규모 콘서트 및 실내 농구, 농업 스포츠를 개최합니다.',
    hours: '09:00 - 20:00 (예약제 대관 가능)',
    tel: '043-229-8902',
    coordinate: { x: 80, y: 40 }
  }
];

export const ADMISSION_CALENDAR = [
  {
    id: 'susi',
    category: '수시',
    title: '2027학년도 수시 모집 요강',
    period: '2026.09.09 (수) ~ 2026.09.13 (일)',
    docDeadline: '2026.09.18 (금) 18:00까지',
    announcement: '2026.11.13 (금) 예정',
    isHighlight: true
  },
  {
    id: 'jeongsi',
    category: '정시',
    title: '2027학년도 정시 가/나/다군 모집요강',
    period: '2026.12.29 (화) ~ 2027.01.02 (토)',
    docDeadline: '2027.01.05 (화) 소인분 인정',
    announcement: '2027.02.05 (금) 14:00 이후',
    isHighlight: false
  },
  {
    id: 'pyeonip',
    category: '편입',
    title: '2027학년도 일반/학사 편입 선발',
    period: '2027.01.08 (금) ~ 2027.01.15 (금)',
    docDeadline: '2027.01.20 (수) 18:00까지',
    announcement: '2027.02.12 (금) 정오',
    isHighlight: false
  }
];

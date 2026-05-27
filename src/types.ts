export interface Major {
  name: string;
  description: string;
  careers: string[];
}

export interface College {
  id: string;
  name: string;
  englishName: string;
  description: string;
  iconName: string; // lucide-react icon key
  bgClass: string;
  textClass: string;
  accentClass: string;
  majors: Major[];
}

export interface Facility {
  id: string;
  name: string;
  category: 'admin' | 'amenity' | 'welfare' | 'dormitory';
  description: string;
  hours: string;
  tel: string;
  coordinate: { x: number; y: number }; // 0 to 100 on mock SVG canvas
}

export type TabType = 'home' | 'departments' | 'campus' | 'admissions';

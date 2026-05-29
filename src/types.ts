export interface Project {
  id: string;
  title: string;
  category: string;
  focus: string;
  summary: string;
  duration: string;
  role: string;
  description: string;
  imageSeed: string;
  imageSrc?: string;
  colorTheme: string;
  tags: string[];
  challenge: string;
  solution: string;
  deliverables: string[];
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
  detailedPoints: string[];
  iconName: 'Compass' | 'Layers' | 'RefreshCw' | 'PenTool';
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
  timestamp: string;
}

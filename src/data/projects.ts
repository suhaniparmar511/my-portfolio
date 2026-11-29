export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  description: string;
  techStack: string[];
  accentColor: string;
  previewBadge: string;
  liveUrl: string | null;
  githubUrl: string | null;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'ai-food-nutrition-analyzer',
    name: 'AI Food Nutrition Analyzer',
    category: 'AI / Web Application',
    description:
      'Built an AI-powered application that identifies food from images and provides nutrition estimates, including calories, protein, carbohydrates, and fats. Developed an image-to-prediction workflow with a web interface, API integration, and database support.',
    techStack: ['React.js', 'Python', 'FastAPI', 'TensorFlow', 'MongoDB'],
    accentColor: '#FFD166',
    previewBadge: 'AI NUTRITION',
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 'smart-backlog-detection-predictor',
    name: 'Smart Backlog Detection Predictor',
    category: 'Machine Learning',
    description:
      'Analyzes student performance using study hours, attendance, class participation, and academic scores to identify potential academic difficulties. Applied data preparation and machine-learning techniques to detect students who may need academic support.',
    techStack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Machine Learning'],
    accentColor: '#A0C4FF',
    previewBadge: 'ML MODEL',
    liveUrl: 'https://smart-backlog-detection-predictor.vercel.app/',
    githubUrl: null,
  },
  {
    id: 'matrimony-application',
    name: 'Matrimony Application',
    category: 'Mobile Application',
    description:
      'Developed a Flutter mobile application for matrimonial profiles, user registration, profile information, and interests. Designed application flows for profile browsing and meeting management, supported by database operations.',
    techStack: ['Flutter', 'Dart', 'Database Management'],
    accentColor: '#B8F2E6',
    previewBadge: 'FLUTTER APP',
    liveUrl: null,
    githubUrl: null,
  },
];

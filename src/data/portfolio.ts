export interface EducationItem {
  degree: string;
  institution: string;
  details: string[];
}

export interface ExperienceItem {
  title: string;
  organization: string;
  responsibilities: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface SocialLinkItem {
  id: 'youtube' | 'github' | 'linkedin';
  label: string;
  url: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  heroLine1: string;
  heroLine2: string;
  avatarSrc: string;
  avatarBackdropSrc: string;
  location: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  youtubeUrl: string;
  socials: SocialLinkItem[];
  aboutParagraphs: string[];
  education: EducationItem[];
  experience: ExperienceItem[];
  skillCategories: SkillCategory[];
  certification: string;
  coursework: string[];
  languages: string[];
  resumeUrl: string;
}

export const portfolioData: PortfolioData = {
  name: 'Suhani Parmar',
  role: 'Creative Developer | Full-Stack Developer | Computer Science Engineering Student',
  heroLine1: 'CREATIVE',
  heroLine2: 'DEVELOPER',
  avatarSrc: '/avatar/suhani-avatar.png',
  avatarBackdropSrc: '/avatar/suhani-avatar.jpg',
  location: 'Morbi, Gujarat, India',
  email: 'suhaniparmar04@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/parmarsuhani/',
  githubUrl: 'https://github.com/suhaniparmar511',
  youtubeUrl: 'https://www.youtube.com/@MysteryMindSci-1114',
  socials: [
    {
      id: 'youtube',
      label: 'YouTube',
      url: 'https://www.youtube.com/@MysteryMindSci-1114',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/suhaniparmar511',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/parmarsuhani/',
    },
  ],
  aboutParagraphs: [
    'I am a Computer Science Engineering student at Darshan University with a strong interest in building web, mobile, and AI-powered products.',
    'I turn ideas into practical solutions by designing clean interfaces, developing scalable applications, and integrating AI tools for real-world use.',
    'I enjoy working on end-to-end projects, from understanding problems and planning solutions to development, deployment, and improvement.',
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science and Engineering',
      institution: 'Darshan University, Rajkot',
      details: ['Expected Graduation: 2028', 'Current Semester: 6', 'CGPA: 8.46'],
    },
    {
      degree: 'Diploma in Computer Engineering',
      institution: 'Darshan University, Rajkot',
      details: ['CGPA: 9.81'],
    },
  ],
  experience: [
    {
      title: 'Teaching Assistant – Mobile App Development (Flutter)',
      organization: 'Darshan University, Rajkot',
      responsibilities: [
        'Assist students with Flutter and Dart practical lab activities.',
        'Help students understand widgets, layouts, navigation, and application development.',
        'Explain mobile application concepts.',
        'Guide students in developing responsive interfaces and application logic.',
        'Support students with debugging, testing, and presenting their mobile application projects.',
      ],
    },
  ],
  skillCategories: [
    {
      category: 'Programming',
      items: ['Python', 'Java', 'Dart'],
    },
    {
      category: 'Web Development',
      items: [
        'React',
        'Next.js',
        'Node.js',
        'Express.js',
        'HTML',
        'CSS',
        'JavaScript',
        'Tailwind CSS',
        'Bootstrap',
      ],
    },
    {
      category: 'Mobile Development',
      items: ['Flutter'],
    },
    {
      category: 'Databases and Cloud',
      items: [
        'MongoDB Atlas',
        'Firebase Firestore',
        'Firebase Authentication',
        'Cloudinary',
      ],
    },
    {
      category: 'AI / Machine Learning / Data',
      items: ['Pandas', 'NumPy', 'scikit-learn', 'OpenCV', 'MediaPipe'],
    },
    {
      category: 'Tools and Platforms',
      items: ['Git', 'GitHub', 'Vercel', 'Render', 'Figma'],
    },
  ],
  certification: 'NPTEL Python',
  coursework: [
    'Data Structures and Algorithms',
    'Database Management Systems',
    'Machine Learning',
    'Software Engineering',
    'Computer Networks',
    'Web Technologies',
    'Mobile Application Development',
    'DevOps',
  ],
  languages: ['English', 'Hindi', 'Gujarati'],
  resumeUrl: '/resume/Suhani-Parmar-Resume.pdf',
};

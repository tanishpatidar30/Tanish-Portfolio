export const PROFILE = {
  name: 'Tanish Patidar',
  initials: 'TP',
  title: 'Aspiring Software Engineer',
  heroSubtitle: 'Aspiring Software Engineer | Computer Science & Engineering',
  tagline: 'Building Intelligent Solutions. Turning Ideas Into Reality.',
  heroDescription:
    'I am a Computer Science undergraduate passionate about software development, machine learning, and building technology-driven solutions to real-world problems.',
  location: 'Indore, Madhya Pradesh, India',
  email: 'tanish.patidarcse2024@indoreinstitute.com',
  linkedin: 'https://www.linkedin.com/in/tanish-patidar-649a35332/',
  // Add verified GitHub profile URL here when available; null keeps unverified links hidden.
  github: null,
  // Place PDF in public/documents/Tanish_Patidar_Resume.pdf and set resumeAvailable: true when ready.
  resumeAvailable: false,
  resumeUrl: '/documents/Tanish_Patidar_Resume.pdf',
  // Set photoUrl to an image path (e.g., '/images/tanish-patidar.jpg') when ready to replace the TP avatar.
  photoUrl: null,
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_PARAGRAPHS = [
  'I am an aspiring Software Engineer and Computer Science undergraduate at Indore Institute of Science and Technology.',
  'I enjoy transforming ideas into practical technology solutions through software development, machine learning, and full-stack applications.',
  'My technical interests include problem-solving, intelligent systems, software engineering, and building applications that address real-world challenges.',
  'I continuously explore new technologies and enjoy participating in innovation challenges, technical competitions, and collaborative projects.',
];

export const EDUCATION_LIST = [
  {
    degree: 'B.Tech',
    specialization: 'Computer Science & Engineering',
    institution: 'Indore Institute of Science and Technology (IIST), Indore',
    expectedGraduation: '2028',
    cgpa: '7.51',
    location: 'Indore, Madhya Pradesh, India',
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Foundational syntax, memory models, and relational querying',
    accent: 'blue',
    items: ['Java', 'Python', 'C', 'C++', 'SQL'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    subtitle: 'Algorithmic thinking, system internals, and software engineering principles',
    accent: 'violet',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'Database Management Systems',
      'Operating Systems',
      'Computer Networks',
      'Software Development Life Cycle',
    ],
  },
  {
    id: 'web-dev',
    title: 'Web Development',
    subtitle: 'End-to-end JavaScript application architecture',
    accent: 'cyan',
    items: ['MERN Stack'],
  },
];

export const PROJECTS = [
  {
    id: 'vision-ops',
    number: '01',
    title: 'Vision Ops',
    category: 'MLOps / Machine Learning',
    statusLabel: 'End-to-End Platform',
    shortDescription:
      'An end-to-end MLOps platform designed to automate machine learning workflows, from preprocessing and model training to experiment tracking, deployment, and monitoring.',
    features: [
      'Automated data preprocessing',
      'Multiple machine learning model training',
      'MLflow experiment tracking',
      'Model registry and version management',
      'FastAPI model deployment',
      'Prediction monitoring and drift analysis',
    ],
    techStack: [
      'Python',
      'Streamlit',
      'FastAPI',
      'MLflow',
      'Scikit-learn',
      'SQLite',
      'Pytest',
    ],
    visualType: 'mlops',
    accentFrom: '#3b82f6',
    accentTo: '#06b6d4',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'accountrix',
    number: '02',
    title: 'Accountrix',
    category: 'FinTech / AWS Architecture',
    statusLabel: 'Local Prototype + Proposed AWS Architecture',
    shortDescription:
      'A club budget and expense approval platform designed to improve financial transparency, structured approvals, and auditability in student organizations.',
    architectureNote:
      'Implemented locally as a Flask + SQLite prototype; the serverless AWS architecture below is a proposed production design and has not been deployed.',
    features: [
      'Member, Treasurer, and Faculty roles',
      'Multi-level expense approval',
      'Receipt verification',
      'Budget tracking and analytics',
      'Tamper-evident audit trail',
      'Role-based access control',
    ],
    techStack: ['Python', 'Flask', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
    techStackLabel: 'Implemented Prototype Stack',
    secondaryStackLabel: 'Proposed AWS Architecture (Design Blueprint)',
    secondaryStack: [
      'AWS Lambda',
      'API Gateway',
      'DynamoDB',
      'S3',
      'Cognito',
      'IAM',
      'KMS',
      'EventBridge',
      'SNS',
      'SQS',
      'CloudWatch',
      'CloudTrail',
    ],
    visualType: 'fintech',
    accentFrom: '#6366f1',
    accentTo: '#3b82f6',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'skybound',
    number: '03',
    title: 'SkyBound: The Ultimate Flight Challenge',
    category: 'Interactive Browser Game',
    statusLabel: 'Interactive Web Application',
    shortDescription:
      'An interactive browser-based game featuring responsive controls, engaging gameplay, victory and game-over conditions, and integrated audio experiences.',
    features: [
      'Interactive gameplay',
      'Responsive controls',
      'Victory and game-over conditions',
      'Sound effects',
      'Background music',
      'Independent sound and music controls',
    ],
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Canvas API', 'HTMLAudioElement'],
    visualType: 'game',
    accentFrom: '#0ea5e9',
    accentTo: '#8b5cf6',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'speedsync',
    number: '04',
    title: 'SpeedSync',
    category: 'Smart Mobility / Innovation',
    statusLabel: 'Innovation Concept / Proposed Solution',
    shortDescription:
      'A context-aware safe-speed advisory concept designed to help drivers make safer speed decisions using road conditions, weather information, and nearby hazards.',
    architectureNote:
      'Presented as an innovation concept and proposed software solution rather than a deployed application or physical hardware implementation.',
    features: [
      'Context-aware speed recommendations',
      'Weather and visibility awareness',
      'Road hazard information',
      'Smartphone GPS-based location context',
      'Risk scoring and advisory notifications',
      'Potential future intelligent prediction capabilities',
    ],
    techStackLabel: 'Conceptual Technology Components',
    techStack: [
      'Smartphone GPS and sensors',
      'Public map data',
      'Weather data feeds',
      'Rule-based risk scoring',
      'Optional future machine learning integration',
    ],
    visualType: 'mobility',
    accentFrom: '#38bdf8',
    accentTo: '#6366f1',
    githubUrl: null,
    demoUrl: null,
  },
  {
    id: 'pramaan-ai',
    number: '05',
    title: 'Pramaan AI',
    category: 'AI / Skill Assessment',
    statusLabel: 'Full-Stack AI Concept & Build',
    shortDescription:
      'An evidence-based skill assessment and competency matching platform designed to evaluate practical skills using assessment results and repository evidence.',
    features: [
      'Rubric-guided AI analysis',
      'Practical assessment evaluation',
      'GitHub repository evidence analysis',
      'Competency mapping',
      'Digital Skill Passport generation',
      'Skill gap identification',
      'Explainable opportunity matching',
    ],
    techStack: [
      'React.js',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'LLM API',
      'GitHub API',
    ],
    visualType: 'ai',
    accentFrom: '#8b5cf6',
    accentTo: '#ec4899',
    githubUrl: null,
    demoUrl: null,
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Winner – Pitch Perfect Competition',
    organization: 'IIST Indore',
    type: 'Competition Winner',
    description:
      'Awarded first place in the Pitch Perfect competition at Indore Institute of Science and Technology for structured problem articulation and solution pitching.',
  },
  {
    title: 'President – Sports Club',
    organization: 'IIST',
    type: 'Leadership',
    description:
      'Leading student athletic initiatives, coordinating inter-departmental sports events, and fostering teamwork and campus sports culture.',
  },
  {
    title: 'Participant – Startup Expo',
    organization: 'IIT Bombay Techfest',
    type: 'National Innovation Event',
    description:
      'Represented innovative student work at the Startup Expo hosted during Techfest at IIT Bombay.',
  },
  {
    title: 'Sports Tournament Officiating Experience',
    organization: 'Multi-Sport Officiating',
    type: 'Officiating & Event Operations',
    description: 'Served as tournament official ensuring fair play, rule adherence, and match coordination across four disciplines.',
    disciplines: ['Table Tennis', 'Basketball', 'Pickleball', 'Padel'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'C & C++ Programming',
    issuer: 'Universal Informatics',
    year: null,
  },
  {
    title: 'Java Basics',
    issuer: 'LetsUpgrade',
    year: null,
  },
  {
    title: 'MERN Stack',
    issuer: 'Tutedude',
    year: null,
  },
  {
    title: 'My Seva First Innovation Challenge 2026',
    issuer: 'Innovation Challenge',
    year: '2026',
  },
];

export const TECHNICAL_INTERESTS = {
  description:
    'Exploring emerging technologies and their practical applications to build intelligent, scalable, and meaningful software solutions.',
  topics: [
    'Artificial Intelligence',
    'Machine Learning',
    'Intelligent Systems',
    'Computer Vision',
    'Software Engineering',
    'Full Stack Development',
  ],
};

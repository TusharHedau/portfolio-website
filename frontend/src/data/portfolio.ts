export const about = {
  description:
    "I'm a Java Backend Developer focused on building scalable and secure backend systems using Java and Spring Boot. I enjoy designing REST APIs, working with databases, developing microservices, and integrating AI capabilities into real-world applications.",
  highlights:
    "My development experience includes Spring Boot, MySQL, Docker, JWT authentication, WebSocket, Spring AI, and RESTful API development.",
  details: [
    { label: 'Role', value: 'Java Backend Developer' },
    { label: 'Education', value: 'B.Tech — Information Technology' },
    { label: 'Primary Language', value: 'Java' },
    { label: 'Primary Framework', value: 'Spring Boot' },
  ],
  backendFlow: ['Client', 'REST API', 'Spring Boot', 'Service Layer', 'Data Layer', 'MySQL'],
};

export const experience = [
  {
    company: 'Tradexa',
    role: 'Java Developer',
    duration: 'December 2025 – June 2026',
    location: 'Pune, Maharashtra, India',
    responsibilities: [
      'Engineered and maintained production-grade Java backend services using Spring Boot, delivering scalable RESTful APIs consumed by active business users.',
      'Optimized MySQL database queries and indexing strategies, improving backend data retrieval and database efficiency.',
      'Implemented microservices architecture and containerized services using Docker, enabling modular and independently deployable backend components.',
      'Collaborated in an agile team environment through code reviews, sprint planning, debugging, and cross-team development.',
    ],
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Microservices', 'Docker'],
  },
];

export const skills = {
  categories: [
    {
      title: 'Languages',
      items: ['Java', 'Python', 'SQL', 'HTML5', 'CSS3'],
    },
    {
      title: 'Frameworks & Backend',
      items: ['Spring', 'Spring Boot', 'Spring AI', 'Spring Data JPA', 'Spring Security', 'JWT'],
    },
    {
      title: 'Databases',
      items: ['MySQL', 'Redis'],
    },
    {
      title: 'Tools & Technologies',
      items: ['Git', 'GitHub', 'Maven', 'Docker', 'Postman', 'IntelliJ IDEA', 'VS Code'],
    },
    {
      title: 'Core Concepts',
      items: ['Object-Oriented Programming', 'Data Structures & Algorithms', 'Microservices Architecture', 'RESTful APIs'],
    },
  ],
  primaryStack: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Microservices', 'Docker'],
};

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem?: string;
  solution?: string;
  features: string[];
  architecture?: string[];
  aiWorkflow?: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Education {
  id: string;
  degree: string;
  field?: string;
  institution: string;
  location?: string;
  startYear?: string;
  endYear?: string;
  year?: string;
  score: string;
  scoreType: string;
  featured?: boolean;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  credentialUrl?: string;
  credentialId?: string;
  date?: string;
}

export const education: Education[] = [
  {
    id: 'btech-it',
    degree: 'B.Tech — Information Technology',
    field: 'Information Technology',
    institution: 'G.H. Raisoni College of Engineering, Nagpur',
    location: 'Nagpur',
    startYear: '2022',
    endYear: '2026',
    score: '8.53',
    scoreType: 'CGPA',
    featured: true,
  },
  {
    id: '12th-science',
    degree: '12th — Science',
    field: 'Science',
    institution: 'Rashtriya Vidyalaya & Jr. College, Bhiwapur',
    location: 'Bhiwapur',
    startYear: '2020',
    endYear: '2022',
    score: '73.64',
    scoreType: 'Percentage',
    featured: false,
  },
  {
    id: '10th',
    degree: '10th',
    institution: "Bhiwapur Education Society's High School, Bhiwapur",
    location: 'Bhiwapur',
    year: '2020',
    score: '91.40',
    scoreType: 'Percentage',
    featured: false,
  },
];

export const certifications: Certification[] = [
  {
    id: 'prompt-engineering',
    title: 'Prompt Engineering',
    issuer: 'IBM',
  },
  {
    id: 'sql-relational-databases',
    title: 'SQL: Relational Databases 101',
    issuer: 'IBM',
  },
  {
    id: 'claude-code-in-action',
    title: 'Claude Code in Action',
    issuer: 'Anthropic',
  },
  {
    id: 'programming-in-java',
    title: 'Programming in Java',
    issuer: 'Binary Brains',
  },
];

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  problem?: string;
  solution?: string;
  features: string[];
  architecture?: string[];
  aiWorkflow?: string[];
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: 'cloud-file-storage',
    title: 'Cloud File Storage System',
    subtitle: 'Secure Google Drive-inspired cloud storage platform',
    description:
      'Developed a full-stack secure cloud storage platform enabling authenticated users to upload, download, manage, and delete files through a React frontend connected to a Spring Boot backend.',
    problem:
      'Users needed a secure, role-based file management system with reliable authentication and controlled access to stored assets.',
    solution:
      'Built a Spring Boot backend with JWT authentication and RBAC, exposing RESTful file-management APIs backed by MySQL metadata persistence and Dockerized deployment.',
    features: [
      'Secure file upload and download',
      'User-specific file access',
      'JWT authentication',
      'Role-Based Access Control',
      'RESTful file-management APIs',
      'MySQL metadata persistence',
      'Docker containerization',
    ],
    architecture: ['React Client', 'REST API', 'Spring Boot', 'Authentication / RBAC', 'File Service', 'MySQL Metadata'],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'React', 'Docker', 'JWT', 'RBAC'],
  },
  {
    id: 'smart-email-assistant',
    title: 'Smart Email Assistant',
    subtitle: 'AI-powered contextual email reply generation system',
    description:
      'Built an AI-powered Chrome extension that detects the active email thread and sends its context to a Spring Boot backend for intelligent, context-aware reply generation.',
    problem:
      'Manual email replies are time-consuming and often lack context-aware quality, especially across repeated threads.',
    solution:
      'Created a Chrome Extension that captures active email context and forwards it to a Spring Boot REST API integrated with Gemini and OpenAI for AI-generated contextual replies, secured by JWT and documented with Swagger.',
    features: [
      'Active email context detection',
      'Chrome Extension integration',
      'Spring Boot backend',
      'REST API communication',
      'Gemini integration',
      'OpenAI integration',
      'AI-generated contextual replies',
      'JWT-secured APIs',
      'Swagger/OpenAPI documentation',
    ],
    architecture: ['Email Thread', 'Chrome Extension', 'Spring Boot REST API', 'AI Integration Layer', 'Gemini / OpenAI', 'Generated Reply'],
    technologies: ['Java', 'Spring Boot', 'REST APIs', 'Gemini API', 'OpenAI API', 'Chrome Extension', 'JWT', 'Swagger'],
  },
  {
    id: 'realtime-chatting-app',
    title: 'Real-Time Chatting App',
    subtitle: 'Real-time messaging platform with AI-powered conversations',
    description:
      'Built a real-time chat application supporting instant bidirectional communication between multiple users using WebSocket and STOMP, with persistent chat history and AI-generated responses.',
    problem:
      'Traditional chat systems lack real-time interactivity and often miss opportunities to assist users with intelligent responses.',
    solution:
      'Implemented a Spring Boot backend with WebSocket and STOMP for bidirectional messaging, MySQL for persistent chat history, and Spring AI with Gemini integration for AI-generated responses, served through a responsive React frontend.',
    features: [
      'Real-time messaging',
      'Bidirectional WebSocket communication',
      'STOMP protocol',
      'Multi-user communication',
      'Persistent chat history',
      'MySQL persistence',
      'Spring Boot backend',
      'Spring AI',
      'Gemini integration',
      'Responsive React frontend',
    ],
    architecture: ['React Client', 'WebSocket / STOMP', 'Spring Boot', 'Message Service', 'MySQL'],
    aiWorkflow: ['User Message', 'Spring AI', 'Gemini', 'AI Response'],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'WebSocket', 'STOMP', 'Spring AI', 'Gemini', 'React'],
  },
];

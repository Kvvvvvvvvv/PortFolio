export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface ProjectCaseStudy {
  id: 'deepfake' | 'physiovision' | 'vuln-scanner';
  title: string;
  subtitle: string;
  tagline: string;
  badge?: string;
  tech: string[];
  repoUrl: string;
  problem: string;
  approach: string[];
  highlights: string[];
}

export interface HackathonWin {
  id: string;
  event: string;
  organizer?: string;
  placement: string;
  scale: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface LeadershipItem {
  id: string;
  role: string;
  organization: string;
  description: string;
}

export const PROFILE = {
  name: 'Keerthivasan E',
  headline: 'AI Software Developer',
  status: 'Open to internships (Jan–Jun 2027) or full-time roles from January 2027',
  openToLocations: 'Chennai & Bangalore',
  location: 'Chennai, Tamil Nadu',
  phone: '+91 73582 02572',
  phoneHref: 'tel:+917358202572',
  email: 'keerthivasaneofficial@gmail.com',
  emailHref: 'mailto:keerthivasaneofficial@gmail.com',
  resumePath: '/Keerthivasan_E_Resume.pdf',
  links: {
    github: 'https://github.com/Kvvvvvvvvv',
    linkedin: 'https://www.linkedin.com/in/keerthivasan-e-073211283/',
    leetcode: 'https://leetcode.com/u/blockshiftby1310/',
    tryhackme: 'https://tryhackme.com/p/Keerthivasan1310',
  },
  about: [
    'I am a B.Tech Computer Science student at VIT Chennai focused on building practical, production-minded AI software — from multimodal deepfake detection pipelines to real-time computer vision applications.',
    'With a strong foundation in cybersecurity and network analysis, I design backend services, APIs, and full-stack systems where reliability, performance, and security are built in from the start.',
  ],
  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'VIT Chennai',
      score: 'CGPA 9.00',
      year: 'Graduating May 2027',
    },
    {
      degree: '12th (HSC)',
      institution: 'Velammal Vidhyashram',
      score: '92%',
      year: '2023',
    },
    {
      degree: '10th (SSLC)',
      institution: 'Sree Gokulam Public School',
      score: '97%',
      year: '2021',
    },
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'walmart',
    role: 'SDE Intern',
    company: 'Walmart Global Tech',
    location: 'Bengaluru',
    period: 'May–Jul 2026',
    summary:
      'Built internal developer tooling and technical documentation while contributing to migration, scalability, and real-time features within an Agile engineering team.',
    highlights: [
      'Developed internal developer tooling and onboarding documentation to streamline engineering workflows.',
      'Contributed to service migration, scalability improvements, and real-time features in an Agile sprint environment.',
    ],
  },
  {
    id: 'dae-maps',
    role: 'Networking Intern',
    company: 'Department of Atomic Energy (MAPS)',
    location: 'Kalpakkam',
    period: 'May–Jun 2025',
    summary:
      'Focused on high-volume TCP/IP and DNS network traffic analysis, preprocessing, and anomaly detection for infrastructure monitoring.',
    highlights: [
      'Analyzed high-volume TCP/IP and DNS traffic using packet-level inspection, preprocessing, and anomaly detection.',
      'Aggregated network telemetry to identify traffic patterns and surface potential anomalies for infrastructure monitoring.',
    ],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'deepfake',
    title: 'Multimodal Deepfake Detection',
    subtitle: 'Pre-upload Media Verification System',
    tagline:
      'End-to-end multimodal deepfake detection classifying manipulated images and videos across visual, textual, and audio signals via FastAPI.',
    badge: 'HackSky Top 15 / 600+',
    tech: ['Python', 'FastAPI', 'ResNet18', 'BERT', 'PANNs'],
    repoUrl: 'https://github.com/Kvvvvvvvvv/Hacksky2.0',
    problem:
      'AI-generated and manipulated images and videos spread quickly across social media platforms before moderation can intervene. Single-modality detectors miss cross-modal artifacts across visuals, captions, and audio tracks.',
    approach: [
      'Designed a multimodal inference pipeline combining ResNet18 for visual feature extraction, BERT for textual feature representation, and PANNs for audio feature extraction.',
      'Built modular preprocessing, feature extraction, and classification pipelines served through a FastAPI backend.',
      'Integrated the detector into a social media workflow for pre-upload content verification, flagging manipulated media before publication.',
    ],
    highlights: [
      'Classifies both images and videos as authentic or manipulated using fused multimodal features.',
      'Built and demonstrated end-to-end at HackSky International Hackathon (Top 15 finalist out of 600+ teams).',
    ],
  },
  {
    id: 'physiovision',
    title: 'PhysioVision',
    subtitle: 'AI Posture Tracking for Remote Rehab',
    tagline:
      'Real-time camera-based physiotherapy assistant that evaluates exercise posture and range of motion with patient and therapist dashboards.',
    badge: 'DataSprint 25',
    tech: ['MediaPipe', 'OpenCV', 'FastAPI', 'React', 'SQLite'],
    repoUrl: 'https://github.com/prashhviji/powerhouse',
    problem:
      'At-home rehabilitation exercises are often repetitive and performed without live posture feedback, leading to poor form, low adherence, and limited visibility for physiotherapists monitoring patients remotely.',
    approach: [
      'Built a real-time computer vision pipeline using OpenCV and MediaPipe to extract joint coordinates, evaluate range of motion (ROM), and check exercise posture through the user’s camera.',
      'Added gamified scoring and corrective feedback to keep patients engaged during rehab sessions.',
      'Created dedicated patient and therapist dashboards powered by a FastAPI backend and SQLite database to track reps, progress, and session adherence history.',
    ],
    highlights: [
      'Real-time camera posture verification without specialized clinic hardware.',
      'Dual-role React interface enabling therapists to review remote patient session logs and adherence.',
    ],
  },
  {
    id: 'vuln-scanner',
    title: 'Web Vulnerability Scanner',
    subtitle: 'Containerized Full-Stack Security Scanner',
    tagline:
      'Automated full-stack web security scanner orchestrating Nmap, Nikto, and SQLMap with consolidated multi-format vulnerability reports.',
    tech: ['Flask', 'React', 'SQLite', 'Docker', 'Nmap', 'Nikto', 'SQLMap'],
    repoUrl: 'https://github.com/Kvvvvvvvvv/Web_Vulnerability_Scanner',
    problem:
      'Running reconnaissance and web vulnerability checks across separate CLI tools like Nmap, Nikto, and SQLMap is manual, error-prone, and produces fragmented outputs that are hard to track over time.',
    approach: [
      'Engineered a full-stack web scanner with a Flask backend, React frontend, and SQLite persistence, containerized with Docker for reproducible deployment.',
      'Automated Nmap, Nikto, and SQLMap execution alongside checks for XSS, SQL injection, LFI, Open Redirect, and SSL/TLS issues.',
      'Implemented CVSS severity assessment and consolidated exportable security reports (HTML, PDF, JSON, CSV) for clear remediation tracking.',
    ],
    highlights: [
      'Unified web UI and API to trigger scans, inspect findings, and export consolidated security reports.',
      'Dockerized architecture for consistent tool dependencies and isolated execution.',
    ],
  },
];

export const HACKATHON_WINS: HackathonWin[] = [
  {
    id: 'glytch',
    event: 'GLYTCH National Hackathon',
    placement: '1st Place',
    scale: '100+ teams',
    description:
      'Built a gamified remote psychotherapy solution integrating VR-assisted interactions and 3D modelling for an immersive mental wellness experience.',
  },
  {
    id: 'hacksky',
    event: 'HackSky International Hackathon',
    organizer: 'Kaspersky, MAHE Bengaluru',
    placement: 'Top 15 Finalist',
    scale: '600+ teams',
    description:
      'Built a social platform featuring multimodal deepfake detection and pre-upload content verification to identify manipulated images and videos.',
  },
  {
    id: 'cybernix',
    event: 'Cybernix CTF',
    placement: '1st Place',
    scale: '50+ teams',
    description:
      'Secured first place in a competitive Capture The Flag cybersecurity competition among 50+ college teams across Tamil Nadu.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AI / ML',
    items: ['PyTorch', 'ResNet18', 'BERT', 'PANNs', 'MediaPipe', 'OpenCV'],
  },
  {
    category: 'Languages',
    items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'C/C++', 'SQL'],
  },
  {
    category: 'Backend & Frontend',
    items: ['FastAPI', 'Flask', 'Node.js', 'React', 'REST APIs', 'WebSockets', 'SQLite', 'Cosmos DB'],
  },
  {
    category: 'Security',
    items: ['OWASP Top 10', 'Network Security', 'Cryptography', 'Threat Modeling'],
  },
  {
    category: 'Tools & DevOps',
    items: ['Docker', 'Git', 'Linux', 'AWS', 'Postman', 'Jira'],
  },
  {
    category: 'Core CS',
    items: ['Data Structures & Algorithms', 'Operating Systems', 'Computer Networks', 'System Design', 'OOP'],
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    id: 'ospc',
    role: 'Cybersecurity & Blockchain Lead',
    organization: 'Open Source Programming Club',
    description:
      'Led technical initiatives, mentored club members in cybersecurity and blockchain, and organized CTFs and hackathons.',
  },
  {
    id: 'acm',
    role: 'Advisory Member',
    organization: 'ACM-VIT Chennai',
    description:
      'Coordinated technical events, hands-on workshops, and student technical engagement.',
  },
  {
    id: 'cyscom',
    role: 'Content Member',
    organization: 'Cyscom',
    description:
      'Published cybersecurity news updates, authored technical blogs, and helped manage community content.',
  },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'skills', label: 'Skills' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'contact', label: 'Contact' },
] as const;

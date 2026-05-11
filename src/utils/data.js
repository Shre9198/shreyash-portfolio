// All resume data - single source of truth
export const profile = {
  name: 'Shreyash Pandey',
  title: 'Software Developer - B.Tech 2026',
  tagline: 'Building production software with structured problem solving - from REST APIs to ADAS AI concepts.',
  location: 'Kanpur, India',
  email: 'shreyashp098@gmail.com',
  phone: '+91 9198661729',
  linkedin: 'https://linkedin.com/in/shreyash-pandey',
  github: 'https://github.com/Shre9198',
  resumeUrl: '/Shreyash_Pandey_Resume.pdf',
  avatar: '/avatar.jpg',
};

export const summary = `B.Tech Computer Science Engineer (2026, CGPA: 7.0/10) with 6+ months building production software across the full SDLC. Hands-on in studying system flows, root cause analysis, automated test case design, and accurate technical documentation. Strong understanding of ADAS and Autonomous Vehicle AI concepts with foundations in embedded systems, C/C++, and real-time system design. Completed the McKinsey Forward Programme - bringing structured problem solving and data-driven decision making to every engineering challenge.`;

export const skills = {
  Languages: ['Python', 'C', 'C++', 'Java', 'JavaScript (ES6+)', 'TypeScript', 'SQL'],
  'ADAS & AV AI': ['Lane Keeping', 'Obstacle Detection', 'Adaptive Cruise', 'Sensor Fusion', 'CAN / LIN', 'Real-time Systems', 'Coordinate Transforms'],
  'Software Engineering': ['Full SDLC', 'OOP', 'Modular Design', 'Root Cause Analysis', 'Performance Profiling', 'TDD', 'Automated Testing', 'QA'],
  'Tools & Platforms': ['Git', 'Linux / Bash', 'Docker', 'CI/CD', 'Postman', 'Node.js', 'Express.js', 'MongoDB', 'MSSQL', 'Firebase', 'REST APIs'],
};

export const skillIcons = [
  { label: 'React', color: '#3ddca0' },
  { label: 'Node.js', color: '#7ef0c6' },
  { label: 'Python', color: '#ffc266' },
  { label: 'C/C++', color: '#ff8a65' },
  { label: 'MongoDB', color: '#3ddca0' },
  { label: 'Docker', color: '#ffd58a' },
  { label: 'Git', color: '#ff6b4a' },
  { label: 'TypeScript', color: '#f5a524' },
  { label: 'Linux', color: '#7ef0c6' },
  { label: 'AI / ML', color: '#ff6b4a' },
];

export const experience = [
  {
    role: 'Software Engineer Intern',
    company: 'RCPL',
    period: 'Mar 2025 - Present',
    points: [
      'Architected 10+ production REST APIs using Node.js / Express.js powering core business workflows.',
      'Refactored O(n^2) bottlenecks down to O(n log n), cutting average response time by ~30%.',
      'Automated data workflows via Python scripts, reducing manual effort by ~40%.',
      'Designed automated test cases and authored crisp technical documentation for cross-team handoff.',
    ],
  },
];

export const projects = [
  {
    name: 'TalentSync',
    sub: 'AI Interview Preparation Platform',
    desc: 'Full-stack platform that ingests JD + resume, runs server-side PDF parsing and produces an AI-powered readiness report and tailored question bank.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'JWT', 'Google OAuth', 'Puppeteer', 'Vercel'],
    accent: '#ff6b4a',
    link: 'https://github.com/Shre9198',
  },
  {
    name: 'Netflix-GPT',
    sub: 'AI-Powered Movie Discovery',
    desc: 'Conversational movie discovery experience - natural-language search backed by GPT, real-time recommendations and Firebase auth.',
    stack: ['React', 'Redux', 'Firebase', 'OpenAI GPT', 'Tailwind CSS'],
    accent: '#f5a524',
    link: 'https://github.com/Shre9198',
  },
  {
    name: 'Interview Prep CLI',
    sub: 'Open-source OOP Toolkit',
    desc: 'A Python OOP toolkit for self-driven coding practice - clean modular design, quality discipline and progress tracking.',
    stack: ['Python', 'OOP', 'CLI', 'Pytest'],
    accent: '#3ddca0',
    link: 'https://github.com/Shre9198',
  },
];

export const education = [
  {
    school: 'Kanpur Institute of Technology',
    degree: 'B.Tech - Computer Science & Engineering',
    period: 'Aug 2022 - May 2026',
    cgpa: '7.0 / 10',
    coursework: ['DSA', 'OS', 'Computer Architecture', 'OOP', 'DBMS', 'AI', 'Embedded Systems', 'Software Engineering', 'Linear Algebra', 'Signal Processing'],
  },
];

export const achievements = [
  { title: 'Hackathon Finalist - Top 1.5%', detail: '4th of 300+ teams - Aviothic Hackathon 1.0' },
  { title: 'McKinsey Forward Programme', detail: 'Structured problem solving & data-driven decision making (2024)' },
  { title: '100+ DSA Problems Solved', detail: 'LeetCode & GeeksforGeeks' },
  { title: 'Student Placement Coordinator', detail: 'Mar 2025 - May 2026' },
  { title: 'Peer Mentor', detail: 'DSA & System Design' },
];

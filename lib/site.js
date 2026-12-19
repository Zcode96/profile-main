// All page content lives here, so it is easy to update in one place.

export const profile = {
  name: 'Yididiya Abayneh',
  role: 'Full-stack developer with a security mindset',
  location: 'Addis Ababa, Ethiopia',
  email: 'yididiyaabayneh0@gmail.com',
  phone: '+251 907 456 768',
  github: 'https://github.com/Zcode96',
  linkedin: 'https://linkedin.com/in/yididiya-abayneh-7b2981288',
  cv: 'https://drive.google.com/file/d/1VeR1Q9Fm8WHfb_xk7TvB4gmfXvXFHpQO/view?usp=sharing',
}

export const focusAreas = [
  {
    key: 'web',
    title: 'Full-stack web',
    text: 'React and Next.js front ends on Node.js and Express APIs, with MongoDB, PostgreSQL or SQLite, written in TypeScript.',
  },
  {
    key: 'security',
    title: 'Defensive security',
    text: 'Log analysis, file integrity monitoring, HTTP security headers, vulnerability assessment and secure API design.',
  },
  {
    key: 'telecom',
    title: 'Telecom and signals',
    text: 'Channel coding, DTMF detection, cell KPI analysis, MIMO simulation and a CNN for modulation classification.',
  },
]

export const experience = [
  {
    role: 'Intern',
    org: 'Decodelabs',
    period: 'Jun 2026 – Jul 2026',
    points: [
      'Built defensive security scripts in a hands-on industry internship.',
      'Wrote password entropy and complexity checks, and researched exploit vectors and timing attacks.',
    ],
  },
  {
    role: 'Volunteer Mentor',
    org: 'Technovation Girls',
    period: 'Jan 2026 – Apr 2026',
    points: [
      'Mentored high school girls through the Technovation curriculum.',
      'Guided teams with a co-mentor as they built technical solutions for a global competition.',
    ],
  },
  {
    role: 'Digital Content Volunteer',
    org: 'Ladies in Network Design',
    period: 'May 2025 – Present',
    points: [
      "Designed digital content and branding materials for the organization's online presence.",
      'Worked with the team to keep visuals consistent across communication platforms.',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    org: 'Young Cyber Knights Foundation',
    period: 'Apr 2025 – Jun 2025',
    points: [
      'Performed vulnerability assessments through ethical hacking projects.',
      'Applied system security and defense techniques in hands-on projects.',
    ],
  },
]

export const projects = [
  {
    title: 'log-sentinel',
    category: 'Security',
    text: 'Detects SSH brute force, SQL injection, path traversal and scanners in auth and web access logs.',
    stack: ['Python', 'pytest'],
    code: 'https://github.com/Zcode96/log-sentinel',
  },
  {
    title: 'secure-notes-api',
    category: 'Security',
    text: 'Notes REST API with JWT auth, bcrypt password hashing, input validation, rate limiting and per-user access control.',
    stack: ['TypeScript', 'Express', 'SQLite'],
    code: 'https://github.com/Zcode96/secure-notes-api',
  },
  {
    title: 'header-audit',
    category: 'Security',
    text: "Command-line tool that grades a website's HTTP security headers and cookie flags from A to F.",
    stack: ['TypeScript', 'Node.js'],
    code: 'https://github.com/Zcode96/header-audit',
  },
  {
    title: 'split-it',
    category: 'Full-stack',
    text: 'Group expense splitter that works out the fewest payments needed to settle everyone up.',
    stack: ['React', 'TypeScript', 'Express'],
    code: 'https://github.com/Zcode96/split-it',
  },
  {
    title: 'Real-time IoT Monitoring',
    category: 'Full-stack',
    text: 'Live sensor dashboard streamed over Server-Sent Events, with threshold alerts and history charts.',
    stack: ['Next.js', 'TypeScript', 'Recharts'],
    code: 'https://github.com/Zcode96/Real-time-IoT-monitoring-platform',
    demo: 'https://v0-real-time-iot-monitoring-platfor.vercel.app',
  },
  {
    title: 'Mood Tracker',
    category: 'Full-stack',
    text: 'Daily mood check-ins with notes and trend charts, behind Supabase auth with row level security.',
    stack: ['Next.js', 'TypeScript', 'Supabase'],
    code: 'https://github.com/Zcode96/mood-tracking-app',
    demo: 'https://v0-mood-tracking-app-tau.vercel.app',
  },
  {
    title: 'channel-coding-lab',
    category: 'Telecom',
    text: 'Bit error rate simulation of Hamming (7,4) and a convolutional code with Viterbi decoding over AWGN.',
    stack: ['Python', 'NumPy'],
    code: 'https://github.com/Zcode96/channel-coding-lab',
  },
  {
    title: 'cell-kpi-analyzer',
    category: 'Telecom',
    text: 'Cleans mobile network cell KPI data and flags drop-rate, congestion and throughput problems.',
    stack: ['Python', 'pandas'],
    code: 'https://github.com/Zcode96/cell-kpi-analyzer',
  },
  {
    title: 'MIMO Communication System',
    category: 'Telecom',
    text: 'Simulation of a multiple-input multiple-output link: channel capacity, bit error rate and spatial multiplexing.',
    stack: ['MATLAB', 'Simulink'],
    demo: 'https://69f21c64b343fb148a89de9e--ornate-palmier-741261.netlify.app/',
  },
]

export const skills = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL'] },
  { group: 'Web', items: ['React', 'Next.js', 'Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Tailwind CSS'] },
  { group: 'Security and networking', items: ['Vulnerability assessment', 'Network hardening', 'Wireshark', 'Nmap', 'Kali Linux', 'Cisco Packet Tracer'] },
  { group: 'Data and signals', items: ['NumPy', 'pandas', 'Matplotlib', 'MATLAB', 'Proteus'] },
  { group: 'Tools', items: ['Git', 'GitHub Actions', 'Docker', 'Linux administration', 'Vitest', 'pytest'] },
]

export const certifications = [
  'Cisco CyberOps, Honor Graduate',
  'Cisco Network Security, Honor Graduate',
  'Cisco Python, Honor Graduate',
  'Cisco Network Essentials',
  'Full Stack Software Developer Program, AAU/CTBE',
  'Data Literacy, 365 Data Science',
]

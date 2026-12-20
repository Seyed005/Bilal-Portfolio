export const profile = {
  name: 'Seyed Ismail Bilal',
  shortName: 'SIB',
  role: 'Cyber Security Undergraduate',
  subtitle: 'Aspiring Penetration Tester',
  tagline:
    'Cyber Security student focused on penetration testing, vulnerability assessment and practical security research.',
  email: 'seyedseyed703@gmail.com',
  phone: '+91 8015386694',
  location: 'Chennai, Tamil Nadu, India',
  availability: 'Open to Penetration Testing Internship',
  availabilityDetails: [
    'Penetration Testing',
    'Network Security',
    'Web Application Security',
  ],
  image: '/profile.webp',
  resumeUrl: '/resume.pdf',
  socials: {
    github: 'https://github.com/Seyed005',
    linkedin: 'https://www.linkedin.com/in/seyed-ismail-bilal-s',
    email: 'mailto:seyedseyed703@gmail.com',
  },
}

export const roles = [
  'Penetration Tester',
  'Security Engineer',
  'VAPT Analyst',
  'Cybersecurity Researcher',
  'Offensive Security Enthusiast',
  'Red Team Enthusiast',
]

export const about = {
  bio: [
    'I am Seyed Ismail Bilal, pursuing a B.Tech in Computer Science and Engineering (Cyber Security) at Bharath Institute of Higher Education and Research (2023–2027, CGPA 8.3). I am working toward a career in penetration testing, with a focus on careful assessment, clear evidence, and responsible reporting.',
    'I completed a cybersecurity internship at DGInternhub (August–November 2026), contributing to vulnerability assessments, network scans, traffic monitoring, and security documentation. I continue to build practical skills through authorized labs and TryHackMe learning paths.'
  ],
  objective:
    'Seeking a penetration testing internship where I can contribute my network reconnaissance, vulnerability assessment, Linux, and web security fundamentals under mentorship while developing into a reliable penetration tester.',
  education: {
    degree: 'B.Tech Computer Science Engineering',
    specialization: 'Cyber Security',
    institution: 'Bharath Institute of Higher Education and Research',
    status: '2023–2027 · CGPA 8.3',
  },
  focus: [
    'Penetration Testing Fundamentals',
    'Network Reconnaissance',
    'Vulnerability Assessment',
    'Web Application Security',
    'Traffic Analysis',
    'CTF Practice',
  ],
}

export const skills = [
  {
    category: 'Offensive Security',
    items: ['Penetration Testing Fundamentals', 'Web Application Security', 'Vulnerability Assessment', 'Network Reconnaissance', 'OWASP concepts'],
  },
  {
    category: 'Security Tools',
    items: ['Nmap', 'Burp Suite', 'Metasploit', 'Wireshark', 'OWASP ZAP', 'Nikto', 'Gobuster', 'Hashcat', 'John the Ripper'],
  },
  {
    category: 'Programming & Automation',
    items: ['Python', 'Bash', 'C', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    category: 'Systems & Networking',
    items: ['Linux', 'Kali Linux', 'Windows', 'TCP/IP', 'DNS', 'HTTP/HTTPS', 'OSI Model'],
  },
  {
    category: 'AI & Security Research',
    items: ['Shadow AI Security Gateway — README-documented design concept', 'LLM-assisted security concepts', 'Code analysis', 'Security automation'],
  },
]

export const projects = [
  {
    title: 'Isolated Network Security Assessment',
    category: 'AUTHORIZED LAB ASSESSMENT',
    highlight: '23 → 17 open TCP ports',
    problem: 'The intentionally vulnerable Metasploitable 2 lab exposed legacy services that needed to be assessed and safely reduced.',
    solution: 'Enumerated services with Nmap, reviewed network traffic in Wireshark, disabled selected legacy services, and verified the changes with a repeat scan.',
    result: 'Verified the exposed TCP-port count fell from 23 to 17 (about 26%) in the isolated lab.',
    description:
      'Assessed Metasploitable 2 in an isolated VirtualBox host-only lab. Combined Nmap enumeration, vulnerability checks, and Wireshark analysis; hardened FTP, Telnet, and legacy R-services, then verified exposure fell from 23 to 17 open TCP ports (~26%).',
    technologies: ['Nmap', 'Wireshark', 'Kali Linux', 'Vulnerability Assessment', 'Hardening'],
    github: 'https://github.com/Seyed005/cybersecurity-week-3-network-security',
    live: null,
    featured: true,
    image: '/projects/evidence/nmap-23-open-ports.png',
    imageAlt: 'Nmap service enumeration captured in the isolated Metasploitable 2 lab',
    visualLabel: 'SOURCE REPOSITORY SCREENSHOT',
    screenshots: [
      { src: '/projects/evidence/nmap-23-open-ports.png', alt: 'Nmap output showing open TCP services in the isolated Metasploitable 2 lab', caption: 'Nmap service enumeration · authorized host-only lab' },
      { src: '/projects/evidence/wireshark-dns-filter.png', alt: 'Wireshark display filter showing a DNS query and response inside the host-only lab', caption: 'Wireshark DNS packet inspection · isolated capture' },
    ],
    accent: 'from-cyan-950 to-blue-700',
  },
  {
    title: 'CryptoHunter — CTF Analysis Toolkit',
    category: 'SECURITY TOOLING · CTF',
    highlight: 'Python CLI · modular analysis',
    problem: 'CTF challenges often combine encodings, ciphers, and cryptographic primitives, making repeatable analysis useful.',
    solution: 'A modular Python CLI provides decoders, classical-cipher solvers, cryptanalysis modules, and guarded web-challenge analysis.',
    result: 'Resource bounds and fail-closed behavior are documented; active Masscan execution remains disabled.',
    description:
      'A Python toolkit for CTF cryptanalysis and challenge solving, spanning encoding detection, classical ciphers, RSA/ECC/lattice/PRNG attack modules, and guarded web-challenge analysis. Resource bounds and fail-closed behavior are documented; active Masscan execution remains disabled.',
    technologies: ['Python', 'Cryptanalysis', 'CTF', 'CLI', 'Pytest'],
    github: 'https://github.com/Seyed005/cryptohunter',
    live: null,
    featured: true,
    image: '/projects/cryptohunter.svg',
    imageAlt: 'CryptoHunter project illustration, not a terminal screenshot',
    visualLabel: 'PROJECT VISUALIZATION',
    accent: 'from-violet-950 to-fuchsia-800',
  },
  {
    title: 'Shadow AI Security Gateway',
    category: 'ARCHITECTURE CONCEPT',
    highlight: 'Public repo: README only',
    problem: 'Prompts and uploaded files can unintentionally expose personal data, credentials, or confidential information to external AI services.',
    solution: 'The repository documents a proposed gateway architecture for input screening, risk scoring, allow/sanitize/block decisions, output review, and privacy-aware audit logging.',
    result: 'The public README describes the design and proposed workflow; this portfolio does not claim verified runtime behavior or present a live demo.',
    description:
      'A README-documented architecture for a multimodal AI security gateway with red/purple-team feedback. This card summarizes the published design only; implementation behavior is not asserted here.',
    technologies: ['Security Architecture', 'Prompt Privacy', 'Risk Scoring', 'Red/Purple Team Design'],
    github: 'https://github.com/Seyed005/Shadow---AI',
    live: null,
    featured: false,
    image: '/projects/shadow-ai-concept.svg',
    imageAlt: 'Concept illustration of the README-documented Shadow AI gateway, not a product screenshot',
    visualLabel: 'CONCEPT VISUAL · README-ONLY REPOSITORY',
    accent: 'from-slate-800 to-slate-500',
  },

]

/**
 * Certificate metadata matched to discovered image filenames via `match` keywords.
 * Image files themselves are never listed here — they are scanned from public/certificates/.
 */
export const certificateCatalog = [
  {
    match: ['nptel'],
    title: 'NPTEL Ethical Hacking',
    issuer: 'NPTEL (IIT Kharagpur)',
    date: 'Jul–Oct 2025',
    featured: true,
    order: 1,
  },
  {
    match: ['cnsp'],
    title: 'Certified Network Security Practitioner (CNSP)',
    issuer: 'The SecOps Group',
    date: '19 Nov 2025',
    featured: true,
    order: 2,
  },
  {
    match: ['oracle'],
    title: 'Oracle Certified Foundations Associate',
    issuer: 'Oracle University',
    date: '22 Oct 2025',
    featured: true,
    order: 3,
  },
  {
    match: ['thm101', 'cyber-security-101', 'cybersecurity-101'],
    title: 'TryHackMe Cyber Security 101',
    issuer: 'TryHackMe',
    date: '28 Jun 2026',
    featured: true,
    order: 4,
  },
  {
    match: ['presecurity', 'pre-security'],
    title: 'TryHackMe Pre Security',
    issuer: 'TryHackMe',
    date: '13 Jun 2026',
    featured: false,
    order: 5,
  },
  {
    match: ['crtom', 'red-team-operations'],
    title: 'Certified Red Team Operations Management (CRTOM)',
    issuer: 'Red Team Leaders',
    date: '',
    featured: false,
    order: 6,
  },
  {
    match: ['windows-command', 'windows_command'],
    title: 'Windows Command Mastery for Ethical Hackers',
    issuer: 'Udemy',
    date: '20 Dec 2025',
    featured: false,
    order: 10,
  },
  {
    match: ['offensive-agent', 'offensive_agent'],
    title: 'Offensive Agent AI Course',
    issuer: 'Red Team Leaders',
    date: '20 Dec 2025',
    featured: false,
    order: 11,
  },
  {
    match: ['cpps'],
    title: 'Certified Phishing Prevention Specialist (CPPS)',
    issuer: 'Hack & Fix',
    date: '18 Dec 2025',
    featured: false,
    order: 12,
  },
  {
    match: ['ccep'],
    title: 'Certified Cybersecurity Educator Professional (CCEP)',
    issuer: 'Red Team Leaders',
    date: '27 Nov 2025',
    featured: false,
    order: 13,
  },
]

export const certificationsSection = {
  eyebrow: '04 / Certifications',
  title: 'Certifications',
  description:
    'A collection of industry-recognized certifications and practical learning achievements demonstrating my continuous commitment to cybersecurity, networking, penetration testing and offensive security.',
}

export const certificationStats = {
  learningAreas: [
    'Networking',
    'Web Security',
    'Linux',
    'Ethical Hacking',
    'Cloud',
    'AI Security',
  ],
  careerFocus: [
    'Penetration Testing',
    'Security Research',
    'Offensive Security',
  ],
}

/** @deprecated Prefer certificateCatalog + virtual:certificates discovery */
export const certifications = certificateCatalog.map(
  ({ title, issuer, date, featured }) => ({
    title,
    issuer,
    year: date,
    featured,
    description: `${issuer}${date ? ` · ${date}` : ''}`,
  }),
)

export const experience = [
  {
    title: 'Cybersecurity Intern',
    company: 'DGInternhub',
    type: 'Internship',
    period: 'August–November 2026',
    description:
      'Contributed to vulnerability assessment, network reconnaissance, packet analysis, and security documentation as part of a cybersecurity internship.',
    highlights: [
      'Helped assess vulnerabilities and document issues for tracking and remediation.',
      'Scanned networks for weak points and recorded relevant findings.',
      'Used Wireshark to inspect traffic and investigate suspicious packets.',
      'Helped set up network security protocols to reduce unauthorized-access risk.',
      'Prepared incident-response notes and security-audit reports; gained exposure to incident handling in Linux.'
    ],
  },
  {
    title: 'Open to Internship',
    company: 'Seeking Opportunities',
    type: 'Availability',
    description:
      'Actively seeking cybersecurity internships in Penetration Testing, SOC operations, and Application Security — remote or on-site — with mentorship and real assessment work.',
  },
]

export const achievements = [
  {
    category: 'CTF CHALLENGES',
    title: 'TryHackMe Ruby League — 1st Place',
    description: 'Placed first in the TryHackMe Ruby League through hands-on room completion and competitive ranking.',
    outcome: '1st place',
  },
  {
    category: 'GUIDED SECURITY LEARNING',
    title: 'TryHackMe Learning Paths',
    description: 'Completed multiple learning paths covering cybersecurity fundamentals, networking, and practical security labs.',
    outcome: 'Completed multiple learning paths',
  },
  {
    category: 'WEB APPLICATION SECURITY',
    title: 'Hands-on Web Security Labs',
    description: 'Ongoing practice with web application security labs informed by OWASP concepts and vulnerability assessment techniques.',
    tools: ['OWASP concepts'],
  },
  {
    category: 'NETWORK SECURITY',
    title: 'Isolated Network Security Assessment',
    description: 'Scanned and reviewed services and traffic in an authorized host-only lab, then verified service hardening with a repeat scan.',
    tools: ['Nmap', 'Wireshark', 'Kali Linux'],
    outcome: 'Verified exposed TCP ports reduced from 23 to 17 in the isolated lab.',
    href: 'https://github.com/Seyed005/cybersecurity-week-3-network-security',
    linkLabel: 'View assessment project',
  },
  {
    category: 'LINUX & SECURITY TOOLS',
    title: 'Practical Linux Labs',
    description: 'Hands-on Linux practice for security workflows, including shell use, system inspection, and lab environment management.',
  },
  {
    category: 'ONGOING PRACTICE',
    title: 'Capture The Flag Practice',
    description: 'Ongoing CTF practice focused on problem-solving in offensive and defensive security scenarios.',
  },
]

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Technical Arsenal', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Hands-on Experience', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const seo = {
  title: 'Seyed Ismail Bilal — Cyber Security Student',
  description:
    'Cyber Security student focused on penetration testing, vulnerability assessment and practical security research.',
}

/**
 * ALL the words on the site live here. Edit this file to change content.
 * Written for non-technical readers first; technical words get a hover explanation
 * (see GLOSSARY at the bottom).
 */

export const PROFILE = {
  name: 'Dedeepya Sepuri',
  title: 'Frontend Developer · Angular · Full-Stack',
  location: 'Hyderabad, India',
  email: 'dedeepyasepuri@gmail.com',
  phone: '+91 6300164413',
  linkedin: 'https://www.linkedin.com/in/dedeepya-sepuri',
  github: 'https://github.com/SepuriDedeepya',
  resume: 'Dedeepya_Sepuri_Frontend_dev.pdf',
  status: 'Open to new opportunities',
  headline: 'Engineering Interfaces. Enabling Experiences.',
  intro:
    'I engineer responsive, performance-conscious web applications that translate complex business workflows into intuitive digital experiences. With 2+ years of development experience, my work spans reusable UI architecture, enterprise applications, performance optimization and end-to-end product development.',
  languages: [
    { name: 'Telugu', level: 'Fluent' },
    { name: 'English', level: 'Fluent' },
    { name: 'Hindi', level: 'Conversational' }
  ]
};

export const NAV = [
  { id: 'home', label: 'Home', targets: ['home'] },
  { id: 'journey', label: 'Journey', targets: ['journey', 'growth'] },
  { id: 'experience', label: 'Experience', targets: ['experience'] },
  { id: 'projects', label: 'Projects', targets: ['projects'] },
  { id: 'skills', label: 'Skills', targets: ['skills'] },
  { id: 'contact', label: 'Contact', targets: ['contact'] }
];

/** Months of work at the current job, worked out when the page opens. */
export function monthsSince(year: number, monthIndex: number, now = new Date()): number {
  return Math.max(1, (now.getFullYear() - year) * 12 + (now.getMonth() - monthIndex) + 1);
}
export function durationLabel(months: number): string {
  const y = Math.floor(months / 12);
  const m = months % 12;
  const parts: string[] = [];
  if (y) parts.push(`${y} yr${y > 1 ? 's' : ''}`);
  if (m) parts.push(`${m} mo`);
  return parts.join(' ') || '1 mo';
}

export const GLANCE = [
  { value: 2, suffix: '+', label: 'years of engineering experience' },
  { value: 20, suffix: '+', label: 'production modules delivered' },
  { value: 25, suffix: '%', label: 'reduction in unnecessary UI updates' },
  { value: 35, suffix: '%', label: 'reduction in form validation errors' }
];

// ------------------------------------------------------------------ story

export const JOURNEY = [
  {
    when: '2019 – 2023',
    title: 'Learning to break big problems down',
    text:
      'An electronics and communication degree taught me to split a hard problem into small parts and test each one. I added structured problem solving in C and a software-engineering simulation with HPE along the way.',
    mood: 'Curious'
  },
  {
    when: 'Aug 2024',
    title: 'First real product team',
    text:
      'I joined Cyepro Solutions as an Associate Software Engineer. In my first year I built more than 15 working parts of a large business application, and five reusable building blocks the whole team could use.',
    mood: 'Eager'
  },
  {
    when: '2025',
    title: 'Making it faster and safer',
    text:
      'I went back to my own earlier work and improved it: calmer screens that do less needless work, and forms that guide people instead of scolding them.',
    mood: 'Sharper'
  },
  {
    when: 'Mar 2026',
    title: 'Owning whole products',
    text:
      'At OZRIT AI Solutions I now work on complete products, from what the user sees to the database behind it: a studio platform, a community portal and an operations system.',
    mood: 'Trusted'
  },
  {
    when: 'Next',
    title: 'A culture of continuous excellence',
    text:
      'I seek an environment where engineering excellence is a shared pursuit, thoughtful collaboration drives better outcomes, and constructive feedback shapes continuous growth. A place where I can contribute meaningfully, challenge conventions, and evolve alongside ambitious minds.',
    mood: 'Ready'
  }
];

export const GROWTH = [
  {
    area: 'Reusable architecture',
    then: 'Each screen was built individually, from scratch.',
    now: 'I design small reusable components, so each new screen takes hours rather than days.',
    proof: '5+ reusable UI components'
  },
  {
    area: 'Performance optimization',
    then: 'My focus was on getting each feature to work.',
    now: 'I measure how much work a page performs and remove what it does not need.',
    proof: '25% reduction in unnecessary UI updates'
  },
  {
    area: 'Form validation',
    then: 'Input was checked only after users made mistakes.',
    now: 'I design forms around the underlying data rules, so users are guided before an error occurs.',
    proof: '35% reduction in form validation errors'
  },
  {
    area: 'Full-stack scope',
    then: 'My work stayed on the visible side of the product.',
    now: 'I also build the server and database behind it, which gives me an understanding of the complete path.',
    proof: 'Full-stack delivery on a live operations system'
  }
];

export const HABITS = [
  { title: 'Build to learn', text: 'I built a private AI document chatbot on my own time, just to understand how it works.' },
  { title: 'Revisit my own work', text: 'I reopen older code and improve it. Over ten older screens were rebuilt this way.' },
  { title: 'Ask why first', text: 'Before building, I ask what problem the person is solving. The best answer is often a smaller one.' },
  { title: 'Learn from reviews', text: 'Code reviews are my fastest teacher. I ask questions and write down what I learn.' }
];

export const BRING = [
  { title: 'Calm, clear screens', text: 'Interfaces that make busy work feel simple.' },
  { title: 'Reliable delivery', text: 'Work that ships, and keeps working after it ships.' },
  { title: 'Honest communication', text: 'Plain updates, early flags, no surprises.' },
  { title: 'Steady growth', text: 'Someone who gets better every quarter and shares what she learns.' }
];

export const QUOTE = 'Quiet growth, meaningful progress.';

// ------------------------------------------------------------------ work

export const OZRIT = { start: { year: 2026, month: 2 } }; // March 2026 (month index 2)

export const EXPERIENCE = [
  {
    id: 'ozrit',
    company: 'OZRIT AI Solutions',
    role: 'Frontend Developer · Angular',
    period: 'Mar 2026 – Present',
    live: true,
    place: 'Hyderabad, India',
    summary:
      'Engineering multi-tenant products across multiple customer environments: 20+ production modules covering user roles, subscriptions, live video and community tools.',
    points: [
      'Designed a multi-tenant studio platform where photographers share event albums with their clients through a streaming-style player.',
      'Developed a community portal with digital gate passes, facility booking and live audio and video calls.',
      'Developed operations screens and the supporting server for an industrial tools business.',
      'Established reusable form and screen patterns to accelerate feature delivery.'
    ],
    tools: ['Angular', 'TypeScript', 'Node.js', 'MySQL', 'Agora WebRTC']
  },
  {
    id: 'cyepro',
    company: 'Cyepro Solutions',
    role: 'Associate Software Engineer · Angular',
    period: 'Aug 2024 – Feb 2026',
    live: false,
    place: 'Hyderabad, India',
    summary:
      'Developed enterprise-grade interfaces for a multi-organization platform, where each organization operates under its own rules.',
    points: [
      'Delivered 15+ feature modules and 5+ reusable UI components.',
      'Optimized 10+ existing screens to remove unnecessary processing, achieving a 25% reduction in redundant UI updates.',
      'Built 30+ data-driven screens with rule-based form validation, reducing form validation errors by 35%.',
      'Implemented Excel and PDF exports and resolved cross-browser compatibility issues ahead of production release.'
    ],
    tools: ['Angular', 'TypeScript', 'RxJS', 'Reactive Forms', 'REST API']
  }
];

export type DemoType = 'ott' | 'webrtc';
export const PROJECTS = [
  {
    id: 'studio',
    title: 'Studio Management Platform',
    kind: 'Web platform',
    filter: 'Products',
    period: '2026 · OZRIT AI Solutions',
    problem: 'Photo and video studios had no tidy way to share event memories with clients, and no control over who sees what.',
    built: 'A multi-tenant platform where each studio manages its own clients and media, and clients watch albums in a streaming-style player.',
    outcome: 'Several studios share one platform while each client sees only their own albums.',
    tools: ['Angular', 'TypeScript', 'RBAC', 'Video'],
    demo: 'ott' as DemoType | null
  },
  {
    id: 'pravesham',
    title: 'Pravesham Community Portal',
    kind: 'Web platform',
    filter: 'Products',
    period: '2026 · OZRIT AI Solutions',
    problem: 'Visitor entry at gated communities depends on phone calls and paper registers.',
    built: 'A resident portal with digital gate passes, facility booking and live audio and video calls between the gate and a flat.',
    outcome: 'A visitor can be approved in a live call, and a facility slot can never be double-booked.',
    tools: ['Angular', 'Agora WebRTC', 'Reactive Forms'],
    demo: 'webrtc' as DemoType | null
  },
  {
    id: 'erp',
    title: 'JSK Tools Operations System',
    kind: 'Full-stack',
    filter: 'Full-stack',
    period: '2025 – 2026 · OZRIT AI Solutions',
    problem: 'A tools business needed one place to track stock and orders, and to see who changed what.',
    built: 'The screens and the server behind them: inventory, orders, reports and role-based access, on a structured database.',
    outcome: 'Stock, orders and reports live in one system, with lists that stay fast as data grows.',
    tools: ['Angular', 'Node.js', 'Express', 'MySQL'],
    demo: null as DemoType | null
  },
  {
    id: 'rag',
    title: 'Private AI Document Chat',
    kind: 'Self-driven research',
    filter: 'Research',
    period: '2025 · R&D',
    problem: 'Teams want to ask questions of their own documents without sending them to an outside service.',
    built: 'A chat app that answers from your documents, using an AI model that runs on your own machine.',
    outcome: 'Documents never leave the machine, and answers appear as they are written.',
    tools: ['Angular', 'Java', 'Spring Boot', 'Local AI model'],
    demo: null as DemoType | null
  }
];
export const PROJECT_FILTERS = ['All', 'Products', 'Full-stack', 'Research'];

// ------------------------------------------------------------------ skills

export const SKILL_LEVELS = [
  {
    level: 'Primary Expertise',
    note: 'Technologies used in regular development',
    items: ['Angular', 'TypeScript', 'RxJS', 'Reactive Forms', 'HTML & CSS']
  },
  {
    level: 'Applied Proficiency',
    note: 'Technologies applied in production work',
    items: ['Node.js & Express', 'MySQL', 'REST API', 'Git & GitHub', 'Agora WebRTC']
  },
  {
    level: 'Working Knowledge',
    note: 'Exposure, with continued skill development',
    items: ['Java & Spring Boot', 'Oracle', 'AWS basics', 'Local AI models']
  }
];

export const CREDENTIALS = [
  { title: 'Software Engineering Virtual Simulation', by: 'HPE (via Forage)', text: 'Designing and testing web services.' },
  { title: 'Career Edge: Young Professional', by: 'TCS iON', text: 'Workplace communication and professional skills.' },
  { title: 'Problem Solving Using C', by: 'APSSDC', text: 'Breaking problems into clear, testable steps.' }
];

export const EDUCATION = {
  degree: 'B.Tech, Electronics & Communication Engineering',
  period: '2019 – 2023',
  institution: 'Sai Rajeswari Institute of Technology (SRIT), Proddatur, Andhra Pradesh'
};

// ------------------------------------------------------------------ hover glossary

export const GLOSSARY: Record<string, string> = {
  'multi-tenant': 'One product serving many customers at once, with each customer’s data kept separate.',
  'rbac': 'Role-based access: what you can see or do depends on your role.',
  'ott': 'The streaming-service style of viewing, like a film or series app.',
  'agora webrtc': 'Technology for live audio and video calls inside a web page.',
  'webrtc': 'Technology for live audio and video calls inside a web page.',
  'rest api': 'The agreed way the screen asks the server for information.',
  'reactive forms': 'An Angular way of building forms that follow clear data rules.',
  'rxjs': 'A toolkit for handling things that happen over time, like clicks and live data.',
  'angular': 'A framework from Google for building large web applications.',
  'mysql': 'A widely used database for storing structured records.',
  'node.js & express': 'JavaScript on the server, used to build the back end of an app.',
  'spring boot': 'A Java toolkit for building back-end services.'
};

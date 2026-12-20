// Single source of truth. To edit the portfolio, change values here only.
// Unknown facts stay as TODO: strings and are hidden from the page.

export const content = {
  person: {
    name: 'Sanjana Singh',
    city: 'Bhilai, India',
    email: 'sanjanasingh1857@gmail.com',
    github: 'https://github.com/Anaj1nas',
    linkedin: 'TODO: add LinkedIn URL when available (hidden until then)',
  },
  education: {
    degree: 'BCA',
    year: '3rd year, 5th semester',
    college: 'Shri Shankaracharya Professional University (SSPU), Bhilai',
    graduation: '2027 (expected)',
    recentSemester: '91%',
    started: 'Started in 2024',
    background: 'Biology stream, then a self-driven switch to Computer Applications',
  },
  skills: {
    usingNow: ['Python', 'Streamlit (learning)'],
    coursework: ['VB.NET', 'C++', 'Java', 'OOP', 'Arrays and loops', 'Windows Forms', 'Data structures basics'],
    ai: ['Azure AI fundamentals', 'Applied AI (Lenovo LEAP)'],
    strengths: [
      'Fast learner',
      'Problem-solving',
      'Time management',
      'Teamwork',
      'Attention to detail',
      'Communication and leadership (growing)',
    ],
  },
  certificates: [
    {
      title: 'Bootcamp on Guidance and Path Planning for UAV',
      by: 'IIT Bhilai (MeitY, Govt. of India)',
      when: '3-7 Mar 2025',
      note: 'Hosted at SSPU. My team secured first place.',
      file: './certs/uav-bootcamp.webp',
      alt: 'UAV Bootcamp certificate from IIT Bhilai, March 2025',
    },
    {
      title: 'Microsoft Certified: Azure AI Fundamentals (AI-900)',
      by: 'Microsoft',
      when: 'Aug 2026',
      note: '700+ / 1000',
      file: './certs/microsoft-ai.webp',
      alt: 'Microsoft Azure AI Fundamentals AI-900 certificate, August 2026',
    },
    {
      title: 'AI: Lenovo LEAP NextGen Scholar Program',
      by: 'Lenovo LEAP',
      when: 'Aug 2026',
      note: 'Grade B, 60+ hours',
      file: './certs/lenovo-leap.webp',
      alt: 'Lenovo LEAP NextGen Scholar Program certificate, August 2026',
    },
    {
      title: 'HackBIOS 3.0: Certificate of Appreciation',
      by: 'SSTC and SSPU, Bhilai (Major League Hacking official event)',
      when: '9-10 Oct 2026',
      note: 'Team Yaadein',
      file: './certs/hackbios.webp',
      alt: 'HackBIOS 3.0 Certificate of Appreciation for Team Yaadein',
    },
    {
      title: 'Batch Topper',
      by: 'Shri Shankaracharya Professional University (SSPU), Bhilai',
      when: '1st year',
      note: 'Topper of my batch',
      file: './certs/topper.webp',
      alt: 'University certificate naming Sanjana Singh as the topper of her batch in the first year',
    },
  ],
  project: {
    name: 'Yaadein',
    tagline: 'Relive. Remember. Stay Close.',
    role: 'Team Lead of a 3-member team',
    event: 'HackBIOS 3.0, 9-10 Oct 2026',
    what: 'A memory-companion app for elderly users that turns their own family photos into gentle, game-based memory practice, built around a family member helping the elder.',
    features: [
      'Family Photos (add, view, search)',
      "Family Photo Quiz ('Who is this?' with gentle feedback that never says wrong)",
      'Memory Match (card game from real family photos)',
      'Walking Reminder',
      'Family Dashboard (progress, streaks, faces needing practice)',
      'Login / sign-up',
    ],
    tech: ['Python', 'Streamlit', 'SQLite / JSON'],
    disclaimer: 'A supportive tool, not a medical diagnosis or treatment.',
    result: 'Presented and defended at HackBIOS 3.0; received a Certificate of Appreciation.',
    links: {
      repo: 'https://github.com/Anaj1nas/yaadein',
      demo: 'TODO: add live demo link when available (hidden until then)',
    },
  },
  community: [
    'NSS volunteer: college social service and outreach, including creative art-and-play sessions with specially abled children',
    'Nukkad Natak (street play) performer on social-awareness themes',
  ],
  music: {
    title: 'Enchanting Flute',
    artist: 'Shantanu Moitra',
    url: 'https://youtu.be/yRrU0zCUVJg?si=RNwt6eQ4RnF52wz6',
  },
  resume: './resume-public.pdf',
  intro:
    "Hello, I'm a BCA student from Bhilai who started in Biology and fell for code. I build small, kind tools, like Yaadein, a memory companion that helps elders remember their own families.",
}

export const isTodo = (value: string) =>
  !value || value.trim().startsWith('TODO') || value.trim() === ''

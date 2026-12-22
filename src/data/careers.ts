export const ARCHIVED_CAREERS = [
  {
    id: 'full-stack-developer-intern',
    title: 'Full Stack Developer Intern',
    duration: '6 months',
    location: 'Remote, India',
    datePosted: '2026-12-07',
    focus: 'Full stack development',
    description: 'Work across the front end, back end and data layer of web products, from interface details to APIs and deployment.',
    contributions: [
      'Build features end to end, from React interfaces to API endpoints and database queries.',
      'Connect front-end screens to back-end services and handle loading, error and edge cases.',
      'Test your changes, document decisions and improve them through code review.',
    ],
    interests: 'Working knowledge of JavaScript or TypeScript, and an interest in how front end, APIs and databases fit together. Share a repository or project you built end to end.',
  },
  {
    id: 'software-developer-intern',
    title: 'Software Developer Intern',
    duration: '6 months',
    location: 'Remote, India',
    datePosted: '2026-12-07',
    focus: 'Software development',
    description: 'Write, test and ship software for client products and internal tools, with guidance from the engineering team.',
    contributions: [
      'Implement well-scoped features, fixes and integrations in production codebases.',
      'Write tests, investigate bugs and keep code readable and maintainable.',
      'Take part in code review and share what you learn with the team.',
    ],
    interests: 'Solid programming fundamentals in a language you are comfortable with and a habit of debugging carefully. Share code, a repository or a project you can explain.',
  },
] as const;

export const OPEN_CAREERS = [
  {
    id: 'ui-ux-design-intern-unpaid',
    title: 'UI/UX Design Intern',
    duration: '3 months',
    location: 'Remote, India',
    datePosted: '2026-12-22',
    focus: 'UI/UX design',
    description: 'Explore how thoughtful interfaces turn real problems into useful digital experiences.',
    contributions: ['Practice understanding user needs and mapping journeys.', 'Explore visual hierarchy, wireframes and interactive prototypes.', 'Document design decisions, accessibility considerations and iterations.'],
    interests: 'Curiosity about people, an interest in interface design and a portfolio, sketches or practice projects you can explain.',
  },
  {
    id: 'software-development-intern-unpaid',
    title: 'Software Development Intern',
    duration: '3 months',
    location: 'Remote, India',
    datePosted: '2026-12-22',
    focus: 'Software development',
    description: 'Explore the craft of building dependable software, from fundamentals to working prototypes.',
    contributions: ['Practice programming, debugging and building small prototypes.', 'Explore version control, testing and readable code.', 'Document what you learn and iterate on your solutions.'],
    interests: 'An interest in programming and problem solving. Share a repository, practice project or code sample you can explain.',
  },
] as const;

export const CAREERS = [...ARCHIVED_CAREERS, ...OPEN_CAREERS] as const;
export const APPLICATION_EMAIL = 'hr@builtbygsv.in';
export const isOpenCareer = (role: typeof CAREERS[number]) => OPEN_CAREERS.some(open => open.id === role.id);
export const learningJourney = [
  ['Explore', 'Understand the discipline and set learning goals.'],
  ['Practice', 'Try techniques through small, focused exercises.'],
  ['Reflect', 'Review decisions, refine work and record what you learn.'],
] as const;

export type Career = typeof CAREERS[number];
export const careerPath = (role: Career) => `/careers/${role.id}`;
export const getCareerFromPath = (path: string) => CAREERS.find(role => careerPath(role) === path.replace(/\/$/, ''));
export const careerEmail = (role: Career) => {
  const subject = `Application: ${role.title} — ${role.duration}`;
  const body = `Hello BuiltbyGSV,\n\nI would like to apply for the ${role.title} internship (${role.duration}, remote, unpaid, 9 am–6 pm IST).\n\nName:\nAvailability to start:\nLocation / time zone:\nResume or profile link:\nWork samples or GitHub:\n\nA little about my interests and relevant work:\n`;
  return `mailto:${APPLICATION_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export const applicationsClosed = 'Applications for this previous role are closed. Please do not email applications for this position. Explore the currently available internships on our careers page.';

import { brandEntity } from '../seo';

export const CAREERS = [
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

export type Career = typeof CAREERS[number];
export const careerPath = (role: Career) => `/careers/${role.id}`;
export const getCareerFromPath = (path: string) => CAREERS.find(role => careerPath(role) === path.replace(/\/$/, ''));
export const careerEmail = (role: Career) => {
  const subject = `Application: ${role.title} — ${role.duration}`;
  const body = `Hello BuiltbyGSV,\n\nI would like to apply for the ${role.title} internship (${role.duration}).\n\nName:\nAvailability to start:\nLocation / time zone:\nResume or profile link:\nWork samples or GitHub:\n\nA little about my interests and relevant work:\n`;
  return `mailto:${brandEntity.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};

export const applicationsClosed = 'Thank you for your interest in BuiltbyGSV. We have no open positions right now. Please do not email applications or résumés. Future openings will appear here.';

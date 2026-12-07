import type { ServiceType } from '../types';

export const STUDIO = {
  positioning: 'Product & AI Engineering Studio',
  description: 'Custom software, web platforms and AI systems engineered around real business problems.',
};

export const CAPABILITIES: { id: ServiceType; title: string; description: string; flow: string[] }[] = [
  { id: 'web-dev', title: 'Product Engineering', description: 'Web applications, platforms and portals, from architecture and prototyping to production.', flow: ['Interface', 'API', 'Data', 'Live'] },
  { id: 'software-dev', title: 'Custom Software', description: 'Purpose-built applications, dashboards and internal systems shaped around your operations.', flow: ['Records', 'Workflow', 'Dashboard'] },
  { id: 'ai-solutions', title: 'AI Systems', description: 'AI applications, assistants and RAG search with defined data sources and human review.', flow: ['Sources', 'Retrieve', 'Model', 'Review'] },
  { id: 'automation', title: 'Automation', description: 'Connected workflows that reduce repetitive work and integrate the tools you already use.', flow: ['Trigger', 'Validate', 'Route', 'Notify'] },
];

export const PRINCIPLES = [
  { title: 'Problem first.', description: 'Understand the people, constraints and desired outcome before choosing a stack or a feature list.' },
  { title: 'Design for actual users.', description: 'Make the important workflows clear, accessible and usable on the devices people have.' },
  { title: 'Build for maintainability.', description: 'Use clear architecture, documented decisions and code that can evolve after handover.' },
  { title: 'Ship, learn, improve.', description: 'Validate the release, then use real usage and feedback to decide what comes next.' },
];

export const DELIVERY_STEPS = [
  { title: 'Understand', description: 'We define the problem, users, constraints and desired outcome.', outputs: ['Problem and users defined', 'Constraints listed', 'Outcome agreed'] },
  { title: 'Design', description: 'We shape the product experience, architecture and technical approach.', outputs: ['Product experience', 'Architecture', 'Technical approach'] },
  { title: 'Build', description: 'We engineer in reviewable stages, with maintainability and performance in mind.', outputs: ['Reviewable stages', 'Maintainable code', 'Performance in mind'] },
  { title: 'Validate & Ship', description: 'We test workflows and edge cases, deploy the release and document the handover.', outputs: ['Workflows and edge cases tested', 'Release deployed', 'Handover documented'] },
  { title: 'Improve', description: 'Where appropriate, we scope further work using real usage and feedback.', outputs: ['Usage and feedback reviewed', 'Next work scoped'] },
];

/** One-line problem and delivery summaries, condensed from each project's case study. */
export const WORK_SUMMARIES: Record<string, { problem: string; built: string }> = {
  'mediface-health-record': {
    problem: 'Health history lives in folders of paper records, and prescriptions can disagree on the same medicine.',
    built: 'A patient-owned record app that reads pages on the phone, keeps only confirmed facts and prepares a visit summary.',
  },
  'liveclip-ai': {
    problem: 'Clippers watch hours of live footage across several streams to catch a few seconds worth posting.',
    built: 'A local app that watches four streams, detects highlights and exports captioned 9:16 reels.',
  },
  'rivo-fitness-duels': {
    problem: 'Fitness apps track workouts but give people little reason to come back tomorrow.',
    built: 'A competition app with camera-counted reps, ranked Duels, GPS Ghosts and seven-day Team Wars.',
  },
  'nextchair-barbershop-queue': {
    problem: 'Walk-in customers wait on the bench or keep calling the barbershop to ask how long.',
    built: 'A live queue customers join by phone, with honest wait ranges and WhatsApp updates.',
  },
  'tablereturn-restaurant-rewards': {
    problem: 'Small restaurants rarely know their guests or how to bring them back.',
    built: 'QR rewards for the next visit, a consent-based guest list and offers that show who returned.',
  },
  's4skillup': {
    problem: 'Career preparation is split across role lists, learning plans, resume files and application notes.',
    built: 'A connected workspace for role exploration, resume editing, job discovery and interview preparation.',
  },
  'thaai-clinic-website': {
    problem: 'Clinic visits depend on queues, phone calls and paper records.',
    built: 'A mobile-first prototype with simulated booking, local records and direct clinic contact.',
  },
  'striatum-4-symposium-platform': {
    problem: 'Symposium attendees need one place to discover activities, apply for delegate access and manage registrations.',
    built: 'An event site with searchable listings, delegate access, registration and cart flows, payment-proof submission and organizer review.',
  },
  'kamayuu-card-game': {
    problem: 'Many card games rely on visible information, leaving room for one built around memory and reading the table.',
    built: 'A card game with solo practice against AI and private online tables for friends.',
  },
  'tempo-word-game': {
    problem: 'Word puzzles often reveal answers or allow partial and repeated selections.',
    built: 'A timed four-letter game where players build words from shuffled tiles before the clock runs out.',
  },
};

/** Copy for the large featured card on the home page; the first FEATURED_WORK entry is shown there. */
export const FEATURED_CARD: Record<string, { eyebrow: string; stack: string; imageAlt: string }> = {
  'mediface-health-record': { eyebrow: 'Product development · Health records', stack: 'React · TypeScript · Supabase · Capacitor', imageAlt: 'patient health record app on Android and iOS' },
  's4skillup': { eyebrow: 'Product development · Career platform', stack: 'React · TypeScript · Supabase · Tailwind CSS', imageAlt: 'career platform on desktop and mobile' },
};

/** Projects highlighted in the Work page's desktop index and mobile spotlight, in order. */
export const FEATURED_WORK = ['mediface-health-record', 's4skillup', 'liveclip-ai', 'rivo-fitness-duels', 'nextchair-barbershop-queue', 'tablereturn-restaurant-rewards', 'kamayuu-card-game'];

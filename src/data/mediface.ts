import type { Project } from '../types';

const signal = (value: string, description: string, iconName: string) => ({ value, label: 'Key feature', description, iconName });

/**
 * MediFace, from the project's own README and docs. Claims stay within what the repository
 * documents: screens use synthetic patients, and clinical validation, store release and
 * real-device camera testing are stated as outstanding.
 */
export const MEDIFACE: Project = {
  id: 'mediface-health-record',
  title: 'MediFace',
  subtitle: 'A patient-owned health record app: scan paper records, check every fact, and carry one clear history to the doctor.',
  category: 'Software',
  status: 'In Progress',
  statusColor: 'text-blue-800 bg-blue-50 border-blue-200',
  iconName: 'HeartPulse',
  iconBgColor: 'bg-[#EAF1FB]',
  iconTextColor: 'text-[#1E4FA3]',
  description: 'MediFace turns paper prescriptions, lab reports and discharge summaries into a health history the patient controls. Pages are read on the phone in English and Tamil, every extracted detail links back to its source line, and only facts the patient confirms enter the record. Family care, Doctor Connect and Blood Circle build on the same record, on the web and in Android and iOS apps.',
  tags: ['React', 'TypeScript', 'Supabase', 'On-device OCR', 'Capacitor'],
  metrics: [],
  problemStatement: 'Patients in India often arrive at a new clinic carrying a folder of discharge sheets, lab reports and prescriptions, with no quick way to show what changed. Two prescriptions can disagree on the same medicine, and nobody knows which instruction is current.',
  solutionProvided: 'MediFace reads each page on the device, extracts diagnoses, medicines, allergies, tests and follow-ups, and asks the patient to check every fact against the original before it enters history. Conflicting instructions stay side by side for the doctor to resolve, and a visit summary carries the patient’s own question. Sharing is read-only and time-limited.',
  client: 'BuiltbyGSV Lab',
  location: 'Tamil Nadu, India',
  year: '2026',
  featured: true,
  detailData: {
    seoTitle: 'MediFace: Patient-Owned Health Record App | BuiltbyGSV',
    seoDescription: 'MediFace is a patient-owned health record app by BuiltbyGSV: scan paper records, read them on the phone in English and Tamil, confirm each fact and share a visit summary.',
    publicImageUrl: 'https://www.builtbygsv.in/og/projects/mediface-health-record.jpg',
    answerBlock: {
      question: 'What is MediFace?',
      answer: 'MediFace is a patient-owned health record app built by BuiltbyGSV Lab. Patients photograph paper prescriptions, lab reports and discharge summaries; the text is read on the device in English and Tamil, and each extracted fact links to its source line. Only facts the patient confirms enter the history. It adds visit summaries, time-limited read-only sharing, family care, Doctor Connect and Blood Circle, on the web and in Android and iOS apps. It is not a diagnosis or treatment system.',
    },
    storyHeadline: 'Your health, held together.',
    storyParagraphs: [
      'A health history in India usually lives in a plastic folder: a discharge sheet from one hospital, a lab report from another, a prescription that may or may not replace the last one. MediFace starts from that paper and keeps the original page as the evidence for everything it shows.',
      'The patient stays in charge at every step. Text is read on the phone, every fact is checked against the page before it counts, and disagreements between records are kept visible instead of guessed away. Family members, doctors and donors join only with the patient’s permission, for a limited time.',
    ],
    stickyNoteText: 'Only what the patient confirms enters their history.',
    heroDoodleText: 'Scan it. Check it. Carry it.',
    glimpseScreenshots: [
      { title: 'Home', subtitle: 'Today’s reminders and what needs attention' },
      { title: 'My Records', subtitle: 'A personal health library by year or visit' },
      { title: 'Doctor Connect', subtitle: 'Time-limited access for a verified doctor' },
      { title: 'Family Care', subtitle: 'Records and reminders for the people you look after' },
    ],
    builtWithTech: [
      { name: 'React', iconName: 'React' },
      { name: 'TypeScript', iconName: 'Code' },
      { name: 'Vite', iconName: 'Zap' },
      { name: 'Supabase (Postgres, Auth, Storage)', iconName: 'Database' },
      { name: 'Tesseract.js on-device OCR', iconName: 'Brain' },
      { name: 'PDF.js', iconName: 'Layers' },
      { name: 'Capacitor (Android & iOS)', iconName: 'Smartphone' },
    ],
    timeline: '2026 – present',
    capabilities: 'Product Engineering · Health Data & Privacy',
    engagement: 'BuiltbyGSV Lab',
    platform: 'Web, Android and iOS',
    impactMetrics: [],
    whatsNextItems: [
      'Pilot with one clinic and a patient advisory group on synthetic workflows',
      'Independent clinical review of extraction',
      'Test the camera flow on physical phones',
      'Publish the Android and iOS apps',
      'Explore ABDM / ABHA integration',
    ],
    proofSignals: [
      signal('Read on the phone', 'English and Tamil OCR runs on the device; PDFs use their text layer.', 'Smartphone'),
      signal('Checked facts only', 'Each fact links to its page and line, and only confirmed facts enter history.', 'Shield'),
      signal('Visit summary', 'Medicines, differences and the patient’s own question, ready to print or share.', 'Layers'),
      signal('Care circle', 'Family care, Doctor Connect and Blood Circle, with read-only access that expires.', 'Users'),
    ],
    relatedLinks: [
      { label: 'Custom software development', href: '/services/custom-software-development' },
      { label: 'AI solutions', href: '/services/ai-solutions' },
      { label: 'Explore BuiltbyGSV work', href: '/projects' },
    ],
  },
};

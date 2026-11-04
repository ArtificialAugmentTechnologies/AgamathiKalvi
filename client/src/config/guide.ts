import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Cog,
  Cpu,
  FlaskConical,
  GraduationCap,
  HandCoins,
  HeartPulse,
  Landmark,
  Scale,
  Sparkles,
  Users,
  Venus,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { enGuide } from '@/i18n/locales/en-guide';

// Exam and scheme names are official names, so they are not translated. Course names and notes
// live in the locale files under `examsPage.rows`. Reviewed October 2026 — re-check each year.

type ExamRowKey = keyof typeof enGuide.examsPage.rows;
export type ExamRow = { key: ExamRowKey; exams: string[]; group?: 'study' | 'career' };

export const EXAMS_AFTER_12: ExamRow[] = [
  { key: 'engineering', exams: ['JEE Main', 'JEE Advanced'] },
  { key: 'medical', exams: ['NEET (UG)'] },
  { key: 'agriculture', exams: ['CUET (UG)'] },
  { key: 'law', exams: ['CLAT', 'AILET'] },
  { key: 'architecture', exams: ['NATA', 'JEE Main Paper 2'] },
  { key: 'design', exams: ['NID DAT', 'UCEED', 'NIFT Entrance Exam'] },
  { key: 'hotel', exams: ['NCHM JEE'] },
  { key: 'pharmacy', exams: [] },
  { key: 'science', exams: ['CUET (UG)'] },
  { key: 'arts', exams: ['CUET (UG)'] },
  { key: 'commerce', exams: ['CUET (UG)'] },
  { key: 'management', exams: ['CUET (UG)', 'IPMAT', 'JIPMAT'] },
  { key: 'bca', exams: ['CUET (UG)'] },
  { key: 'nursing', exams: ['NEET (UG)'] },
  { key: 'veterinary', exams: ['NEET (UG)'] },
  { key: 'defence', exams: ['NDA'] },
  { key: 'merchantNavy', exams: ['IMU-CET'] },
];

export const EXAMS_AFTER_UG: ExamRow[] = [
  { key: 'mba', group: 'study', exams: ['CAT', 'XAT', 'MAT', 'CMAT', 'TANCET'] },
  { key: 'mca', group: 'study', exams: ['NIMCET', 'CUET (PG)', 'TANCET'] },
  { key: 'mtech', group: 'study', exams: ['GATE', 'CEETA-PG'] },
  { key: 'msc', group: 'study', exams: ['CUET (PG)', 'IIT JAM'] },
  { key: 'ma', group: 'study', exams: ['CUET (PG)'] },
  { key: 'mcom', group: 'study', exams: ['CUET (PG)'] },
  { key: 'llb', group: 'study', exams: [] },
  { key: 'hotelPg', group: 'study', exams: [] },
  { key: 'designPg', group: 'study', exams: ['CEED', 'NID DAT (M.Des)'] },
  { key: 'civil', group: 'career', exams: ['UPSC CSE', 'TNPSC Group I'] },
  { key: 'banking', group: 'career', exams: ['IBPS PO', 'SBI PO', 'RBI Grade B'] },
  { key: 'govt', group: 'career', exams: ['SSC CGL', 'TNPSC Group II', 'TNPSC Group IV'] },
  { key: 'teaching', group: 'career', exams: ['CTET', 'TN TET'] },
  { key: 'research', group: 'career', exams: ['GATE', 'UGC NET', 'CSIR NET'] },
];

type ScholarshipCategoryKey = keyof typeof enGuide.scholarshipInfo.categories;
export type ScholarshipCategory = {
  key: ScholarshipCategoryKey;
  icon: LucideIcon;
  examples: string[];
  portal?: string;
};

const NSP = 'https://scholarships.gov.in/';

export const SCHOLARSHIP_CATEGORIES: ScholarshipCategory[] = [
  {
    key: 'central',
    icon: Landmark,
    portal: NSP,
    examples: [
      'Central Sector Scheme of Scholarships (CSSS)',
      'Post-Matric Scholarship for SC students',
      'PM YASASVI (OBC, EBC & DNT)',
    ],
  },
  {
    key: 'state',
    icon: Building2,
    examples: [
      'Pudhumai Penn scheme',
      'Tamil Pudhalvan scheme',
      'BC / MBC / DNC post-matric scholarships',
      'First Graduate tuition fee concession',
    ],
  },
  {
    key: 'merit',
    icon: Award,
    portal: NSP,
    examples: [
      'CSSS — top 20 percentile in Class 12',
      'INSPIRE-SHE (Department of Science & Technology)',
      'Reliance Foundation Undergraduate Scholarships',
    ],
  },
  {
    key: 'need',
    icon: HandCoins,
    portal: NSP,
    examples: [
      'CSSS — family income up to ₹4.5 lakh',
      'Post-Matric scholarships (income limits apply)',
      'HDFC Bank Parivartan ECS Scholarship',
    ],
  },
  {
    key: 'reserved',
    icon: Users,
    portal: NSP,
    examples: [
      'Post-Matric Scholarship for SC / ST students',
      'PM YASASVI for OBC students',
      'Tamil Nadu Adi Dravidar & Tribal Welfare scholarships',
      'Tamil Nadu BC / MBC / DNC scholarships',
    ],
  },
  {
    key: 'minority',
    icon: Scale,
    portal: NSP,
    examples: [
      'Post-Matric Scholarship for Minorities',
      'Tamil Nadu Minorities Welfare scholarships',
    ],
  },
  {
    key: 'medical',
    icon: HeartPulse,
    examples: [
      'Tamil Nadu 7.5% government-school quota — fees paid by the state',
      'Post-Matric scholarships for professional courses',
      'Private trusts and hospital foundations',
    ],
  },
  {
    key: 'girls',
    icon: Venus,
    examples: [
      'Pudhumai Penn — ₹1,000 a month for higher studies',
      'AICTE Pragati Scholarship (technical courses)',
      'CBSE Single Girl Child Scholarship',
    ],
  },
  {
    key: 'private',
    icon: Briefcase,
    examples: [
      'Tata Capital Pankh Scholarship',
      'HDFC Bank Parivartan ECS Scholarship',
      'Reliance Foundation Scholarships',
      'Aditya Birla Capital Scholarship',
    ],
  },
];

type ResourceItemKey = keyof typeof enGuide.productivity.items;
type ResourceGroupKey = keyof typeof enGuide.productivity.groups;
/** External links open in a new tab; internal ones (starting with "/") stay on the site. */
export type StudentResource = { key: ResourceItemKey; name: string; href: string };

export const RESOURCE_GROUPS: {
  key: ResourceGroupKey;
  icon: LucideIcon;
  items: StudentResource[];
}[] = [
  {
    key: 'study',
    icon: BookOpen,
    items: [
      { key: 'swayam', name: 'SWAYAM', href: 'https://swayam.gov.in/' },
      { key: 'nptel', name: 'NPTEL', href: 'https://nptel.ac.in/' },
      { key: 'ndl', name: 'NDLI', href: 'https://ndl.iitkgp.ac.in/' },
      { key: 'khan', name: 'Khan Academy', href: 'https://www.khanacademy.org/' },
    ],
  },
  {
    key: 'skills',
    icon: Wrench,
    items: [
      {
        key: 'naanMudhalvan',
        name: 'Naan Mudhalvan',
        href: 'https://www.naanmudhalvan.tn.gov.in/',
      },
      {
        key: 'skillIndia',
        name: 'Skill India Digital Hub',
        href: 'https://www.skillindiadigital.gov.in/',
      },
    ],
  },
  {
    key: 'careers',
    icon: Sparkles,
    items: [
      {
        key: 'aicteInternship',
        name: 'AICTE Internship Portal',
        href: 'https://internship.aicte-india.org/',
      },
      { key: 'ncs', name: 'National Career Service', href: 'https://www.ncs.gov.in/' },
    ],
  },
  {
    key: 'scholarships',
    icon: GraduationCap,
    items: [
      { key: 'nsp', name: 'National Scholarship Portal', href: NSP },
      {
        key: 'scholarshipDetails',
        name: 'Scholarship details',
        href: '/tools/scholarship-details',
      },
      { key: 'scholarshipFinder', name: 'Scholarship Finder', href: '/tools/scholarships' },
    ],
  },
];

type EngineeringCourseKey = keyof typeof enGuide.engineeringCourses.courses;
type EngineeringGroupKey = keyof typeof enGuide.engineeringCourses.groups;

/** Engineering branches on the Explore Careers page; `career` links a branch to its career page. */
export const ENGINEERING_GROUPS: {
  key: EngineeringGroupKey;
  icon: LucideIcon;
  courses: { key: EngineeringCourseKey; career?: string }[];
}[] = [
  {
    key: 'computer',
    icon: Cpu,
    courses: [
      { key: 'cse', career: 'computer-science-engineering' },
      { key: 'it' },
      { key: 'aiml' },
      { key: 'aids' },
      { key: 'cyber' },
      { key: 'csbs' },
      { key: 'iot' },
    ],
  },
  {
    key: 'core',
    icon: Cog,
    courses: [
      { key: 'mech' },
      { key: 'civil' },
      { key: 'eee' },
      { key: 'ece' },
      { key: 'auto' },
      { key: 'mechatronics' },
      { key: 'roboticsAutomation' },
      { key: 'production' },
      { key: 'industrial' },
    ],
  },
  {
    key: 'emerging',
    icon: Sparkles,
    courses: [
      { key: 'robotics' },
      { key: 'dataScience' },
      { key: 'cloud' },
      { key: 'blockchain' },
      { key: 'vlsi' },
      { key: 'semiconductor' },
      { key: 'quantum' },
      { key: 'bioinformatics' },
    ],
  },
  {
    key: 'other',
    icon: FlaskConical,
    courses: [
      { key: 'chemical' },
      { key: 'biotech' },
      { key: 'biomedical' },
      { key: 'agricultural' },
      { key: 'food' },
      { key: 'textile' },
      { key: 'petroleum' },
      { key: 'mining' },
      { key: 'aerospace' },
      { key: 'aeronautical' },
      { key: 'marine' },
      { key: 'environmental' },
    ],
  },
];

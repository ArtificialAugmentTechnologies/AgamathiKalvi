// Shapes returned by the public /api/content endpoints.

export type Stat = {
  key: string;
  value: number;
  suffix?: string;
  display?: string;
  displayTa?: string;
  displayHi?: string;
  label: string;
  labelTa?: string;
  labelHi?: string;
};

export type ContactSettings = {
  addressLines: string[];
  addressLinesTa?: string[];
  addressLinesHi?: string[];
  pincode: string | null;
  phones: string[];
  emails: string[];
  whatsapp: string;
  hours?: string;
  hoursTa?: string;
  hoursHi?: string;
  mapQuery?: string;
};

export type SocialSettings = { facebook?: string; instagram?: string; youtube?: string };

export type SiteSettings = {
  stats_home?: Stat[];
  stats_about?: Stat[];
  contact?: ContactSettings;
  socials?: SocialSettings;
  youtube?: { channelId: string };
};

export type Testimonial = {
  id: string;
  name: string;
  town: string;
  quote: string;
  quoteTa: string | null;
  quoteHi: string | null;
  avatarUrl: string | null;
};

/** Tamil/Hindi versions of long text fields, e.g. { ta: { summary: "…" } }. Missing → English. */
export type Translations = Partial<Record<'ta' | 'hi', Record<string, string>>> | null;

export type BlogCard = {
  id: string;
  slug: string;
  title: string;
  titleTa: string | null;
  titleHi: string | null;
  excerpt: string;
  translations?: Translations;
  coverUrl: string | null;
  pdfUrl: string | null;
  readingMins: number;
  comingSoon: boolean;
  publishedAt: string | null;
  category: { slug: string; name: string; nameTa: string | null; nameHi: string | null } | null;
};

export type BlogPost = Omit<BlogCard, 'category'> & {
  body: string;
  category: BlogCard['category'];
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  roleTa: string | null;
  roleHi: string | null;
  bio: string | null;
  translations?: Translations;
  photoUrl: string | null;
};

export type MediaItem = {
  id: string;
  type: 'photo' | 'video' | 'press';
  title: string;
  titleTa: string | null;
  titleHi: string | null;
  url: string | null;
  youtubeId: string | null;
  year: number;
  event: string | null;
  translations?: Translations;
};

export type StreamRef = {
  slug: string;
  name: string;
  nameTa: string | null;
  nameHi: string | null;
  kind: string;
};
export type Stream = StreamRef & { _count: { careers: number } };

export type CareerSummary = {
  slug: string;
  title: string;
  titleTa: string | null;
  titleHi: string | null;
  summary: string;
  translations?: Translations;
  entry: 'after10' | 'after12';
  cluster: string;
  salaryMin: number | null;
  salaryMax: number | null;
  stream: StreamRef;
};

export type Career = CareerSummary & {
  overview: string;
  eligibility: string;
  exams: string[];
  topColleges: string[];
  scholarshipNote: string | null;
  futureScope: string;
};

export type PartnerLogo = { id: string; name: string; logoUrl: string };

export type Faq = {
  id: string;
  question: string;
  questionTa: string | null;
  questionHi: string | null;
  answer: string;
  answerTa: string | null;
  answerHi: string | null;
};

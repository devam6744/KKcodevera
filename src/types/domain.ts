export type LeadStatus = 'New' | 'Contacted' | 'Proposal sent' | 'Won' | 'Lost';

export type ApplicationStatus =
  | 'New'
  | 'Shortlisted'
  | 'Interview'
  | 'Selected'
  | 'Rejected';

export type AdminRole = 'Admin' | 'Sales' | 'Editor' | 'HR';

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budgetRange: string;
  message: string;
  sourcePage: string;
  status: LeadStatus;
  assignedTo: string;
  notes: string[];
  createdAt: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  summary: string;
  bullets: string[];
  details: string;
  benefits: string[];
  technologies: string[];
  faqs: ServiceFaq[];
  icon: string;
  order: number;
  visible: boolean;
}

export interface Industry {
  id: string;
  title: string;
  slug: string;
  description: string;
  highlights: string[];
  icon: string;
  order: number;
  visible: boolean;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  clientName: string;
  industry: string;
  services: string[];
  summary: string;
  problem: string;
  solution: string;
  result: string;
  metrics: { label: string; value: string }[];
  images: string[];
  published: boolean;
}

export interface Testimonial {
  id: string;
  person: string;
  role: string;
  company: string;
  quote: string;
  permissionReceived: boolean;
}

export interface Job {
  id: string;
  title: string;
  slug: string;
  type: 'Internship' | 'Full-time' | 'Part-time' | 'Contract';
  location: string;
  department: string;
  description: string;
  requirements: string[];
  lastDate: string;
  status: 'Open' | 'Closed';
}

export interface Application {
  id: string;
  jobId: string;
  jobTitle: string;
  name: string;
  email: string;
  phone: string;
  resumeFileName: string;
  resumeFileSize: number;
  resumeFileType: string;
  resumeDataUrl?: string;
  coverNote: string;
  note: string;
  status: ApplicationStatus;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  body: string[];
  image: string;
  author: string;
  publishedDate: string;
  published: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  profileLink: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: AdminRole;
  active: boolean;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  email: string;
  phone: string;
  whatsappNumber: string;
  city: string;
  address: string;
  mapEmbedLabel: string;
  socialLinks: {
    linkedin: string;
    github: string;
    instagram: string;
    x: string;
  };
  privacyText: string;
  termsText: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  consentedAt: string;
}

export interface AnalyticsData {
  totalVisits: number;
  pageViews: Record<string, number>;
  dailyVisits: { day: string; visits: number; submissions: number }[];
}

export interface AppDatabase {
  leads: Lead[];
  services: Service[];
  industries: Industry[];
  projects: Project[];
  testimonials: Testimonial[];
  jobs: Job[];
  applications: Application[];
  blogPosts: BlogPost[];
  teamMembers: TeamMember[];
  faqs: FaqItem[];
  adminUsers: AdminUser[];
  settings: SiteSettings;
  newsletter: NewsletterSubscriber[];
  analytics: AnalyticsData;
}

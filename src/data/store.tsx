import React, { createContext, useContext, useEffect, useState } from 'react';
import type {
  AdminUser,
  AppDatabase,
  Application,
  ApplicationStatus,
  BlogPost,
  FaqItem,
  Industry,
  Job,
  Lead,
  LeadStatus,
  Project,
  Service,
  SiteSettings,
  TeamMember,
  Testimonial,
} from '../types/domain';
import { SEED_DATABASE } from './seed';

const STORAGE_KEY = 'kk_codevera_db_v1';
const ADMIN_SESSION_KEY = 'kk_codevera_admin_session_v1';

function loadDatabase(): AppDatabase {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_DATABASE;
    const parsed = JSON.parse(raw) as Partial<AppDatabase>;
    return {
      ...SEED_DATABASE,
      ...parsed,
      settings: {
        ...SEED_DATABASE.settings,
        ...(parsed.settings ?? {}),
        socialLinks: {
          ...SEED_DATABASE.settings.socialLinks,
          ...(parsed.settings?.socialLinks ?? {}),
        },
      },
      analytics: {
        ...SEED_DATABASE.analytics,
        ...(parsed.analytics ?? {}),
      },
    };
  } catch {
    return SEED_DATABASE;
  }
}

function loadAdminSession(): AdminUser | null {
  try {
    const raw = window.localStorage.getItem(ADMIN_SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

export interface StoreContextValue {
  db: AppDatabase;
  currentAdmin: AdminUser | null;
  loginAdmin: (email: string, password?: string) => { ok: boolean; error?: string };
  loginAsRole: (role: AdminUser['role']) => void;
  logoutAdmin: () => void;
  recordPageVisit: (path: string) => void;
  submitLead: (
    input: Omit<Lead, 'id' | 'status' | 'assignedTo' | 'notes' | 'createdAt'>,
  ) => Lead;
  updateLead: (id: string, patch: Partial<Lead>) => void;
  updateLeadStatus: (id: string, status: LeadStatus) => void;
  addLeadNote: (id: string, note: string) => void;
  submitApplication: (
    input: Omit<Application, 'id' | 'status' | 'note' | 'createdAt'>,
  ) => Application;
  updateApplicationStatus: (id: string, status: ApplicationStatus, note?: string) => void;
  subscribeNewsletter: (email: string) => { ok: boolean; alreadySubscribed: boolean };
  upsertService: (service: Service) => void;
  deleteService: (id: string) => void;
  reorderService: (id: string, direction: 'up' | 'down') => void;
  upsertIndustry: (industry: Industry) => void;
  deleteIndustry: (id: string) => void;
  reorderIndustry: (id: string, direction: 'up' | 'down') => void;
  upsertProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  upsertTestimonial: (testimonial: Testimonial) => void;
  deleteTestimonial: (id: string) => void;
  upsertTeamMember: (member: TeamMember) => void;
  deleteTeamMember: (id: string) => void;
  upsertFaq: (faq: FaqItem) => void;
  deleteFaq: (id: string) => void;
  upsertBlogPost: (post: BlogPost) => void;
  deleteBlogPost: (id: string) => void;
  upsertJob: (job: Job) => void;
  deleteJob: (id: string) => void;
  upsertAdminUser: (user: AdminUser) => void;
  deleteAdminUser: (id: string) => void;
  updateSettings: (patch: Partial<SiteSettings>) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [db, setDb] = useState<AppDatabase>(() => loadDatabase());
  const [currentAdmin, setCurrentAdmin] = useState<AdminUser | null>(() => loadAdminSession());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
    } catch {
      // Ignore quota exceeded
    }
  }, [db]);

  useEffect(() => {
    try {
      if (currentAdmin) {
        window.localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(currentAdmin));
      } else {
        window.localStorage.removeItem(ADMIN_SESSION_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [currentAdmin]);

  const loginAdmin = (email: string): { ok: boolean; error?: string } => {
    const found = db.adminUsers.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.active,
    );
    if (!found) {
      return { ok: false, error: 'No active staff account found for that email.' };
    }
    setCurrentAdmin(found);
    return { ok: true };
  };

  const loginAsRole = (role: AdminUser['role']) => {
    const found = db.adminUsers.find((u) => u.role === role && u.active) ?? db.adminUsers[0];
    if (found) setCurrentAdmin(found);
  };

  const logoutAdmin = () => setCurrentAdmin(null);

  const recordPageVisit = (path: string) => {
    if (path.startsWith('/admin')) return;
    setDb((prev) => {
      const nextViews = {
        ...prev.analytics.pageViews,
        [path]: (prev.analytics.pageViews[path] ?? 0) + 1,
      };
      return {
        ...prev,
        analytics: {
          ...prev.analytics,
          totalVisits: prev.analytics.totalVisits + 1,
          pageViews: nextViews,
        },
      };
    });
  };

  const submitLead: StoreContextValue['submitLead'] = (input) => {
    const newLead: Lead = {
      ...input,
      id: `lead-${Date.now()}`,
      status: 'New',
      assignedTo: 'Unassigned',
      notes: [],
      createdAt: new Date().toISOString(),
    };
    setDb((prev) => ({
      ...prev,
      leads: [newLead, ...prev.leads],
      analytics: {
        ...prev.analytics,
        dailyVisits: prev.analytics.dailyVisits.map((d, idx, arr) =>
          idx === arr.length - 1 ? { ...d, submissions: d.submissions + 1 } : d,
        ),
      },
    }));
    return newLead;
  };

  const updateLead = (id: string, patch: Partial<Lead>) => {
    setDb((prev) => ({
      ...prev,
      leads: prev.leads.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    }));
  };

  const updateLeadStatus = (id: string, status: LeadStatus) => {
    updateLead(id, { status });
  };

  const addLeadNote = (id: string, note: string) => {
    const trimmed = note.trim();
    if (!trimmed) return;
    setDb((prev) => ({
      ...prev,
      leads: prev.leads.map((l) =>
        l.id === id ? { ...l, notes: [...l.notes, trimmed] } : l,
      ),
    }));
  };

  const submitApplication: StoreContextValue['submitApplication'] = (input) => {
    const newApp: Application = {
      ...input,
      id: `app-${Date.now()}`,
      status: 'New',
      note: '',
      createdAt: new Date().toISOString(),
    };
    setDb((prev) => ({
      ...prev,
      applications: [newApp, ...prev.applications],
      analytics: {
        ...prev.analytics,
        dailyVisits: prev.analytics.dailyVisits.map((d, idx, arr) =>
          idx === arr.length - 1 ? { ...d, submissions: d.submissions + 1 } : d,
        ),
      },
    }));
    return newApp;
  };

  const updateApplicationStatus = (id: string, status: ApplicationStatus, note?: string) => {
    setDb((prev) => ({
      ...prev,
      applications: prev.applications.map((a) =>
        a.id === id ? { ...a, status, note: note !== undefined ? note : a.note } : a,
      ),
    }));
  };

  const subscribeNewsletter = (email: string) => {
    const normalized = email.trim().toLowerCase();
    const exists = db.newsletter.some((s) => s.email.toLowerCase() === normalized);
    if (exists) return { ok: true, alreadySubscribed: true };
    setDb((prev) => ({
      ...prev,
      newsletter: [
        ...prev.newsletter,
        { id: `sub-${Date.now()}`, email: normalized, consentedAt: new Date().toISOString() },
      ],
    }));
    return { ok: true, alreadySubscribed: false };
  };

  const upsertById = <T extends { id: string }>(items: T[], item: T): T[] => {
    const idx = items.findIndex((i) => i.id === item.id);
    if (idx === -1) return [...items, item];
    return items.map((i) => (i.id === item.id ? item : i));
  };

  const reorderOrdered = <T extends { id: string; order: number }>(
    items: T[],
    id: string,
    direction: 'up' | 'down',
  ): T[] => {
    const sorted = [...items].sort((a, b) => a.order - b.order);
    const idx = sorted.findIndex((i) => i.id === id);
    if (idx === -1) return items;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= sorted.length) return items;
    const temp = sorted[idx];
    sorted[idx] = sorted[swapIdx];
    sorted[swapIdx] = temp;
    return sorted.map((item, index) => ({ ...item, order: index + 1 }));
  };

  const value: StoreContextValue = {
    db,
    currentAdmin,
    loginAdmin,
    loginAsRole,
    logoutAdmin,
    recordPageVisit,
    submitLead,
    updateLead,
    updateLeadStatus,
    addLeadNote,
    submitApplication,
    updateApplicationStatus,
    subscribeNewsletter,
    upsertService: (service) =>
      setDb((p) => ({ ...p, services: upsertById(p.services, service) })),
    deleteService: (id) =>
      setDb((p) => ({ ...p, services: p.services.filter((s) => s.id !== id) })),
    reorderService: (id, dir) =>
      setDb((p) => ({ ...p, services: reorderOrdered(p.services, id, dir) })),
    upsertIndustry: (industry) =>
      setDb((p) => ({ ...p, industries: upsertById(p.industries, industry) })),
    deleteIndustry: (id) =>
      setDb((p) => ({ ...p, industries: p.industries.filter((i) => i.id !== id) })),
    reorderIndustry: (id, dir) =>
      setDb((p) => ({ ...p, industries: reorderOrdered(p.industries, id, dir) })),
    upsertProject: (project) =>
      setDb((p) => ({ ...p, projects: upsertById(p.projects, project) })),
    deleteProject: (id) =>
      setDb((p) => ({ ...p, projects: p.projects.filter((pr) => pr.id !== id) })),
    upsertTestimonial: (testimonial) =>
      setDb((p) => ({ ...p, testimonials: upsertById(p.testimonials, testimonial) })),
    deleteTestimonial: (id) =>
      setDb((p) => ({ ...p, testimonials: p.testimonials.filter((t) => t.id !== id) })),
    upsertTeamMember: (member) =>
      setDb((p) => ({ ...p, teamMembers: upsertById(p.teamMembers, member) })),
    deleteTeamMember: (id) =>
      setDb((p) => ({ ...p, teamMembers: p.teamMembers.filter((m) => m.id !== id) })),
    upsertFaq: (faq) => setDb((p) => ({ ...p, faqs: upsertById(p.faqs, faq) })),
    deleteFaq: (id) => setDb((p) => ({ ...p, faqs: p.faqs.filter((f) => f.id !== id) })),
    upsertBlogPost: (post) =>
      setDb((p) => ({ ...p, blogPosts: upsertById(p.blogPosts, post) })),
    deleteBlogPost: (id) =>
      setDb((p) => ({ ...p, blogPosts: p.blogPosts.filter((b) => b.id !== id) })),
    upsertJob: (job) => setDb((p) => ({ ...p, jobs: upsertById(p.jobs, job) })),
    deleteJob: (id) => setDb((p) => ({ ...p, jobs: p.jobs.filter((j) => j.id !== id) })),
    upsertAdminUser: (user) =>
      setDb((p) => ({ ...p, adminUsers: upsertById(p.adminUsers, user) })),
    deleteAdminUser: (id) =>
      setDb((p) => ({ ...p, adminUsers: p.adminUsers.filter((u) => u.id !== id) })),
    updateSettings: (patch) =>
      setDb((p) => ({ ...p, settings: { ...p.settings, ...patch } })),
    resetDemoData: () => {
      setDb(SEED_DATABASE);
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
    },
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

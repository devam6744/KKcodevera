import type { Lead } from '../types/domain';

export const MAX_RESUME_BYTES = 5 * 1024 * 1024;
export const ALLOWED_RESUME_EXTENSIONS = ['.pdf', '.docx'];
export const SUBMISSION_COOLDOWN_MS = 30_000;

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  if (!phone.trim()) return true;
  const digits = phone.replace(/[^\d]/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export interface ResumeValidationResult {
  valid: boolean;
  error?: string;
}

export function validateResumeFile(file: File | null): ResumeValidationResult {
  if (!file) {
    return { valid: false, error: 'Please upload your resume in PDF or DOCX format.' };
  }
  const lower = file.name.toLowerCase();
  const hasAllowedExt = ALLOWED_RESUME_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!hasAllowedExt) {
    return { valid: false, error: 'Only PDF or DOCX files are allowed.' };
  }
  if (file.size > MAX_RESUME_BYTES) {
    return { valid: false, error: 'Resume file must be 5 MB or smaller.' };
  }
  if (file.size === 0) {
    return { valid: false, error: 'The selected file is empty.' };
  }
  return { valid: true };
}

export function checkSubmissionRateLimit(
  key: string,
  now = Date.now(),
  cooldownMs = SUBMISSION_COOLDOWN_MS,
): { allowed: boolean; waitSeconds: number } {
  try {
    const raw = window.localStorage.getItem(`kk_rate_${key}`);
    if (!raw) return { allowed: true, waitSeconds: 0 };
    const lastTs = Number(raw);
    if (!Number.isFinite(lastTs)) return { allowed: true, waitSeconds: 0 };
    const elapsed = now - lastTs;
    if (elapsed < cooldownMs) {
      return {
        allowed: false,
        waitSeconds: Math.ceil((cooldownMs - elapsed) / 1000),
      };
    }
    return { allowed: true, waitSeconds: 0 };
  } catch {
    return { allowed: true, waitSeconds: 0 };
  }
}

export function markSubmissionTimestamp(key: string, now = Date.now()): void {
  try {
    window.localStorage.setItem(`kk_rate_${key}`, String(now));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

export function escapeCsvCell(value: string): string {
  const safe = value.replaceAll('"', '""');
  return `"${safe}"`;
}

export function leadsToCsv(leads: Lead[]): string {
  const header = [
    'ID',
    'Name',
    'Email',
    'Phone',
    'Company',
    'Service',
    'Budget Range',
    'Status',
    'Assigned To',
    'Source Page',
    'Created At',
    'Message',
  ];
  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.name,
      lead.email,
      lead.phone,
      lead.company,
      lead.service,
      lead.budgetRange,
      lead.status,
      lead.assignedTo,
      lead.sourcePage,
      lead.createdAt,
      lead.message,
    ]
      .map((cell) => escapeCsvCell(cell ?? ''))
      .join(','),
  );
  return [header.map(escapeCsvCell).join(','), ...rows].join('\n');
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

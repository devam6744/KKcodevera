import { beforeEach, describe, expect, it } from 'vitest';
import {
  checkSubmissionRateLimit,
  isValidEmail,
  isValidPhone,
  leadsToCsv,
  markSubmissionTimestamp,
  MAX_RESUME_BYTES,
  validateResumeFile,
} from './validators';

describe('validators', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('validates email addresses properly', () => {
    expect(isValidEmail('client@kkcodevera.com')).toBe(true);
    expect(isValidEmail('bad-email')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });

  it('validates optional phone numbers properly', () => {
    expect(isValidPhone('')).toBe(true);
    expect(isValidPhone('+91 98765 43210')).toBe(true);
    expect(isValidPhone('123')).toBe(false);
  });

  it('accepts PDF and DOCX resumes up to 5 MB and rejects invalid files', () => {
    const validPdf = new File(['hello pdf'], 'resume.pdf', { type: 'application/pdf' });
    const validDocx = new File(['hello docx'], 'cv.DOCX', {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    });
    const wrongExt = new File(['hello png'], 'photo.png', { type: 'image/png' });
    const emptyFile = new File([], 'empty.pdf', { type: 'application/pdf' });
    const oversized = new File([new Uint8Array(MAX_RESUME_BYTES + 1)], 'huge.pdf', {
      type: 'application/pdf',
    });

    expect(validateResumeFile(validPdf).valid).toBe(true);
    expect(validateResumeFile(validDocx).valid).toBe(true);
    expect(validateResumeFile(wrongExt).valid).toBe(false);
    expect(validateResumeFile(emptyFile).valid).toBe(false);
    expect(validateResumeFile(oversized).valid).toBe(false);
    expect(validateResumeFile(null).valid).toBe(false);
  });

  it('enforces submission rate limits within cooldown window', () => {
    expect(checkSubmissionRateLimit('quote', 1000).allowed).toBe(true);
    markSubmissionTimestamp('quote', 1000);
    const blocked = checkSubmissionRateLimit('quote', 5000, 30_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.waitSeconds).toBe(26);
    expect(checkSubmissionRateLimit('quote', 35_000, 30_000).allowed).toBe(true);
  });

  it('exports leads to RFC-4180 CSV with escaped quotes', () => {
    const csv = leadsToCsv([
      {
        id: 'lead-1',
        name: 'Asha "Dev" Patel',
        email: 'asha@example.com',
        phone: '+91 99999 00000',
        company: 'Acme',
        service: 'Web development',
        budgetRange: '50k',
        message: 'Line 1, "quoted"',
        sourcePage: '/contact',
        status: 'New',
        assignedTo: 'Unassigned',
        notes: [],
        createdAt: '2026-12-24T00:00:00Z',
      },
    ]);
    expect(csv).toContain('"Asha ""Dev"" Patel"');
    expect(csv).toContain('"Line 1, ""quoted"""');
  });
});

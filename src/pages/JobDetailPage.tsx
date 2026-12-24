import { ArrowLeft, Calendar, CheckCircle2, FileText, MapPin, Upload } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  checkSubmissionRateLimit,
  isValidEmail,
  isValidPhone,
  markSubmissionTimestamp,
  validateResumeFile,
} from '../utils/validators';
import { NotFoundPage } from './NotFoundPage';

export function JobDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { db, submitApplication } = useStore();
  const job = db.jobs.find((j) => j.slug === slug && j.status === 'Open');

  usePageMeta(job ? `${job.title} — Careers` : 'Role not found', job?.description);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [resumeDataUrl, setResumeDataUrl] = useState<string | undefined>(undefined);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!job) {
    return <NotFoundPage />;
  }

  const handleFileChange = (file: File | null) => {
    setResumeFile(file);
    const check = validateResumeFile(file);
    if (!check.valid) {
      setErrors((prev) => ({ ...prev, resume: check.error ?? 'Invalid resume file.' }));
      setResumeDataUrl(undefined);
      return;
    }
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy.resume;
      return copy;
    });
    if (file && file.size <= 1_500_000) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') setResumeDataUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const rate = checkSubmissionRateLimit(`job_${job.id}`);
    if (!rate.allowed) {
      setErrors({
        form: `Please wait ${rate.waitSeconds} seconds before submitting another application.`,
      });
      return;
    }

    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Full name is required.';
    if (!isValidEmail(email)) nextErrors.email = 'Valid email is required.';
    if (!phone.trim() || !isValidPhone(phone)) {
      nextErrors.phone = 'Valid phone number is required.';
    }
    const resumeCheck = validateResumeFile(resumeFile);
    if (!resumeCheck.valid) {
      nextErrors.resume = resumeCheck.error ?? 'Valid resume is required.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0 || !resumeFile) return;

    submitApplication({
      jobId: job.id,
      jobTitle: job.title,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      resumeFileName: resumeFile.name,
      resumeFileSize: resumeFile.size,
      resumeFileType: resumeFile.type || 'application/octet-stream',
      resumeDataUrl,
      coverNote: coverNote.trim(),
    });
    markSubmissionTimestamp(`job_${job.id}`);
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <PageBanner
        eyebrow={`${job.department} · ${job.type}`}
        title={job.title}
        subtitle={`${job.location} · Apply before ${job.lastDate}`}
      />

      <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-14 md:py-20 bg-white">
        <div className="kk-container space-y-8">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#073A78] hover:text-[#3F6609]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to open roles</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-8">
              <div className="flex flex-wrap gap-4 text-[14px] text-[#4E5D75]">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EEF3FA] text-[#073A78] font-medium">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                  {job.location}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F1F7E4] text-[#3F6609] font-medium">
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  Deadline: {job.lastDate}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="font-heading font-bold text-[22px] text-[#073A78]">
                  About the role
                </h2>
                <p className="text-[16px] leading-[1.65] text-[#4E5D75]">{job.description}</p>
              </div>

              <div className="space-y-3">
                <h2 className="font-heading font-bold text-[22px] text-[#073A78]">
                  What we look for
                </h2>
                <ul className="space-y-2.5">
                  {job.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5 text-[15px] text-[#06244C]">
                      <CheckCircle2
                        className="w-5 h-5 text-[#8DBB26] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-[#D9E2EF] rounded-[20px] p-6 sm:p-8">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#F1F7E4] text-[#3F6609] inline-flex items-center justify-center">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading font-bold text-[24px] text-[#073A78]">
                    Application submitted
                  </h2>
                  <p className="text-[15px] text-[#4E5D75] max-w-[380px] mx-auto">
                    Thank you, {name}. Our HR team has received your resume ({resumeFile?.name}) and
                    will reach out by email if shortlisted.
                  </p>
                  <Link
                    to="/careers"
                    className="inline-flex bg-[#8DBB26] text-[#06244C] font-medium text-[15px] px-6 py-2.5 rounded-[12px]"
                  >
                    Browse other roles
                  </Link>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                  <h2 className="font-heading font-bold text-[22px] text-[#073A78]">
                    Apply for {job.title}
                  </h2>

                  {errors.form && (
                    <p
                      role="alert"
                      className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-red-700 text-[13px]"
                    >
                      {errors.form}
                    </p>
                  )}

                  <div>
                    <label htmlFor="app-name" className="block text-[13px] font-medium mb-1">
                      Full name (required)
                    </label>
                    <input
                      id="app-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full h-11 px-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                    />
                    {errors.name && <p className="text-[13px] text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="app-email" className="block text-[13px] font-medium mb-1">
                        Email (required)
                      </label>
                      <input
                        id="app-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                      />
                      {errors.email && (
                        <p className="text-[13px] text-red-600 mt-1">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="app-phone" className="block text-[13px] font-medium mb-1">
                        Phone (required)
                      </label>
                      <input
                        id="app-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full h-11 px-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                      />
                      {errors.phone && (
                        <p className="text-[13px] text-red-600 mt-1">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="app-resume" className="block text-[13px] font-medium mb-1">
                      Resume — PDF or DOCX, max 5 MB (required)
                    </label>
                    <label
                      htmlFor="app-resume"
                      className="flex items-center justify-between gap-3 p-4 rounded-[12px] border border-dashed border-[#073A78]/40 bg-[#EEF3FA]/50 hover:bg-[#EEF3FA] transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-3 min-w-0">
                        <FileText className="w-5 h-5 text-[#073A78] shrink-0" aria-hidden="true" />
                        <span className="truncate text-[14px] text-[#06244C]">
                          {resumeFile
                            ? `${resumeFile.name} (${(resumeFile.size / 1024).toFixed(0)} KB)`
                            : 'Choose PDF or DOCX file'}
                        </span>
                      </span>
                      <Upload className="w-4 h-4 text-[#073A78] shrink-0" aria-hidden="true" />
                    </label>
                    <input
                      id="app-resume"
                      type="file"
                      accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange={(e) => handleFileChange(e.target.files?.[0] ?? null)}
                      className="sr-only"
                    />
                    {errors.resume && (
                      <p className="text-[13px] text-red-600 mt-1">{errors.resume}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="app-note" className="block text-[13px] font-medium mb-1">
                      Portfolio link or short note
                    </label>
                    <textarea
                      id="app-note"
                      rows={3}
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      placeholder="Share GitHub, Figma portfolio, or why you are excited about this role"
                      className="w-full p-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[16px] py-3 rounded-[12px] transition-colors"
                  >
                    Submit application
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

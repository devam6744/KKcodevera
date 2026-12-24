import { Download, FileText, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { ApplicationStatus, Job } from '../../types/domain';
import { slugify } from '../../utils/validators';

const APP_STATUSES: ApplicationStatus[] = [
  'New',
  'Shortlisted',
  'Interview',
  'Selected',
  'Rejected',
];

export function CareersManager() {
  usePageMeta('Jobs & Applications Admin', 'Post jobs, review resumes, and update candidate statuses.');
  const { db, upsertJob, deleteJob, updateApplicationStatus } = useStore();
  const [tab, setTab] = useState<'applications' | 'jobs'>('applications');
  const [editingJob, setEditingJob] = useState<Job | null>(null);

  const handleSaveJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingJob || !editingJob.title.trim()) return;
    upsertJob({
      ...editingJob,
      slug: editingJob.slug.trim() || slugify(editingJob.title),
    });
    setEditingJob(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-[26px] text-[#073A78]">
            Jobs &amp; Applications
          </h1>
          <p className="text-[14px] text-[#4E5D75]">
            Pipeline: New → Shortlisted → Interview → Selected or Rejected
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setTab('jobs');
            setEditingJob({
              id: `job-${Date.now()}`,
              title: '',
              slug: '',
              type: 'Internship',
              location: 'Ahmedabad / Hybrid',
              department: 'Engineering',
              description: '',
              requirements: ['Strong fundamentals'],
              lastDate: '2027-03-01',
              status: 'Open',
            });
          }}
          className="inline-flex items-center gap-2 bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[14px] px-4 py-2.5 rounded-[12px]"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Post new job</span>
        </button>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('applications')}
          className={`px-4 py-2 rounded-[10px] text-[14px] font-medium ${
            tab === 'applications'
              ? 'bg-[#06244C] text-white'
              : 'bg-white border border-[#D9E2EF] text-[#073A78]'
          }`}
        >
          Applications ({db.applications.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('jobs')}
          className={`px-4 py-2 rounded-[10px] text-[14px] font-medium ${
            tab === 'jobs'
              ? 'bg-[#06244C] text-white'
              : 'bg-white border border-[#D9E2EF] text-[#073A78]'
          }`}
        >
          Job Openings ({db.jobs.length})
        </button>
      </div>

      {tab === 'applications' ? (
        <div className="bg-white border border-[#D9E2EF] rounded-[18px] divide-y divide-[#D9E2EF]">
          {db.applications.length === 0 ? (
            <p className="p-8 text-center text-[14px] text-[#4E5D75]">No applications yet.</p>
          ) : (
            db.applications.map((app) => (
              <div
                key={app.id}
                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-heading font-bold text-[16px] text-[#073A78]">
                      {app.name}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[#EEF3FA] text-[#073A78]">
                      {app.jobTitle}
                    </span>
                  </div>
                  <p className="text-[13px] text-[#4E5D75]">
                    {app.email} · {app.phone}
                  </p>
                  {app.coverNote && <p className="text-[13px] text-[#06244C]">{app.coverNote}</p>}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#3F6609]">
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      {app.resumeFileName} ({Math.max(1, Math.round(app.resumeFileSize / 1024))} KB)
                    </span>
                    {app.resumeDataUrl && (
                      <a
                        href={app.resumeDataUrl}
                        download={app.resumeFileName}
                        className="inline-flex items-center gap-1 text-[12px] font-medium text-[#073A78] underline"
                      >
                        <Download className="w-3 h-3" aria-hidden="true" />
                        Download resume
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                  <input
                    type="text"
                    value={app.note}
                    onChange={(e) => updateApplicationStatus(app.id, app.status, e.target.value)}
                    placeholder="HR note..."
                    className="h-9 px-3 rounded-[10px] border border-[#D9E2EF] text-[13px] w-full sm:w-[200px]"
                  />
                  <select
                    aria-label={`Status for ${app.name}`}
                    value={app.status}
                    onChange={(e) =>
                      updateApplicationStatus(app.id, e.target.value as ApplicationStatus)
                    }
                    className="h-9 px-3 rounded-[10px] border border-[#D9E2EF] text-[13px] bg-white font-medium text-[#06244C]"
                  >
                    {APP_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] divide-y divide-[#D9E2EF]">
            {db.jobs.map((job) => (
              <div key={job.id} className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                    {job.title}
                  </p>
                  <p className="text-[12px] text-[#4E5D75]">
                    {job.type} · {job.location} · Due {job.lastDate}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      upsertJob({
                        ...job,
                        status: job.status === 'Open' ? 'Closed' : 'Open',
                      })
                    }
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                      job.status === 'Open'
                        ? 'bg-[#F1F7E4] text-[#3F6609]'
                        : 'bg-gray-100 text-[#4E5D75]'
                    }`}
                  >
                    {job.status}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingJob(job)}
                    className="px-3 py-1.5 rounded-[8px] bg-[#EEF3FA] text-[#073A78] text-[12px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteJob(job.id)}
                    aria-label={`Delete ${job.title}`}
                    className="p-2 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6">
            {!editingJob ? (
              <p className="text-[14px] text-[#4E5D75]">
                Select a job opening to edit or click &ldquo;Post new job&rdquo;.
              </p>
            ) : (
              <form onSubmit={handleSaveJob} className="space-y-3">
                <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
                  Edit Job Opening
                </h2>
                <input
                  type="text"
                  required
                  value={editingJob.title}
                  onChange={(e) => setEditingJob({ ...editingJob, title: e.target.value })}
                  placeholder="Role title"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={editingJob.type}
                    onChange={(e) =>
                      setEditingJob({ ...editingJob, type: e.target.value as Job['type'] })
                    }
                    className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px] bg-white"
                  >
                    <option value="Internship">Internship</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                  <input
                    type="text"
                    value={editingJob.location}
                    onChange={(e) => setEditingJob({ ...editingJob, location: e.target.value })}
                    placeholder="Location"
                    className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                  />
                </div>
                <input
                  type="date"
                  value={editingJob.lastDate}
                  onChange={(e) => setEditingJob({ ...editingJob, lastDate: e.target.value })}
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={3}
                  value={editingJob.description}
                  onChange={(e) =>
                    setEditingJob({ ...editingJob, description: e.target.value })
                  }
                  placeholder="Role description"
                  className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2 rounded-[10px]"
                  >
                    Save job
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingJob(null)}
                    className="border border-[#D9E2EF] text-[#4E5D75] text-[14px] px-4 py-2 rounded-[10px]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

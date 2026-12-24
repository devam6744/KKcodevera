import { ArrowRight, Briefcase, Eye, Inbox, MailCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';

export function AdminDashboard() {
  usePageMeta('Admin Dashboard', 'Overview of leads, applications, and website visits.');
  const { db, currentAdmin } = useStore();

  const totalSubmissions = db.leads.length + db.applications.length;
  const maxDailyVisits = Math.max(...db.analytics.dailyVisits.map((d) => d.visits), 1);
  const canSeeLeads = currentAdmin?.role === 'Admin' || currentAdmin?.role === 'Sales';
  const canSeeCareers = currentAdmin?.role === 'Admin' || currentAdmin?.role === 'HR';

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#3F6609]">
            Staff Overview
          </p>
          <h1 className="font-heading font-bold text-[28px] text-[#073A78]">Dashboard</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {canSeeLeads && (
            <Link
              to="/admin/leads"
              className="bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[14px] px-4 py-2 rounded-[10px]"
            >
              Manage leads
            </Link>
          )}
          {canSeeCareers && (
            <Link
              to="/admin/careers"
              className="bg-white border border-[#D9E2EF] hover:bg-[#EEF3FA] text-[#073A78] font-medium text-[14px] px-4 py-2 rounded-[10px]"
            >
              Review applications
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white border border-[#D9E2EF] rounded-[18px] p-5 space-y-2">
          <div className="flex items-center justify-between text-[#4E5D75] text-[13px]">
            <span>Total Page Visits</span>
            <Eye className="w-4 h-4 text-[#073A78]" aria-hidden="true" />
          </div>
          <p className="font-heading font-bold text-[30px] text-[#073A78]">
            {db.analytics.totalVisits.toLocaleString()}
          </p>
          <p className="text-[12px] text-[#3F6609]">Live route counter active</p>
        </div>

        <div className="bg-white border border-[#D9E2EF] rounded-[18px] p-5 space-y-2">
          <div className="flex items-center justify-between text-[#4E5D75] text-[13px]">
            <span>Project Leads</span>
            <Inbox className="w-4 h-4 text-[#073A78]" aria-hidden="true" />
          </div>
          <p className="font-heading font-bold text-[30px] text-[#073A78]">{db.leads.length}</p>
          <p className="text-[12px] text-[#4E5D75]">
            {db.leads.filter((l) => l.status === 'New').length} awaiting follow-up
          </p>
        </div>

        <div className="bg-white border border-[#D9E2EF] rounded-[18px] p-5 space-y-2">
          <div className="flex items-center justify-between text-[#4E5D75] text-[13px]">
            <span>Job Applications</span>
            <Briefcase className="w-4 h-4 text-[#073A78]" aria-hidden="true" />
          </div>
          <p className="font-heading font-bold text-[30px] text-[#073A78]">
            {db.applications.length}
          </p>
          <p className="text-[12px] text-[#4E5D75]">
            {db.jobs.filter((j) => j.status === 'Open').length} open roles listed
          </p>
        </div>

        <div className="bg-white border border-[#D9E2EF] rounded-[18px] p-5 space-y-2">
          <div className="flex items-center justify-between text-[#4E5D75] text-[13px]">
            <span>Form Submissions</span>
            <MailCheck className="w-4 h-4 text-[#3F6609]" aria-hidden="true" />
          </div>
          <p className="font-heading font-bold text-[30px] text-[#3F6609]">{totalSubmissions}</p>
          <p className="text-[12px] text-[#4E5D75]">
            {db.newsletter.length} newsletter subscribers
          </p>
        </div>
      </div>

      {/* Analytics bar breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
              Weekly Visits &amp; Submissions
            </h2>
            <span className="text-[12px] text-[#4E5D75]">Last 7 days</span>
          </div>
          <div className="grid grid-cols-7 gap-3 items-end h-[180px] pt-4">
            {db.analytics.dailyVisits.map((item) => {
              const heightPct = Math.max(Math.round((item.visits / maxDailyVisits) * 100), 12);
              return (
                <div key={item.day} className="flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[11px] font-medium text-[#4E5D75]">{item.visits}</span>
                  <div className="w-full max-w-[36px] bg-[#EEF3FA] rounded-t-[8px] flex-1 flex items-end overflow-hidden">
                    <div
                      style={{ height: `${heightPct}%` }}
                      className="w-full bg-[#073A78] rounded-t-[8px] transition-all duration-500"
                    />
                  </div>
                  <span className="text-[12px] font-medium text-[#06244C]">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6 space-y-4">
          <h2 className="font-heading font-bold text-[18px] text-[#073A78]">Lead Pipeline</h2>
          <div className="space-y-3">
            {(['New', 'Contacted', 'Proposal sent', 'Won', 'Lost'] as const).map((status) => {
              const count = db.leads.filter((l) => l.status === status).length;
              const pct = db.leads.length ? Math.round((count / db.leads.length) * 100) : 0;
              return (
                <div key={status} className="space-y-1">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="font-medium text-[#06244C]">{status}</span>
                    <span className="text-[#4E5D75]">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#EEF3FA] overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full bg-[#8DBB26] rounded-full transition-all duration-300"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {canSeeLeads && (
          <div className="bg-white border border-[#D9E2EF] rounded-[18px] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-[18px] text-[#073A78]">Recent Leads</h2>
              <Link
                to="/admin/leads"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#073A78]"
              >
                All <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="divide-y divide-[#D9E2EF]">
              {db.leads.slice(0, 4).map((lead) => (
                <div key={lead.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-[14px] text-[#06244C] truncate">{lead.name}</p>
                    <p className="text-[12px] text-[#4E5D75] truncate">
                      {lead.service} · {lead.email}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#EEF3FA] text-[#073A78] shrink-0">
                    {lead.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {canSeeCareers && (
          <div className="bg-white border border-[#D9E2EF] rounded-[18px] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
                Recent Applications
              </h2>
              <Link
                to="/admin/careers"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#073A78]"
              >
                All <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="divide-y divide-[#D9E2EF]">
              {db.applications.slice(0, 4).map((app) => (
                <div key={app.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-medium text-[14px] text-[#06244C] truncate">{app.name}</p>
                    <p className="text-[12px] text-[#4E5D75] truncate">
                      {app.jobTitle} · {app.resumeFileName}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#F1F7E4] text-[#3F6609] shrink-0">
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

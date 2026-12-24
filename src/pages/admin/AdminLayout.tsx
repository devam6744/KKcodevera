import {
  Briefcase,
  ExternalLink,
  FileText,
  FolderKanban,
  Inbox,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  RotateCcw,
  Settings,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, NavLink, Outlet } from 'react-router-dom';
import { KKLogoWordmark } from '../../components/brand/KKMark';
import { useStore } from '../../data/store';
import type { AdminRole } from '../../types/domain';

interface NavModule {
  label: string;
  to: string;
  roles: AdminRole[];
  icon: typeof LayoutDashboard;
  end?: boolean;
}

const ADMIN_MODULES: NavModule[] = [
  {
    label: 'Dashboard',
    to: '/admin',
    roles: ['Admin', 'Sales', 'Editor', 'HR'],
    icon: LayoutDashboard,
    end: true,
  },
  {
    label: 'Leads CRM',
    to: '/admin/leads',
    roles: ['Admin', 'Sales'],
    icon: Inbox,
  },
  {
    label: 'Services & Industries',
    to: '/admin/catalog',
    roles: ['Admin', 'Editor'],
    icon: Layers,
  },
  {
    label: 'Work & Testimonials',
    to: '/admin/portfolio',
    roles: ['Admin', 'Editor'],
    icon: FolderKanban,
  },
  {
    label: 'Team, FAQ & Blog',
    to: '/admin/content',
    roles: ['Admin', 'Editor'],
    icon: FileText,
  },
  {
    label: 'Jobs & Applications',
    to: '/admin/careers',
    roles: ['Admin', 'HR'],
    icon: Briefcase,
  },
  {
    label: 'Settings & Users',
    to: '/admin/settings',
    roles: ['Admin'],
    icon: Settings,
  },
];

export function AdminLayout() {
  const { currentAdmin, logoutAdmin, resetDemoData, db } = useStore();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (!currentAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  const allowedModules = ADMIN_MODULES.filter((m) => m.roles.includes(currentAdmin.role));
  const newLeadCount = db.leads.filter((l) => l.status === 'New').length;
  const newAppCount = db.applications.filter((a) => a.status === 'New').length;

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-5 bg-[#06244C] text-white">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/admin" onClick={() => setMobileNavOpen(false)}>
            <KKLogoWordmark variant="on-dark" />
          </Link>
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="lg:hidden p-2 rounded-[10px] text-[#C9D8EF] hover:bg-white/10"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="bg-white/10 rounded-[14px] px-4 py-3 border border-white/10">
          <p className="text-[11px] uppercase tracking-[0.08em] text-[#B7DB62] font-semibold">
            {currentAdmin.role} role
          </p>
          <p className="font-heading font-bold text-[14px] text-white truncate mt-0.5">
            {currentAdmin.name}
          </p>
          <p className="text-[12px] text-[#C9D8EF] truncate">{currentAdmin.email}</p>
        </div>

        <nav className="space-y-1" aria-label="Admin navigation">
          {allowedModules.map((mod) => {
            const Icon = mod.icon;
            const badge =
              mod.to === '/admin/leads' && newLeadCount > 0
                ? newLeadCount
                : mod.to === '/admin/careers' && newAppCount > 0
                  ? newAppCount
                  : null;

            return (
              <NavLink
                key={mod.to}
                to={mod.to}
                end={mod.end}
                onClick={() => setMobileNavOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-[12px] text-[14px] font-medium transition-colors ${
                    isActive
                      ? 'bg-[#8DBB26] text-[#06244C] font-semibold'
                      : 'text-[#C9D8EF] hover:bg-white/10 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{mod.label}</span>
                </span>
                {badge !== null && (
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-[#073A78] text-[#B7DB62]">
                    {badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="space-y-2 pt-4 border-t border-white/15">
        <Link
          to="/"
          className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-[12px] text-[13px] text-[#C9D8EF] hover:bg-white/10 hover:text-white transition-colors"
        >
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          <span>View Public Website</span>
        </Link>
        <button
          type="button"
          onClick={resetDemoData}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-[12px] text-[13px] text-[#C9D8EF] hover:bg-white/10 hover:text-white transition-colors"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reset Demo Data</span>
        </button>
        <button
          type="button"
          onClick={logoutAdmin}
          className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-[12px] text-[13px] text-red-200 hover:bg-red-500/20 hover:text-white transition-colors"
        >
          <LogOut className="w-4 h-4" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EEF3FA]/50 flex">
      <aside className="hidden lg:block w-[272px] shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#06244C]/50"
            onClick={() => setMobileNavOpen(false)}
          />
          <aside className="relative z-10 w-[272px] h-full">{sidebarContent}</aside>
        </div>
      )}

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden bg-white border-b border-[#D9E2EF] px-4 py-3 flex items-center justify-between sticky top-0 z-30">
          <button
            type="button"
            onClick={() => setMobileNavOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-[10px] border border-[#D9E2EF] text-[14px] font-medium text-[#06244C]"
          >
            <Menu className="w-4 h-4" aria-hidden="true" />
            <span>Menu</span>
          </button>
          <span className="font-heading font-bold text-[15px] text-[#073A78]">
            KK Admin ({currentAdmin.role})
          </span>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1280px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { KKLogoWordmark } from '../../components/brand/KKMark';
import { useStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { AdminRole } from '../../types/domain';

const DEMO_ROLES: { role: AdminRole; email: string; access: string }[] = [
  { role: 'Admin', email: 'admin@kkcodevera.com', access: 'Full access & settings' },
  { role: 'Sales', email: 'sales@kkcodevera.com', access: 'Leads & CSV export' },
  { role: 'Editor', email: 'editor@kkcodevera.com', access: 'Services, Work, Team, Blog' },
  { role: 'HR', email: 'hr@kkcodevera.com', access: 'Jobs & resume review' },
];

export function AdminLoginPage() {
  usePageMeta('Admin Login', 'Role-based staff login for KK CodeVera custom admin panel.');
  const { currentAdmin, loginAdmin, loginAsRole } = useStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('admin@kkcodevera.com');
  const [password, setPassword] = useState('kkcodevera-demo');
  const [error, setError] = useState('');

  if (currentAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError('Please enter your password.');
      return;
    }
    const res = loginAdmin(email, password);
    if (!res.ok) {
      setError(res.error ?? 'Invalid credentials.');
      return;
    }
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#EEF3FA] via-white to-[#F1F7E4] flex flex-col justify-center items-center px-5 py-12">
      <div className="w-full max-w-[480px] space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#073A78] hover:text-[#3F6609]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Public website</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium px-3 py-1 rounded-full bg-[#06244C] text-[#B7DB62]">
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Custom Staff Console</span>
          </span>
        </div>

        <div className="bg-white border border-[#D9E2EF] rounded-[20px] p-8 shadow-[0_20px_44px_-20px_rgba(6,36,76,0.18)] space-y-6">
          <div className="space-y-2">
            <KKLogoWordmark />
            <h1 className="font-heading font-bold text-[24px] text-[#073A78] pt-2">
              Staff sign in
            </h1>
            <p className="text-[14px] text-[#4E5D75]">
              Role-based manual control panel for leads, website content, and hiring.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <p
                role="alert"
                className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-red-700 text-[13px]"
              >
                {error}
              </p>
            )}

            <div>
              <label htmlFor="admin-email" className="block text-[13px] font-medium mb-1">
                Staff email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-11 px-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
              />
            </div>

            <div>
              <label htmlFor="admin-pass" className="block text-[13px] font-medium mb-1">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-pass"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full h-11 pl-3.5 pr-10 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                />
                <Lock
                  className="w-4 h-4 text-[#4E5D75] absolute right-3.5 top-3.5"
                  aria-hidden="true"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[15px] py-3 rounded-[12px] transition-colors"
            >
              Sign in to Admin Panel
            </button>
          </form>

          <div className="pt-5 border-t border-[#D9E2EF] space-y-3">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4E5D75]">
              Quick preview by staff role
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DEMO_ROLES.map((item) => (
                <button
                  key={item.role}
                  type="button"
                  onClick={() => {
                    loginAsRole(item.role);
                    navigate('/admin');
                  }}
                  className="text-left p-3 rounded-[12px] border border-[#D9E2EF] hover:border-[#073A78] hover:bg-[#EEF3FA]/60 transition-colors"
                >
                  <p className="font-heading font-bold text-[14px] text-[#073A78]">{item.role}</p>
                  <p className="text-[12px] text-[#4E5D75]">{item.access}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

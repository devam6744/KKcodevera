import { CheckCircle2, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { AdminRole, AdminUser } from '../../types/domain';

export function SettingsUsersManager() {
  usePageMeta('Settings & Users Admin', 'Manage company details, legal copy, and staff accounts.');
  const { db, updateSettings, upsertAdminUser, deleteAdminUser } = useStore();

  const [form, setForm] = useState(db.settings);
  const [savedBanner, setSavedBanner] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<AdminRole>('Editor');

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(form);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3000);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;
    const newUser: AdminUser = {
      id: `usr-${Date.now()}`,
      name: newUserName.trim(),
      email: newUserEmail.trim(),
      passwordHash: 'demo-hash',
      role: newUserRole,
      active: true,
    };
    upsertAdminUser(newUser);
    setNewUserName('');
    setNewUserEmail('');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading font-bold text-[26px] text-[#073A78]">
          Settings &amp; Staff Users
        </h1>
        <p className="text-[14px] text-[#4E5D75]">
          Update company contact details, social links, legal pages, and role-based staff accounts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSaveSettings}
          className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] p-6 space-y-4"
        >
          <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
            Company Contact &amp; Legal Info
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[12px] font-medium mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium mb-1">Phone</label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium mb-1">WhatsApp number</label>
              <input
                type="text"
                value={form.whatsappNumber}
                onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
                className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12px] font-medium mb-1">City</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[12px] font-medium mb-1">Office Address</label>
            <input
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium mb-1">Privacy Policy Text</label>
            <textarea
              rows={3}
              value={form.privacyText}
              onChange={(e) => setForm({ ...form, privacyText: e.target.value })}
              className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[13px]"
            />
          </div>

          <div>
            <label className="block text-[12px] font-medium mb-1">Terms of Use Text</label>
            <textarea
              rows={3}
              value={form.termsText}
              onChange={(e) => setForm({ ...form, termsText: e.target.value })}
              className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[13px]"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[14px] px-5 py-2.5 rounded-[10px]"
            >
              Save settings
            </button>
            {savedBanner && (
              <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#3F6609]">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Saved &amp; live on public site
              </span>
            )}
          </div>
        </form>

        <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6 space-y-5">
          <h2 className="font-heading font-bold text-[18px] text-[#073A78]">Staff Accounts</h2>

          <div className="divide-y divide-[#D9E2EF]">
            {db.adminUsers.map((u) => (
              <div key={u.id} className="py-3 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-medium text-[14px] text-[#06244C] truncate">{u.name}</p>
                  <p className="text-[12px] text-[#4E5D75] truncate">{u.email}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <select
                    aria-label={`Role for ${u.name}`}
                    value={u.role}
                    onChange={(e) =>
                      upsertAdminUser({ ...u, role: e.target.value as AdminRole })
                    }
                    className="h-8 px-2 rounded-[8px] border border-[#D9E2EF] text-[12px] bg-white"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Sales">Sales</option>
                    <option value="Editor">Editor</option>
                    <option value="HR">HR</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteAdminUser(u.id)}
                    aria-label={`Remove ${u.name}`}
                    className="p-1.5 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddUser} className="pt-4 border-t border-[#D9E2EF] space-y-2.5">
            <p className="text-[13px] font-heading font-bold text-[#073A78]">Add staff member</p>
            <input
              type="text"
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              placeholder="Staff name"
              className="w-full h-9 px-3 rounded-[10px] border border-[#D9E2EF] text-[13px]"
            />
            <div className="flex gap-2">
              <input
                type="email"
                value={newUserEmail}
                onChange={(e) => setNewUserEmail(e.target.value)}
                placeholder="staff@kkcodevera.com"
                className="flex-1 h-9 px-3 rounded-[10px] border border-[#D9E2EF] text-[13px]"
              />
              <select
                value={newUserRole}
                onChange={(e) => setNewUserRole(e.target.value as AdminRole)}
                className="h-9 px-2.5 rounded-[10px] border border-[#D9E2EF] text-[13px] bg-white"
              >
                <option value="Admin">Admin</option>
                <option value="Sales">Sales</option>
                <option value="Editor">Editor</option>
                <option value="HR">HR</option>
              </select>
            </div>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 bg-[#06244C] text-white text-[13px] font-medium px-4 py-2 rounded-[10px]"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add staff user</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

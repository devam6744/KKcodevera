import { Download, MessageSquarePlus, Search } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { Lead, LeadStatus } from '../../types/domain';
import { leadsToCsv } from '../../utils/validators';

const LEAD_STATUSES: LeadStatus[] = ['New', 'Contacted', 'Proposal sent', 'Won', 'Lost'];

export function LeadsManager() {
  usePageMeta('Leads CRM', 'View, assign, annotate, and export project leads.');
  const { db, updateLead, updateLeadStatus, addLeadNote } = useStore();
  const [statusFilter, setStatusFilter] = useState<'All' | LeadStatus>('All');
  const [search, setSearch] = useState('');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(db.leads[0]?.id ?? null);
  const [noteInput, setNoteInput] = useState('');

  const filteredLeads = db.leads.filter((l) => {
    const matchStatus = statusFilter === 'All' || l.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      l.name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      l.company.toLowerCase().includes(q) ||
      l.service.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const selectedLead: Lead | undefined =
    filteredLeads.find((l) => l.id === selectedLeadId) ?? filteredLeads[0];

  const handleExportCsv = () => {
    const csv = leadsToCsv(filteredLeads);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `kk-codevera-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-[26px] text-[#073A78]">Leads CRM</h1>
          <p className="text-[14px] text-[#4E5D75]">
            Pipeline: New → Contacted → Proposal sent → Won or Lost
          </p>
        </div>
        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-2 bg-[#06244C] hover:bg-[#073A78] text-white text-[14px] font-medium px-4 py-2.5 rounded-[12px] transition-colors"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Export CSV</span>
        </button>
      </div>

      <div className="bg-white border border-[#D9E2EF] rounded-[18px] p-4 flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...LEAD_STATUSES] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                statusFilter === st
                  ? 'bg-[#06244C] text-white'
                  : 'bg-[#EEF3FA] text-[#073A78] hover:bg-[#D9E2EF]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-[260px]">
          <Search className="w-4 h-4 text-[#4E5D75] absolute left-3 top-3" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search leads..."
            className="w-full h-10 pl-9 pr-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] overflow-hidden">
          {filteredLeads.length === 0 ? (
            <p className="p-8 text-center text-[#4E5D75] text-[14px]">No matching leads found.</p>
          ) : (
            <div className="divide-y divide-[#D9E2EF]">
              {filteredLeads.map((lead) => (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => setSelectedLeadId(lead.id)}
                  className={`w-full text-left p-4 flex items-center justify-between gap-4 transition-colors ${
                    selectedLead?.id === lead.id ? 'bg-[#EEF3FA]' : 'hover:bg-[#EEF3FA]/40'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                      {lead.name}{' '}
                      {lead.company && (
                        <span className="font-sans font-normal text-[#4E5D75]">
                          · {lead.company}
                        </span>
                      )}
                    </p>
                    <p className="text-[13px] text-[#4E5D75] truncate">
                      {lead.service} · {lead.budgetRange}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[12px] font-medium bg-[#F1F7E4] text-[#3F6609] shrink-0">
                    {lead.status}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6 space-y-5">
          {!selectedLead ? (
            <p className="text-[14px] text-[#4E5D75]">Select a lead to view details.</p>
          ) : (
            <>
              <div className="space-y-1">
                <p className="text-[12px] text-[#4E5D75]">Source: {selectedLead.sourcePage}</p>
                <h2 className="font-heading font-bold text-[20px] text-[#073A78]">
                  {selectedLead.name}
                </h2>
                <p className="text-[14px] text-[#4E5D75]">
                  {selectedLead.email} {selectedLead.phone && `· ${selectedLead.phone}`}
                </p>
              </div>

              <div className="p-4 rounded-[12px] bg-[#EEF3FA]/60 text-[14px] text-[#06244C]">
                {selectedLead.message}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="lead-status" className="block text-[12px] font-medium mb-1">
                    Status
                  </label>
                  <select
                    id="lead-status"
                    value={selectedLead.status}
                    onChange={(e) =>
                      updateLeadStatus(selectedLead.id, e.target.value as LeadStatus)
                    }
                    className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px] bg-white"
                  >
                    {LEAD_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="lead-assignee" className="block text-[12px] font-medium mb-1">
                    Assign staff
                  </label>
                  <select
                    id="lead-assignee"
                    value={selectedLead.assignedTo}
                    onChange={(e) => updateLead(selectedLead.id, { assignedTo: e.target.value })}
                    className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px] bg-white"
                  >
                    <option value="Unassigned">Unassigned</option>
                    {db.adminUsers.map((u) => (
                      <option key={u.id} value={u.name}>
                        {u.name} ({u.role})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-[#D9E2EF]">
                <h3 className="font-heading font-bold text-[14px] text-[#073A78]">
                  Follow-up Notes
                </h3>
                {selectedLead.notes.length === 0 ? (
                  <p className="text-[13px] text-[#4E5D75]">No notes added yet.</p>
                ) : (
                  <ul className="space-y-2">
                    {selectedLead.notes.map((n, i) => (
                      <li
                        key={i}
                        className="text-[13px] p-2.5 rounded-[10px] bg-[#F1F7E4]/70 text-[#06244C]"
                      >
                        {n}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Add call or email note..."
                    className="flex-1 h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addLeadNote(selectedLead.id, noteInput);
                      setNoteInput('');
                    }}
                    className="inline-flex items-center gap-1.5 bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[13px] px-3.5 rounded-[10px]"
                  >
                    <MessageSquarePlus className="w-4 h-4" aria-hidden="true" />
                    <span>Add</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

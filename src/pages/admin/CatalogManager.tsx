import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { Industry, Service } from '../../types/domain';
import { slugify } from '../../utils/validators';

export function CatalogManager() {
  usePageMeta('Services & Industries Admin', 'Add, edit, hide, and reorder services and industries.');
  const {
    db,
    upsertService,
    deleteService,
    reorderService,
    upsertIndustry,
    deleteIndustry,
    reorderIndustry,
  } = useStore();

  const [tab, setTab] = useState<'services' | 'industries'>('services');
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [editingIndustry, setEditingIndustry] = useState<Industry | null>(null);

  const sortedServices = [...db.services].sort((a, b) => a.order - b.order);
  const sortedIndustries = [...db.industries].sort((a, b) => a.order - b.order);

  const handleSaveService = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !editingService.title.trim()) return;
    upsertService({
      ...editingService,
      slug: editingService.slug.trim() || slugify(editingService.title),
    });
    setEditingService(null);
  };

  const handleSaveIndustry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingIndustry || !editingIndustry.title.trim()) return;
    upsertIndustry({
      ...editingIndustry,
      slug: editingIndustry.slug.trim() || slugify(editingIndustry.title),
    });
    setEditingIndustry(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-[26px] text-[#073A78]">
            Services &amp; Industries
          </h1>
          <p className="text-[14px] text-[#4E5D75]">
            Changes reflect immediately on the public website.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (tab === 'services') {
              setEditingService({
                id: `srv-${Date.now()}`,
                title: '',
                slug: '',
                summary: '',
                bullets: ['Item one', 'Item two'],
                details: '',
                benefits: ['Clear milestone planning'],
                technologies: ['React', 'Django'],
                faqs: [],
                icon: 'Globe',
                order: sortedServices.length + 1,
                visible: true,
              });
            } else {
              setEditingIndustry({
                id: `ind-${Date.now()}`,
                title: '',
                slug: '',
                description: '',
                highlights: ['Custom workflow'],
                icon: 'Rocket',
                order: sortedIndustries.length + 1,
                visible: true,
              });
            }
          }}
          className="inline-flex items-center gap-2 bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[14px] px-4 py-2.5 rounded-[12px]"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add {tab === 'services' ? 'service' : 'industry'}</span>
        </button>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('services')}
          className={`px-4 py-2 rounded-[10px] text-[14px] font-medium ${
            tab === 'services'
              ? 'bg-[#06244C] text-white'
              : 'bg-white border border-[#D9E2EF] text-[#073A78]'
          }`}
        >
          Services ({db.services.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('industries')}
          className={`px-4 py-2 rounded-[10px] text-[14px] font-medium ${
            tab === 'industries'
              ? 'bg-[#06244C] text-white'
              : 'bg-white border border-[#D9E2EF] text-[#073A78]'
          }`}
        >
          Industries ({db.industries.length})
        </button>
      </div>

      {tab === 'services' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] divide-y divide-[#D9E2EF]">
            {sortedServices.map((srv, idx) => (
              <div key={srv.id} className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                    {srv.order}. {srv.title}
                  </p>
                  <p className="text-[13px] text-[#4E5D75] truncate">{srv.summary}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => reorderService(srv.id, 'up')}
                    aria-label={`Move ${srv.title} up`}
                    className="p-2 rounded-[8px] border border-[#D9E2EF] disabled:opacity-40 hover:bg-[#EEF3FA]"
                  >
                    <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sortedServices.length - 1}
                    onClick={() => reorderService(srv.id, 'down')}
                    aria-label={`Move ${srv.title} down`}
                    className="p-2 rounded-[8px] border border-[#D9E2EF] disabled:opacity-40 hover:bg-[#EEF3FA]"
                  >
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => upsertService({ ...srv, visible: !srv.visible })}
                    aria-label={srv.visible ? `Hide ${srv.title}` : `Show ${srv.title}`}
                    className="p-2 rounded-[8px] border border-[#D9E2EF] hover:bg-[#EEF3FA]"
                  >
                    {srv.visible ? (
                      <Eye className="w-3.5 h-3.5 text-[#3F6609]" aria-hidden="true" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5 text-[#4E5D75]" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingService(srv)}
                    className="px-3 py-1.5 rounded-[8px] bg-[#EEF3FA] text-[#073A78] text-[12px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteService(srv.id)}
                    aria-label={`Delete ${srv.title}`}
                    className="p-2 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6">
            {!editingService ? (
              <p className="text-[14px] text-[#4E5D75]">
                Select a service to edit or click &ldquo;Add service&rdquo;.
              </p>
            ) : (
              <form onSubmit={handleSaveService} className="space-y-3">
                <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
                  Edit Service
                </h2>
                <input
                  type="text"
                  required
                  value={editingService.title}
                  onChange={(e) =>
                    setEditingService({ ...editingService, title: e.target.value })
                  }
                  placeholder="Service title"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <input
                  type="text"
                  value={editingService.summary}
                  onChange={(e) =>
                    setEditingService({ ...editingService, summary: e.target.value })
                  }
                  placeholder="Short summary"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={3}
                  value={editingService.details}
                  onChange={(e) =>
                    setEditingService({ ...editingService, details: e.target.value })
                  }
                  placeholder="Full service description"
                  className="w-full p-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <input
                  type="text"
                  value={editingService.bullets.join(', ')}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      bullets: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="Bullets (comma separated)"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <input
                  type="text"
                  value={editingService.technologies.join(', ')}
                  onChange={(e) =>
                    setEditingService({
                      ...editingService,
                      technologies: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="Technologies (comma separated)"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2 rounded-[10px]"
                  >
                    Save service
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="border border-[#D9E2EF] text-[#4E5D75] text-[14px] px-4 py-2 rounded-[10px]"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] divide-y divide-[#D9E2EF]">
            {sortedIndustries.map((ind, idx) => (
              <div key={ind.id} className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                    {ind.order}. {ind.title}
                  </p>
                  <p className="text-[13px] text-[#4E5D75] truncate">{ind.description}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => reorderIndustry(ind.id, 'up')}
                    aria-label={`Move ${ind.title} up`}
                    className="p-2 rounded-[8px] border border-[#D9E2EF] disabled:opacity-40"
                  >
                    <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sortedIndustries.length - 1}
                    onClick={() => reorderIndustry(ind.id, 'down')}
                    aria-label={`Move ${ind.title} down`}
                    className="p-2 rounded-[8px] border border-[#D9E2EF] disabled:opacity-40"
                  >
                    <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => upsertIndustry({ ...ind, visible: !ind.visible })}
                    aria-label={ind.visible ? `Hide ${ind.title}` : `Show ${ind.title}`}
                    className="p-2 rounded-[8px] border border-[#D9E2EF]"
                  >
                    {ind.visible ? (
                      <Eye className="w-3.5 h-3.5 text-[#3F6609]" aria-hidden="true" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5 text-[#4E5D75]" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingIndustry(ind)}
                    className="px-3 py-1.5 rounded-[8px] bg-[#EEF3FA] text-[#073A78] text-[12px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteIndustry(ind.id)}
                    aria-label={`Delete ${ind.title}`}
                    className="p-2 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6">
            {!editingIndustry ? (
              <p className="text-[14px] text-[#4E5D75]">
                Select an industry to edit or click &ldquo;Add industry&rdquo;.
              </p>
            ) : (
              <form onSubmit={handleSaveIndustry} className="space-y-3">
                <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
                  Edit Industry
                </h2>
                <input
                  type="text"
                  required
                  value={editingIndustry.title}
                  onChange={(e) =>
                    setEditingIndustry({ ...editingIndustry, title: e.target.value })
                  }
                  placeholder="Industry title"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={2}
                  value={editingIndustry.description}
                  onChange={(e) =>
                    setEditingIndustry({ ...editingIndustry, description: e.target.value })
                  }
                  placeholder="Short description"
                  className="w-full p-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <input
                  type="text"
                  value={editingIndustry.highlights.join(', ')}
                  onChange={(e) =>
                    setEditingIndustry({
                      ...editingIndustry,
                      highlights: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="Highlights (comma separated)"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2 rounded-[10px]"
                  >
                    Save industry
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingIndustry(null)}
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

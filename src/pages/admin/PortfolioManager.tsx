import { Check, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { Project, Testimonial } from '../../types/domain';
import { slugify } from '../../utils/validators';

export function PortfolioManager() {
  usePageMeta('Work & Testimonials Admin', 'Add, edit, upload images, and publish projects and testimonials.');
  const { db, upsertProject, deleteProject, upsertTestimonial, deleteTestimonial } = useStore();
  const [tab, setTab] = useState<'projects' | 'testimonials'>('projects');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);

  const handleImageUpload = (file: File | null) => {
    if (!file || !editingProject) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setEditingProject({ ...editingProject, images: [reader.result] });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject || !editingProject.title.trim()) return;
    upsertProject({
      ...editingProject,
      slug: editingProject.slug.trim() || slugify(editingProject.title),
    });
    setEditingProject(null);
  };

  const handleSaveTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingTestimonial || !editingTestimonial.person.trim()) return;
    upsertTestimonial(editingTestimonial);
    setEditingTestimonial(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-[26px] text-[#073A78]">
            Projects &amp; Testimonials
          </h1>
          <p className="text-[14px] text-[#4E5D75]">
            Upload project images, toggle publishing, and manage client quotes.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (tab === 'projects') {
              setEditingProject({
                id: `prj-${Date.now()}`,
                title: '',
                slug: '',
                clientName: '',
                industry: 'Startups',
                services: ['Web development'],
                summary: '',
                problem: '',
                solution: '',
                result: '',
                metrics: [],
                images: ['/images/project-tuition.jpg'],
                published: true,
              });
            } else {
              setEditingTestimonial({
                id: `test-${Date.now()}`,
                person: '',
                role: '',
                company: '',
                quote: '',
                permissionReceived: true,
              });
            }
          }}
          className="inline-flex items-center gap-2 bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[14px] px-4 py-2.5 rounded-[12px]"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add {tab === 'projects' ? 'project' : 'testimonial'}</span>
        </button>
      </div>

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setTab('projects')}
          className={`px-4 py-2 rounded-[10px] text-[14px] font-medium ${
            tab === 'projects'
              ? 'bg-[#06244C] text-white'
              : 'bg-white border border-[#D9E2EF] text-[#073A78]'
          }`}
        >
          Projects ({db.projects.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('testimonials')}
          className={`px-4 py-2 rounded-[10px] text-[14px] font-medium ${
            tab === 'testimonials'
              ? 'bg-[#06244C] text-white'
              : 'bg-white border border-[#D9E2EF] text-[#073A78]'
          }`}
        >
          Testimonials ({db.testimonials.length})
        </button>
      </div>

      {tab === 'projects' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] divide-y divide-[#D9E2EF]">
            {db.projects.map((p) => (
              <div key={p.id} className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.images[0]}
                    alt={p.title}
                    className="w-16 h-11 rounded-[8px] object-cover border border-[#D9E2EF] shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                      {p.title}
                    </p>
                    <p className="text-[12px] text-[#4E5D75] truncate">
                      {p.clientName} · {p.industry}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => upsertProject({ ...p, published: !p.published })}
                    aria-label={p.published ? `Unpublish ${p.title}` : `Publish ${p.title}`}
                    className="p-2 rounded-[8px] border border-[#D9E2EF]"
                  >
                    {p.published ? (
                      <Eye className="w-3.5 h-3.5 text-[#3F6609]" aria-hidden="true" />
                    ) : (
                      <EyeOff className="w-3.5 h-3.5 text-[#4E5D75]" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProject(p)}
                    className="px-3 py-1.5 rounded-[8px] bg-[#EEF3FA] text-[#073A78] text-[12px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteProject(p.id)}
                    aria-label={`Delete ${p.title}`}
                    className="p-2 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6">
            {!editingProject ? (
              <p className="text-[14px] text-[#4E5D75]">
                Select a project to edit or click &ldquo;Add project&rdquo;.
              </p>
            ) : (
              <form onSubmit={handleSaveProject} className="space-y-3">
                <h2 className="font-heading font-bold text-[18px] text-[#073A78]">Edit Project</h2>
                <input
                  type="text"
                  required
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  placeholder="Project title"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={editingProject.clientName}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, clientName: e.target.value })
                    }
                    placeholder="Client name"
                    className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                  />
                  <input
                    type="text"
                    value={editingProject.industry}
                    onChange={(e) =>
                      setEditingProject({ ...editingProject, industry: e.target.value })
                    }
                    placeholder="Industry"
                    className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                  />
                </div>
                <input
                  type="text"
                  value={editingProject.summary}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, summary: e.target.value })
                  }
                  placeholder="Short summary"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={2}
                  value={editingProject.problem}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, problem: e.target.value })
                  }
                  placeholder="Problem"
                  className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={2}
                  value={editingProject.solution}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, solution: e.target.value })
                  }
                  placeholder="Solution"
                  className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={2}
                  value={editingProject.result}
                  onChange={(e) =>
                    setEditingProject({ ...editingProject, result: e.target.value })
                  }
                  placeholder="Result"
                  className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div>
                  <label className="block text-[12px] font-medium mb-1">
                    Project cover image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageUpload(e.target.files?.[0] ?? null)}
                    className="text-[12px] text-[#4E5D75]"
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2 rounded-[10px]"
                  >
                    Save project
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingProject(null)}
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
            {db.testimonials.map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                    {t.person} — {t.company}
                  </p>
                  <p className="text-[13px] text-[#4E5D75] truncate">{t.quote}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      upsertTestimonial({ ...t, permissionReceived: !t.permissionReceived })
                    }
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium inline-flex items-center gap-1 ${
                      t.permissionReceived
                        ? 'bg-[#F1F7E4] text-[#3F6609]'
                        : 'bg-gray-100 text-[#4E5D75]'
                    }`}
                  >
                    <Check className="w-3 h-3" aria-hidden="true" />
                    <span>{t.permissionReceived ? 'Approved' : 'Hidden'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(t)}
                    className="px-3 py-1.5 rounded-[8px] bg-[#EEF3FA] text-[#073A78] text-[12px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTestimonial(t.id)}
                    aria-label={`Delete testimonial from ${t.person}`}
                    className="p-2 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6">
            {!editingTestimonial ? (
              <p className="text-[14px] text-[#4E5D75]">
                Select a testimonial to edit or click &ldquo;Add testimonial&rdquo;.
              </p>
            ) : (
              <form onSubmit={handleSaveTestimonial} className="space-y-3">
                <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
                  Edit Testimonial
                </h2>
                <input
                  type="text"
                  required
                  value={editingTestimonial.person}
                  onChange={(e) =>
                    setEditingTestimonial({ ...editingTestimonial, person: e.target.value })
                  }
                  placeholder="Client name"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={editingTestimonial.role}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, role: e.target.value })
                    }
                    placeholder="Role"
                    className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                  />
                  <input
                    type="text"
                    value={editingTestimonial.company}
                    onChange={(e) =>
                      setEditingTestimonial({ ...editingTestimonial, company: e.target.value })
                    }
                    placeholder="Company"
                    className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                  />
                </div>
                <textarea
                  rows={3}
                  value={editingTestimonial.quote}
                  onChange={(e) =>
                    setEditingTestimonial({ ...editingTestimonial, quote: e.target.value })
                  }
                  placeholder="Quote text"
                  className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2 rounded-[10px]"
                  >
                    Save testimonial
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(null)}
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

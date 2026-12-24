import { Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../../data/store';
import { usePageMeta } from '../../hooks/usePageMeta';
import type { BlogPost, FaqItem, TeamMember } from '../../types/domain';
import { slugify } from '../../utils/validators';

export function ContentManager() {
  usePageMeta('Team, FAQ & Blog Admin', 'Manage team members, FAQs, and blog articles.');
  const {
    db,
    upsertTeamMember,
    deleteTeamMember,
    upsertFaq,
    deleteFaq,
    upsertBlogPost,
    deleteBlogPost,
  } = useStore();

  const [tab, setTab] = useState<'team' | 'faq' | 'blog'>('team');
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-bold text-[26px] text-[#073A78]">
            Team, FAQ &amp; Blog
          </h1>
          <p className="text-[14px] text-[#4E5D75]">
            Add, edit, or remove team profiles, common questions, and articles.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            if (tab === 'team') {
              setEditingMember({
                id: `tm-${Date.now()}`,
                name: '',
                role: '',
                bio: '',
                photo: '/images/team-devam.jpg',
                profileLink: '',
              });
            } else if (tab === 'faq') {
              setEditingFaq({
                id: `faq-${Date.now()}`,
                question: '',
                answer: '',
                category: 'General',
                order: db.faqs.length + 1,
              });
            } else {
              setEditingPost({
                id: `blog-${Date.now()}`,
                title: '',
                slug: '',
                category: 'Process',
                excerpt: '',
                body: [''],
                image: '/images/project-tuition.jpg',
                author: 'KK CodeVera Team',
                publishedDate: new Date().toISOString().slice(0, 10),
                published: true,
              });
            }
          }}
          className="inline-flex items-center gap-2 bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[14px] px-4 py-2.5 rounded-[12px]"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>Add {tab === 'team' ? 'member' : tab === 'faq' ? 'FAQ' : 'article'}</span>
        </button>
      </div>

      <div className="flex gap-2">
        {(['team', 'faq', 'blog'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-[10px] text-[14px] font-medium capitalize ${
              tab === t
                ? 'bg-[#06244C] text-white'
                : 'bg-white border border-[#D9E2EF] text-[#073A78]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === 'team' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] divide-y divide-[#D9E2EF]">
            {db.teamMembers.map((m) => (
              <div key={m.id} className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={m.photo}
                    alt={m.name}
                    className="w-11 h-11 rounded-full object-cover border border-[#D9E2EF]"
                  />
                  <div className="min-w-0">
                    <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                      {m.name}
                    </p>
                    <p className="text-[12px] text-[#4E5D75] truncate">{m.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setEditingMember(m)}
                    className="px-3 py-1.5 rounded-[8px] bg-[#EEF3FA] text-[#073A78] text-[12px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTeamMember(m.id)}
                    aria-label={`Delete ${m.name}`}
                    className="p-2 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6">
            {!editingMember ? (
              <p className="text-[14px] text-[#4E5D75]">Select a team member to edit.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!editingMember.name.trim()) return;
                  upsertTeamMember(editingMember);
                  setEditingMember(null);
                }}
                className="space-y-3"
              >
                <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
                  Edit Team Member
                </h2>
                <input
                  type="text"
                  required
                  value={editingMember.name}
                  onChange={(e) => setEditingMember({ ...editingMember, name: e.target.value })}
                  placeholder="Full name"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <input
                  type="text"
                  value={editingMember.role}
                  onChange={(e) => setEditingMember({ ...editingMember, role: e.target.value })}
                  placeholder="Role"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={2}
                  value={editingMember.bio}
                  onChange={(e) => setEditingMember({ ...editingMember, bio: e.target.value })}
                  placeholder="Short bio"
                  className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <input
                  type="text"
                  value={editingMember.profileLink}
                  onChange={(e) =>
                    setEditingMember({ ...editingMember, profileLink: e.target.value })
                  }
                  placeholder="Profile URL"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2 rounded-[10px]"
                  >
                    Save member
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingMember(null)}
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

      {tab === 'faq' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] divide-y divide-[#D9E2EF]">
            {db.faqs.map((f) => (
              <div key={f.id} className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                    {f.question}
                  </p>
                  <p className="text-[13px] text-[#4E5D75] truncate">{f.answer}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingFaq(f)}
                    className="px-3 py-1.5 rounded-[8px] bg-[#EEF3FA] text-[#073A78] text-[12px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteFaq(f.id)}
                    aria-label={`Delete ${f.question}`}
                    className="p-2 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6">
            {!editingFaq ? (
              <p className="text-[14px] text-[#4E5D75]">Select an FAQ to edit.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!editingFaq.question.trim()) return;
                  upsertFaq(editingFaq);
                  setEditingFaq(null);
                }}
                className="space-y-3"
              >
                <h2 className="font-heading font-bold text-[18px] text-[#073A78]">Edit FAQ</h2>
                <input
                  type="text"
                  required
                  value={editingFaq.question}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  placeholder="Question"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={3}
                  value={editingFaq.answer}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  placeholder="Answer"
                  className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2 rounded-[10px]"
                  >
                    Save FAQ
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingFaq(null)}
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

      {tab === 'blog' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[18px] divide-y divide-[#D9E2EF]">
            {db.blogPosts.map((b) => (
              <div key={b.id} className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-heading font-bold text-[15px] text-[#073A78] truncate">
                    {b.title}
                  </p>
                  <p className="text-[12px] text-[#4E5D75]">
                    {b.category} · {b.publishedDate}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingPost(b)}
                    className="px-3 py-1.5 rounded-[8px] bg-[#EEF3FA] text-[#073A78] text-[12px] font-medium"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteBlogPost(b.id)}
                    aria-label={`Delete ${b.title}`}
                    className="p-2 rounded-[8px] text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[18px] p-6">
            {!editingPost ? (
              <p className="text-[14px] text-[#4E5D75]">Select an article to edit.</p>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!editingPost.title.trim()) return;
                  upsertBlogPost({
                    ...editingPost,
                    slug: editingPost.slug.trim() || slugify(editingPost.title),
                  });
                  setEditingPost(null);
                }}
                className="space-y-3"
              >
                <h2 className="font-heading font-bold text-[18px] text-[#073A78]">
                  Edit Blog Post
                </h2>
                <input
                  type="text"
                  required
                  value={editingPost.title}
                  onChange={(e) => setEditingPost({ ...editingPost, title: e.target.value })}
                  placeholder="Article title"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <input
                  type="text"
                  value={editingPost.category}
                  onChange={(e) => setEditingPost({ ...editingPost, category: e.target.value })}
                  placeholder="Category"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <input
                  type="text"
                  value={editingPost.excerpt}
                  onChange={(e) => setEditingPost({ ...editingPost, excerpt: e.target.value })}
                  placeholder="Short excerpt"
                  className="w-full h-10 px-3 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <textarea
                  rows={4}
                  value={editingPost.body.join('\n\n')}
                  onChange={(e) =>
                    setEditingPost({
                      ...editingPost,
                      body: e.target.value.split('\n\n').filter(Boolean),
                    })
                  }
                  placeholder="Article paragraphs (separate with blank line)"
                  className="w-full p-2.5 rounded-[10px] border border-[#D9E2EF] text-[14px]"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2 rounded-[10px]"
                  >
                    Save article
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingPost(null)}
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

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Briefcase, Layers, Search, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../data/store';

export function SearchModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { db } = useStore();
  const [query, setQuery] = useState('');

  const handleClose = () => {
    setQuery('');
    onClose();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) handleClose();
      } else if (e.key === 'Escape' && open) {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const visibleServices = db.services.filter((s) => s.visible);
    const publishedProjects = db.projects.filter((p) => p.published);
    const publishedBlogs = db.blogPosts.filter((b) => b.published);

    if (!q) {
      return {
        services: visibleServices.slice(0, 3),
        projects: publishedProjects.slice(0, 3),
        blogs: publishedBlogs.slice(0, 2),
      };
    }

    return {
      services: visibleServices.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.summary.toLowerCase().includes(q) ||
          s.technologies.some((t) => t.toLowerCase().includes(q)),
      ),
      projects: publishedProjects.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.industry.toLowerCase().includes(q) ||
          p.summary.toLowerCase().includes(q),
      ),
      blogs: publishedBlogs.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.excerpt.toLowerCase().includes(q),
      ),
    };
  }, [db.blogPosts, db.projects, db.services, query]);

  const totalCount =
    results.services.length + results.projects.length + results.blogs.length;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search KK CodeVera"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#06244C]/45 backdrop-blur-[2px]"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-[640px] bg-white rounded-[20px] border border-[#D9E2EF] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[#D9E2EF]">
              <Search className="w-5 h-5 text-[#4E5D75]" aria-hidden="true" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, projects, or blog articles..."
                className="w-full text-[16px] text-[#06244C] placeholder:text-[#4E5D75]/70 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close search"
                className="p-1.5 rounded-[8px] text-[#4E5D75] hover:bg-[#EEF3FA] hover:text-[#06244C]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-5 space-y-5">
              {totalCount === 0 ? (
                <p className="text-center text-[#4E5D75] py-8 text-[15px]">
                  No matching services, projects, or articles found for &ldquo;{query}&rdquo;.
                </p>
              ) : (
                <>
                  {results.services.length > 0 && (
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4E5D75] mb-2">
                        Services
                      </p>
                      <div className="space-y-1.5">
                        {results.services.map((srv) => (
                          <Link
                            key={srv.id}
                            to={`/services/${srv.slug}`}
                            onClick={handleClose}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[12px] hover:bg-[#EEF3FA] transition-colors"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <Layers className="w-4 h-4 text-[#073A78] shrink-0" aria-hidden="true" />
                              <span className="truncate font-medium text-[#06244C]">
                                {srv.title}
                              </span>
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#4E5D75] shrink-0" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.projects.length > 0 && (
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4E5D75] mb-2">
                        Our Work
                      </p>
                      <div className="space-y-1.5">
                        {results.projects.map((proj) => (
                          <Link
                            key={proj.id}
                            to={`/work/${proj.slug}`}
                            onClick={handleClose}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[12px] hover:bg-[#F1F7E4] transition-colors"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <Briefcase className="w-4 h-4 text-[#3F6609] shrink-0" aria-hidden="true" />
                              <span className="truncate font-medium text-[#06244C]">
                                {proj.title}
                              </span>
                              <span className="text-[12px] text-[#4E5D75] hidden sm:inline">
                                {proj.industry}
                              </span>
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#4E5D75] shrink-0" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  {results.blogs.length > 0 && (
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4E5D75] mb-2">
                        Blog
                      </p>
                      <div className="space-y-1.5">
                        {results.blogs.map((post) => (
                          <Link
                            key={post.id}
                            to={`/blog/${post.slug}`}
                            onClick={handleClose}
                            className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[12px] hover:bg-[#EEF3FA] transition-colors"
                          >
                            <span className="flex items-center gap-3 min-w-0">
                              <BookOpen className="w-4 h-4 text-[#073A78] shrink-0" aria-hidden="true" />
                              <span className="truncate font-medium text-[#06244C]">
                                {post.title}
                              </span>
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#4E5D75] shrink-0" aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

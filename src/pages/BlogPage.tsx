import { ArrowLeft, ArrowRight, Calendar, User } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function BlogPage() {
  usePageMeta('Blog', 'Articles on plain-language software planning, design, and engineering.');
  const { db } = useStore();
  const posts = db.blogPosts.filter((p) => p.published);
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts],
  );
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = posts.filter(
    (p) => selectedCategory === 'All' || p.category === selectedCategory,
  );

  return (
    <PageTransition>
      <PageBanner
        title="Blog"
        subtitle="Practical notes on planning, designing, and launching software."
      />

      <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-14 md:py-20 bg-white">
        <div className="kk-container space-y-8">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#06244C] text-white'
                    : 'bg-[#EEF3FA] text-[#073A78] hover:bg-[#D9E2EF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.slug}`}
                className="kk-card-hover group bg-white border border-[#D9E2EF] rounded-[20px] overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] bg-[#EEF3FA] overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-7 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#F1F7E4] text-[#3F6609] text-[12px] font-medium">
                      {post.category}
                    </span>
                    <h2 className="font-heading font-bold text-[22px] text-[#073A78] group-hover:text-[#3F6609] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-[15px] leading-[1.6] text-[#4E5D75]">{post.excerpt}</p>
                  </div>
                  <div className="flex items-center justify-between text-[13px] text-[#4E5D75] pt-3 border-t border-[#D9E2EF]/70">
                    <span>
                      {post.author} · {post.publishedDate}
                    </span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#073A78]">
                      Read <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { db } = useStore();
  const post = db.blogPosts.find((p) => p.slug === slug && p.published);

  usePageMeta(post ? post.title : 'Article not found', post?.excerpt);

  if (!post) {
    return <NotFoundPage />;
  }

  return (
    <PageTransition>
      <PageBanner eyebrow={post.category} title={post.title} subtitle={post.excerpt} />

      <article className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-14 md:py-20 bg-white">
        <div className="max-w-[820px] mx-auto space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 text-[14px] text-[#4E5D75]">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 font-medium text-[#073A78] hover:text-[#3F6609]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Blog</span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#073A78]" aria-hidden="true" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#073A78]" aria-hidden="true" />
                {post.publishedDate}
              </span>
            </div>
          </div>

          <div className="rounded-[20px] overflow-hidden border border-[#D9E2EF]">
            <img src={post.image} alt={post.title} className="w-full max-h-[420px] object-cover" />
          </div>

          <div className="space-y-5 text-[17px] leading-[1.75] text-[#06244C]">
            {post.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>
    </PageTransition>
  );
}

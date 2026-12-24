import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { db } = useStore();
  const project = db.projects.find((p) => p.slug === slug && p.published);

  usePageMeta(project ? project.title : 'Project not found', project?.summary);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <PageTransition>
      <PageBanner
        eyebrow={`${project.industry} · ${project.clientName}`}
        title={project.title}
        subtitle={project.summary}
      />

      <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-14 md:py-20 bg-white">
        <div className="kk-container space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 text-[14px] font-medium text-[#073A78] hover:text-[#3F6609]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to all projects</span>
            </Link>
            <div className="flex flex-wrap gap-2">
              {project.services.map((s) => (
                <span
                  key={s}
                  className="px-3.5 py-1 rounded-full bg-[#EEF3FA] text-[#073A78] text-[13px] font-medium"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] overflow-hidden border border-[#D9E2EF] bg-[#EEF3FA]">
            <img
              src={project.images[0]}
              alt={project.title}
              className="w-full max-h-[520px] object-cover"
            />
          </div>

          {project.metrics.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="bg-[#F1F7E4] border border-[#D9E2EF] rounded-[20px] p-6"
                >
                  <p className="font-heading font-bold text-[32px] text-[#3F6609]">{m.value}</p>
                  <p className="text-[14px] font-medium text-[#06244C] mt-1">{m.label}</p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-[#D9E2EF] rounded-[20px] p-7 space-y-3">
              <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
              <h2 className="font-heading font-bold text-[20px] text-[#073A78]">Problem</h2>
              <p className="text-[15px] leading-[1.6] text-[#4E5D75]">{project.problem}</p>
            </div>
            <div className="bg-[#EEF3FA] rounded-[20px] p-7 space-y-3">
              <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
              <h2 className="font-heading font-bold text-[20px] text-[#073A78]">Solution</h2>
              <p className="text-[15px] leading-[1.6] text-[#4E5D75]">{project.solution}</p>
            </div>
            <div className="bg-[#06244C] text-white rounded-[20px] p-7 space-y-3">
              <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
              <h2 className="font-heading font-bold text-[20px] text-white">Result</h2>
              <p className="text-[15px] leading-[1.6] text-[#C9D8EF]">{project.result}</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#EEF3FA] to-[#F1F7E4] border border-[#D9E2EF] rounded-[20px] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading font-bold text-[24px] text-[#073A78]">
                Want something similar for your business?
              </h2>
              <p className="text-[15px] text-[#4E5D75] mt-1">
                Tell us your goals and we will prepare a clear plan and quote.
              </p>
            </div>
            <Link
              to={`/contact?service=${encodeURIComponent(project.services[0] ?? '')}`}
              className="inline-flex items-center gap-2 bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[15px] px-6 py-3 rounded-[12px] shrink-0"
            >
              <span>Request a quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

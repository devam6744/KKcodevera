import { ArrowRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition, ScrollRevealSection } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';

export function WorkPage() {
  usePageMeta('Our work', 'Explore software projects built by KK CodeVera by service or industry.');
  const { db } = useStore();
  const [searchParams] = useSearchParams();
  const [selectedIndustry, setSelectedIndustry] = useState(
    searchParams.get('industry') ?? 'All',
  );
  const [selectedService, setSelectedService] = useState('All');

  const published = db.projects.filter((p) => p.published);

  const industries = useMemo(
    () => ['All', ...Array.from(new Set(published.map((p) => p.industry)))],
    [published],
  );
  const services = useMemo(
    () => ['All', ...Array.from(new Set(published.flatMap((p) => p.services)))],
    [published],
  );

  const filtered = published.filter((p) => {
    const matchInd = selectedIndustry === 'All' || p.industry === selectedIndustry;
    const matchSrv = selectedService === 'All' || p.services.includes(selectedService);
    return matchInd && matchSrv;
  });

  return (
    <PageTransition>
      <PageBanner
        title="Our work"
        subtitle="Real systems built around clear problems, practical solutions, and measurable results."
        subtleMark
      />

      <ScrollRevealSection className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-14 md:py-20 bg-white">
        <div className="kk-container space-y-8">
          <div className="flex flex-col gap-4 pb-6 border-b border-[#D9E2EF]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-medium text-[#4E5D75] mr-1">Industry:</span>
              {industries.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setSelectedIndustry(ind)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                    selectedIndustry === ind
                      ? 'bg-[#06244C] text-white'
                      : 'bg-[#EEF3FA] text-[#073A78] hover:bg-[#D9E2EF]'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[13px] font-medium text-[#4E5D75] mr-1">Service:</span>
              {services.map((srv) => (
                <button
                  key={srv}
                  type="button"
                  onClick={() => setSelectedService(srv)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-colors ${
                    selectedService === srv
                      ? 'bg-[#06244C] text-white'
                      : 'bg-[#EEF3FA] text-[#073A78] hover:bg-[#D9E2EF]'
                  }`}
                >
                  {srv}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="border border-[#D9E2EF] rounded-[20px] p-10 text-center space-y-3">
              <p className="font-heading font-bold text-[18px] text-[#073A78]">
                No projects match this filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedIndustry('All');
                  setSelectedService('All');
                }}
                className="bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2.5 rounded-[12px]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <Link
                  key={project.id}
                  to={`/work/${project.slug}`}
                  className="kk-card-hover group bg-white border border-[#D9E2EF] rounded-[20px] p-4 flex flex-col gap-4"
                >
                  <div className="relative overflow-hidden rounded-[14px] bg-[#EEF3FA] aspect-[16/10]">
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="px-1 pb-1 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        <span className="text-[12px] font-medium px-2.5 py-0.5 rounded-full bg-[#F1F7E4] text-[#3F6609]">
                          {project.industry}
                        </span>
                        {project.services.slice(0, 1).map((s) => (
                          <span
                            key={s}
                            className="text-[12px] font-medium px-2.5 py-0.5 rounded-full bg-[#EEF3FA] text-[#073A78]"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                      <h2 className="font-heading font-bold text-[20px] leading-[1.4] text-[#073A78] group-hover:text-[#3F6609] transition-colors">
                        {project.title}
                      </h2>
                      <p className="font-sans text-[15px] leading-[1.5] text-[#4E5D75] mt-1">
                        {project.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#073A78] pt-2">
                      <span>Read case study</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </ScrollRevealSection>
    </PageTransition>
  );
}

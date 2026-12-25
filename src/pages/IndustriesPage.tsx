import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from '../components/common/DynamicIcon';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition, ScrollRevealSection } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';

export function IndustriesPage() {
  usePageMeta('Industries', 'Find your line of work—software solutions tailored by industry.');
  const { db } = useStore();
  const industries = [...db.industries]
    .filter((i) => i.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <PageTransition>
      <PageBanner title="Industries" subtitle="Find your line of work." />

      <ScrollRevealSection
        staggerSelector=".ind-card"
        className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20 bg-white"
      >
        <div className="kk-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <div
              key={industry.id}
              className="ind-card kk-card-hover bg-white border border-[#D9E2EF] rounded-[20px] p-8 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                  <span className="w-9 h-9 rounded-[10px] bg-[#F1F7E4] text-[#3F6609] inline-flex items-center justify-center">
                    <DynamicIcon name={industry.icon} className="w-4 h-4" />
                  </span>
                </div>
                <h2 className="font-heading font-bold text-[20px] leading-[1.4] text-[#073A78]">
                  {industry.title}
                </h2>
                <p className="font-sans text-[16px] leading-[1.5] text-[#4E5D75]">
                  {industry.description}
                </p>
                <ul className="space-y-1.5 pt-2 text-[14px] text-[#4E5D75]">
                  {industry.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#073A78] shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to={`/work?industry=${encodeURIComponent(industry.title)}`}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#073A78] hover:text-[#3F6609] pt-2 border-t border-[#D9E2EF]/60"
              >
                <span>See {industry.title.toLowerCase()} projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </ScrollRevealSection>
    </PageTransition>
  );
}

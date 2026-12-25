import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DynamicIcon } from '../components/common/DynamicIcon';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition, ScrollRevealSection } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';

export function ServicesPage() {
  usePageMeta(
    'Services',
    'Web development, mobile apps, UI/UX design, custom software, cloud DevOps and post-launch support.',
  );
  const { db } = useStore();
  const services = [...db.services]
    .filter((s) => s.visible)
    .sort((a, b) => a.order - b.order);

  return (
    <PageTransition>
      <PageBanner
        title="Services"
        subtitle="End-to-end digital solutions, from initial concept to ongoing maintenance."
        showMark={false}
      />

      <ScrollRevealSection
        staggerSelector=".srv-card"
        className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20 bg-white"
      >
        <div className="kk-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              to={`/services/${service.slug}`}
              className="srv-card kk-card-hover group bg-white border border-[#D9E2EF] rounded-[20px] p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                  <span className="w-9 h-9 rounded-[10px] bg-[#EEF3FA] text-[#073A78] inline-flex items-center justify-center">
                    <DynamicIcon name={service.icon} className="w-4 h-4" />
                  </span>
                </div>

                <h2 className="font-heading font-bold text-[20px] leading-[1.4] text-[#073A78] group-hover:text-[#3F6609] transition-colors">
                  {service.title}
                </h2>

                <ul className="space-y-1.5 text-[15px] leading-[1.5] text-[#4E5D75]">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8DBB26] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#073A78] pt-2 border-t border-[#D9E2EF]/60">
                <span>
                  Explore{' '}
                  {service.title === 'UI/UX design' ? 'UI/UX design' : service.title.toLowerCase()}
                </span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </Link>
          ))}
        </div>
      </ScrollRevealSection>
    </PageTransition>
  );
}

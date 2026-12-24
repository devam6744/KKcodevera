import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition, ScrollRevealSection } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';

const VALUES = [
  {
    title: 'Plain language',
    desc: 'No confusing technical talk.',
  },
  {
    title: 'Honest timelines',
    desc: 'We promise what we can deliver.',
  },
  {
    title: 'Lasting support',
    desc: 'We stay after the launch.',
  },
];

export function AboutPage() {
  usePageMeta('About us', 'A software team that keeps things clear and simple.');
  const { db } = useStore();

  return (
    <PageTransition>
      <PageBanner
        title="About us"
        subtitle="A software team that keeps things clear and simple."
      />

      <ScrollRevealSection
        staggerSelector=".about-reveal"
        className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20 bg-white"
      >
        <div className="kk-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#EEF3FA]/60 border border-[#D9E2EF] rounded-[20px] p-8 md:p-10">
            <div className="lg:col-span-8 space-y-3">
              <h2 className="font-heading font-bold text-[26px] text-[#073A78]">
                Our story &amp; focus
              </h2>
              <p className="font-sans text-[16px] leading-[1.65] text-[#4E5D75]">
                KK CodeVera was built around one simple goal: helping businesses get dependable
                websites, mobile apps, and internal dashboards without hidden complexity. Every
                project starts with clickable screens you can test before development begins.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <img
                src="/images/kk-logo-full.jpg"
                alt="KK CodeVera brand emblem"
                className="w-40 h-40 rounded-[20px] object-cover border border-[#D9E2EF] shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="about-reveal font-heading font-bold text-[28px] sm:text-[32px] leading-[1.2] text-[#073A78]">
              What we care about
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {VALUES.map((val) => (
                <div
                  key={val.title}
                  className="about-reveal kk-card-hover bg-white border border-[#D9E2EF] rounded-[20px] p-8 space-y-3"
                >
                  <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                  <h3 className="font-heading font-bold text-[20px] text-[#073A78]">{val.title}</h3>
                  <p className="font-sans text-[16px] text-[#4E5D75]">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="about-reveal font-heading font-bold text-[28px] sm:text-[32px] leading-[1.2] text-[#073A78]">
                Our team
              </h2>
              <Link
                to="/careers"
                className="text-[15px] font-medium text-[#073A78] hover:text-[#3F6609]"
              >
                See open roles
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {db.teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="about-reveal kk-card-hover bg-white border border-[#D9E2EF] rounded-[20px] overflow-hidden flex flex-col"
                >
                  <div className="aspect-square w-full bg-[#EEF3FA] overflow-hidden">
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2.5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26] mb-3" />
                      <h3 className="font-heading font-bold text-[20px] text-[#073A78]">
                        {member.name}
                      </h3>
                      <p className="font-sans font-medium text-[14px] text-[#3F6609]">
                        {member.role}
                      </p>
                      <p className="font-sans text-[14px] leading-[1.55] text-[#4E5D75] mt-2">
                        {member.bio}
                      </p>
                    </div>
                    {member.profileLink && (
                      <a
                        href={member.profileLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#073A78] hover:text-[#3F6609] pt-2"
                      >
                        <span>Profile</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollRevealSection>
    </PageTransition>
  );
}

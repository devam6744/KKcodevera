import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition, ScrollRevealSection } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';

export function CareersPage() {
  usePageMeta('Careers', 'Open roles and internships at KK CodeVera.');
  const { db } = useStore();
  const openJobs = db.jobs.filter((j) => j.status === 'Open');

  return (
    <PageTransition>
      <PageBanner title="Careers" subtitle="Learn and build with us." />

      <ScrollRevealSection
        staggerSelector=".job-row"
        className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20 bg-white"
      >
        <div className="kk-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-heading font-bold text-[28px] sm:text-[32px] leading-[1.2] text-[#073A78]">
              Open roles
            </h2>
            <p className="font-sans text-[15px] text-[#4E5D75]">
              Upload your PDF or DOCX resume (up to 5 MB) directly on any role below.
            </p>
          </div>

          {openJobs.length === 0 ? (
            <div className="border border-[#D9E2EF] rounded-[20px] p-10 text-center space-y-3">
              <p className="font-heading font-bold text-[20px] text-[#073A78]">
                No open roles right now
              </p>
              <p className="font-sans text-[15px] text-[#4E5D75]">
                Send us a general note via the contact form and we will keep your profile on file.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {openJobs.map((job) => (
                <Link
                  key={job.id}
                  to={`/careers/${job.slug}`}
                  className="job-row kk-card-hover group bg-white border border-[#D9E2EF] rounded-[20px] px-6 sm:px-8 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <h3 className="font-heading font-bold text-[20px] text-[#073A78] group-hover:text-[#3F6609] transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-[14px] text-[#4E5D75]">
                      <span className="font-medium text-[#06244C]">{job.type}</span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#073A78]" aria-hidden="true" />
                        <span>{job.location}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#073A78]" aria-hidden="true" />
                        <span>Apply by {job.lastDate}</span>
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 bg-[#F1F7E4] group-hover:bg-[#8DBB26] text-[#06244C] font-medium text-[14px] px-5 py-2.5 rounded-[12px] transition-colors shrink-0 self-start sm:self-center">
                    <span>View &amp; apply</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}

          {openJobs.length > 0 && (
            <div className="pt-2">
              <Link
                to={`/careers/${openJobs[0].slug}`}
                className="inline-flex items-center justify-center bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[16px] px-7 py-3 rounded-[12px] transition-colors"
              >
                Apply with your resume
              </Link>
            </div>
          )}
        </div>
      </ScrollRevealSection>
    </PageTransition>
  );
}

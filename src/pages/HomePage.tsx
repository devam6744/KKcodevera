import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Quote } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KKMark } from '../components/brand/KKMark';
import { ScrollRevealSection } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';
import { isValidEmail } from '../utils/validators';

export function HomePage() {
  usePageMeta(
    'KK CodeVera — Code smart. Create impact.',
    'Websites, mobile apps and custom business software, planned with you in plain words.',
  );

  const { db, subscribeNewsletter } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [newsletterMsg, setNewsletterMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );

  const featuredProjects = db.projects.filter((p) => p.published).slice(0, 3);
  const approvedTestimonials = db.testimonials.filter((t) => t.permissionReceived).slice(0, 3);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsletterEmail)) {
      setNewsletterMsg({ type: 'err', text: 'Please enter a valid email address.' });
      return;
    }
    if (!consent) {
      setNewsletterMsg({ type: 'err', text: 'Please confirm email consent before subscribing.' });
      return;
    }
    const res = subscribeNewsletter(newsletterEmail);
    setNewsletterMsg({
      type: 'ok',
      text: res.alreadySubscribed
        ? 'You are already subscribed to KK CodeVera updates.'
        : 'Thank you. You are subscribed to product & engineering updates.',
    });
    setNewsletterEmail('');
    setConsent(false);
  };

  return (
    <div className="bg-white">
      {/* Hero section matching Figma 17:53 */}
      <section className="w-full bg-gradient-to-r from-[#EEF3FA] to-[#F1F7E4] px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-24 overflow-hidden">
        <div className="kk-container flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="w-full lg:max-w-[700px] flex flex-col items-start gap-6"
          >
            <h1 className="font-heading font-bold text-[42px] sm:text-[56px] xl:text-[68px] leading-[1.18] tracking-[-0.02em]">
              <span className="block text-[#073A78]">Code smart.</span>
              <span className="block text-[#3F6609]">Create impact.</span>
            </h1>

            <p className="font-sans text-[18px] sm:text-[20px] leading-[1.5] text-[#4E5D75] max-w-[540px]">
              Websites, apps, and business software, built collaboratively without confusing jargon.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-[#8DBB26] hover:bg-[#7AA61D] active:scale-[0.98] text-[#06244C] font-medium text-[16px] leading-[1.5] px-7 py-3 rounded-[12px] transition-all duration-200 shadow-[0_8px_20px_-8px_rgba(141,187,38,0.6)]"
              >
                Get a free quote
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center gap-2 text-[#073A78] hover:text-[#06244C] font-medium text-[15px] px-4 py-3 rounded-[12px] hover:bg-white/60 transition-colors"
              >
                <span>See our work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.56, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <KKMark className="w-[220px] h-[202px] sm:w-[300px] sm:h-[276px] lg:w-[400px] lg:h-[368px]" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* What we build bento + 3 promise cards matching Figma 17:63 */}
      <ScrollRevealSection
        staggerSelector=".bento-reveal"
        className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20 bg-white"
      >
        <div className="kk-container space-y-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="bento-reveal font-heading font-bold text-[28px] sm:text-[32px] leading-[1.2] text-[#073A78]">
              What we build
            </h2>
            <Link
              to="/services"
              className="bento-reveal hidden sm:inline-flex items-center gap-1.5 text-[15px] font-medium text-[#073A78] hover:text-[#3F6609] transition-colors"
            >
              <span>All services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Dark featured card */}
            <Link
              to="/services/web-development"
              className="bento-reveal kk-card-hover group bg-[#06244C] rounded-[20px] p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                <h3 className="font-heading font-bold text-[28px] sm:text-[32px] leading-[1.2] text-white">
                  Web development
                </h3>
                <p className="font-sans text-[16px] leading-[1.5] text-[#C9D8EF]">
                  Business websites, online stores and web apps that work well on any screen.
                </p>
              </div>
              <div className="flex items-end justify-between pt-2">
                <KKMark
                  variant="on-dark"
                  className="w-[136px] h-[125px] sm:w-[160px] sm:h-[147.2px] transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#B7DB62] group-hover:translate-x-1 transition-transform">
                  <span>Explore details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </Link>

            {/* Right stacked cards */}
            <div className="flex flex-col gap-6 justify-between">
              <Link
                to="/services/mobile-apps"
                className="bento-reveal kk-card-hover group flex-1 bg-[#F1F7E4] rounded-[20px] p-8 flex flex-col justify-center gap-3"
              >
                <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading font-bold text-[20px] leading-[1.5] text-[#073A78]">
                    Mobile apps
                  </h3>
                  <ArrowRight
                    className="w-4 h-4 text-[#3F6609] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-sans text-[16px] leading-[1.5] text-[#4E5D75]">
                  Intuitive Android and iOS apps crafted for a seamless user experience.
                </p>
              </Link>

              <Link
                to="/services/custom-software"
                className="bento-reveal kk-card-hover group flex-1 bg-[#EEF3FA] rounded-[20px] p-8 flex flex-col justify-center gap-3"
              >
                <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-heading font-bold text-[20px] leading-[1.5] text-[#073A78]">
                    Custom software
                  </h3>
                  <ArrowRight
                    className="w-4 h-4 text-[#073A78] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                    aria-hidden="true"
                  />
                </div>
                <p className="font-sans text-[16px] leading-[1.5] text-[#4E5D75]">
                  Billing, dashboards and tools made for your work.
                </p>
              </Link>
            </div>
          </div>

          {/* 3 promise cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'See it first',
                desc: 'Click through the screens before we build.',
              },
              {
                title: 'Weekly updates',
                desc: 'You always know where your project stands.',
              },
              {
                title: 'Support after launch',
                desc: 'Ongoing maintenance, fixes, and improvements after launch.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bento-reveal bg-[#EEF3FA]/45 rounded-[20px] p-8 flex flex-col gap-3"
              >
                <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
                <h3 className="font-heading font-bold text-[20px] leading-[1.5] text-[#073A78]">
                  {item.title}
                </h3>
                <p className="font-sans text-[16px] leading-[1.5] text-[#4E5D75]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </ScrollRevealSection>

      {/* Featured work with real images (PDF Home requirement) */}
      <ScrollRevealSection
        staggerSelector=".work-reveal"
        className="w-full bg-[#EEF3FA]/55 px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20"
      >
        <div className="kk-container space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="work-reveal font-heading font-bold text-[28px] sm:text-[32px] leading-[1.2] text-[#073A78]">
                Featured work
              </h2>
              <p className="work-reveal font-sans text-[16px] text-[#4E5D75] mt-2">
                Practical web and mobile software shipped for real operations.
              </p>
            </div>
            <Link
              to="/work"
              className="work-reveal inline-flex items-center gap-1.5 text-[15px] font-medium text-[#073A78] hover:text-[#3F6609] transition-colors"
            >
              <span>View all projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <Link
                key={project.id}
                to={`/work/${project.slug}`}
                className="work-reveal kk-card-hover group bg-white border border-[#D9E2EF] rounded-[20px] p-4 flex flex-col gap-4"
              >
                <div className="relative overflow-hidden rounded-[14px] bg-[#EEF3FA] aspect-[16/10]">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-3 left-3 bg-white/95 text-[#073A78] text-[12px] font-medium px-3 py-1 rounded-full border border-[#D9E2EF]">
                    {project.industry}
                  </span>
                </div>
                <div className="px-1 pb-1 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <h3 className="font-heading font-bold text-[20px] leading-[1.4] text-[#073A78] group-hover:text-[#3F6609] transition-colors">
                      {project.title}
                    </h3>
                    <p className="font-sans text-[15px] leading-[1.5] text-[#4E5D75] mt-1.5">
                      {project.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#073A78] pt-2">
                    <span>View case study</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </ScrollRevealSection>

      {/* Testimonials + Quote & Newsletter CTA */}
      <ScrollRevealSection
        staggerSelector=".trust-reveal"
        className="w-full bg-white px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20"
      >
        <div className="kk-container space-y-14">
          <div className="space-y-8">
            <h2 className="trust-reveal font-heading font-bold text-[28px] sm:text-[32px] leading-[1.2] text-[#073A78]">
              Trusted by growing teams
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {approvedTestimonials.map((item) => (
                <div
                  key={item.id}
                  className="trust-reveal kk-card-hover bg-white border border-[#D9E2EF] rounded-[20px] p-7 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    <Quote className="w-6 h-6 text-[#8DBB26]" aria-hidden="true" />
                    <p className="font-sans text-[15px] leading-[1.6] text-[#06244C]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#D9E2EF]/70">
                    <p className="font-heading font-bold text-[15px] text-[#073A78]">
                      {item.person}
                    </p>
                    <p className="font-sans text-[13px] text-[#4E5D75]">
                      {item.role}, {item.company}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="trust-reveal bg-gradient-to-r from-[#EEF3FA] to-[#F1F7E4] border border-[#D9E2EF] rounded-[20px] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src="/images/kk-logo-full.jpg"
                  alt="KK CodeVera"
                  className="w-12 h-12 rounded-[12px] object-cover border border-[#D9E2EF]"
                />
                <h2 className="font-heading font-bold text-[24px] sm:text-[28px] text-[#073A78]">
                  Have an idea? Let us plan it clearly.
                </h2>
              </div>
              <p className="font-sans text-[16px] text-[#4E5D75] max-w-[560px]">
                Request a free plain-language quote, or subscribe for occasional product notes and
                launch checklists.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[16px] px-7 py-3 rounded-[12px] transition-colors"
              >
                Get a free quote
              </Link>
            </div>
          </div>

          <form
            onSubmit={handleNewsletter}
            className="trust-reveal bg-white border border-[#D9E2EF] rounded-[20px] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            noValidate
          >
            <div className="space-y-1.5">
              <label
                htmlFor="home-newsletter"
                className="block font-heading font-bold text-[18px] text-[#073A78]"
              >
                Newsletter updates
              </label>
              <label className="flex items-start gap-2 text-[13px] text-[#4E5D75] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 rounded border-[#D9E2EF] accent-[#3F6609]"
                />
                <span>I agree to receive occasional updates from KK CodeVera.</span>
              </label>
              {newsletterMsg && (
                <p
                  className={`flex items-center gap-1.5 text-[13px] font-medium ${
                    newsletterMsg.type === 'ok' ? 'text-[#3F6609]' : 'text-red-600'
                  }`}
                >
                  {newsletterMsg.type === 'ok' && (
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{newsletterMsg.text}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 w-full lg:w-auto lg:min-w-[380px]">
              <input
                id="home-newsletter"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="name@company.com"
                className="flex-1 px-4 py-2.5 rounded-[12px] border border-[#D9E2EF] text-[15px] text-[#06244C] placeholder:text-[#4E5D75]/70"
              />
              <button
                type="submit"
                className="bg-[#06244C] hover:bg-[#073A78] text-white font-medium text-[14px] px-5 py-2.5 rounded-[12px] transition-colors shrink-0"
              >
                Get updates
              </button>
            </div>
          </form>
        </div>
      </ScrollRevealSection>
    </div>
  );
}

import { Mail, MapPin, Phone, RefreshCw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  checkSubmissionRateLimit,
  isValidEmail,
  isValidPhone,
  markSubmissionTimestamp,
} from '../utils/validators';

function createChallenge() {
  const a = Math.floor(Math.random() * 7) + 2;
  const b = Math.floor(Math.random() * 7) + 2;
  return { a, b, sum: a + b };
}

export function ContactPage() {
  usePageMeta('Contact us', 'Tell us what you want to build. We reply by email.');
  const { db, submitLead } = useStore();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') ?? '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(preselectedService);
  const [budgetRange, setBudgetRange] = useState('₹50,000 – ₹1,50,000');
  const [message, setMessage] = useState('');
  const [challenge, setChallenge] = useState(createChallenge);
  const [captchaInput, setCaptchaInput] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formBannerError, setFormBannerError] = useState('');

  const visibleServices = useMemo(
    () => [...db.services].filter((s) => s.visible).sort((a, b) => a.order - b.order),
    [db.services],
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormBannerError('');

    if (honeypot.trim()) {
      return;
    }

    const rate = checkSubmissionRateLimit('contact_quote');
    if (!rate.allowed) {
      setFormBannerError(
        `Please wait ${rate.waitSeconds} seconds before sending another enquiry.`,
      );
      return;
    }

    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!isValidEmail(email)) nextErrors.email = 'Please enter a valid email address.';
    if (!isValidPhone(phone)) nextErrors.phone = 'Please enter a valid phone number.';
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please describe your project in at least 10 characters.';
    }
    if (Number(captchaInput.trim()) !== challenge.sum) {
      nextErrors.captcha = 'Security answer is incorrect. Please try again.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    submitLead({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      service: service || 'General enquiry',
      budgetRange,
      message: message.trim(),
      sourcePage: '/contact',
    });
    markSubmissionTimestamp('contact_quote');
    navigate('/contact/sent', { state: { email: email.trim() } });
  };

  return (
    <PageTransition>
      <PageBanner
        title="Contact us"
        subtitle="Tell us what you want to build. We reply by email."
      />

      <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-16 md:py-20 bg-white">
        <div className="kk-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-7 bg-white border border-[#D9E2EF] rounded-[20px] p-6 sm:p-8 space-y-5"
          >
            {formBannerError && (
              <div
                role="alert"
                className="p-4 rounded-[12px] bg-red-50 border border-red-200 text-red-700 text-[14px] font-medium"
              >
                {formBannerError}
              </div>
            )}

            {/* Honeypot anti-bot field */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company-website">Website</label>
              <input
                id="company-website"
                type="text"
                tabIndex={-1}
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[14px] font-medium text-[#06244C] mb-2"
                >
                  Your name (required)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-[50px] px-4 rounded-[12px] border border-[#D9E2EF] text-[15px] text-[#06244C] placeholder:text-[#4E5D75]/70"
                />
                {errors.name && <p className="text-[13px] text-red-600 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[14px] font-medium text-[#06244C] mb-2"
                >
                  Email (required)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full h-[50px] px-4 rounded-[12px] border border-[#D9E2EF] text-[15px] text-[#06244C] placeholder:text-[#4E5D75]/70"
                />
                {errors.email && <p className="text-[13px] text-red-600 mt-1">{errors.email}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-[14px] font-medium text-[#06244C] mb-2"
                >
                  Phone / WhatsApp
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full h-[50px] px-4 rounded-[12px] border border-[#D9E2EF] text-[15px] text-[#06244C] placeholder:text-[#4E5D75]/70"
                />
                {errors.phone && <p className="text-[13px] text-red-600 mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label
                  htmlFor="contact-company"
                  className="block text-[14px] font-medium text-[#06244C] mb-2"
                >
                  Company / Business name
                </label>
                <input
                  id="contact-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Your organization"
                  className="w-full h-[50px] px-4 rounded-[12px] border border-[#D9E2EF] text-[15px] text-[#06244C] placeholder:text-[#4E5D75]/70"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-service"
                  className="block text-[14px] font-medium text-[#06244C] mb-2"
                >
                  Service
                </label>
                <select
                  id="contact-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full h-[50px] px-4 rounded-[12px] border border-[#D9E2EF] text-[15px] text-[#06244C] bg-white"
                >
                  <option value="">Choose a service</option>
                  {visibleServices.map((srv) => (
                    <option key={srv.id} value={srv.title}>
                      {srv.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-budget"
                  className="block text-[14px] font-medium text-[#06244C] mb-2"
                >
                  Estimated budget
                </label>
                <select
                  id="contact-budget"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full h-[50px] px-4 rounded-[12px] border border-[#D9E2EF] text-[15px] text-[#06244C] bg-white"
                >
                  <option value="Under ₹50,000">Under ₹50,000</option>
                  <option value="₹50,000 – ₹1,50,000">₹50,000 – ₹1,50,000</option>
                  <option value="₹1,50,000 – ₹3,00,000">₹1,50,000 – ₹3,00,000</option>
                  <option value="₹3,00,000+">₹3,00,000+</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-details"
                className="block text-[14px] font-medium text-[#06244C] mb-2"
              >
                Project details (required)
              </label>
              <textarea
                id="contact-details"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What problem should it solve?"
                className="w-full p-4 rounded-[12px] border border-[#D9E2EF] text-[15px] text-[#06244C] placeholder:text-[#4E5D75]/70"
              />
              {errors.message && <p className="text-[13px] text-red-600 mt-1">{errors.message}</p>}
            </div>

            {/* Spam protection math check */}
            <div className="bg-[#EEF3FA]/70 border border-[#D9E2EF] rounded-[14px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <label
                  htmlFor="contact-captcha"
                  className="block text-[14px] font-medium text-[#073A78]"
                >
                  Quick human check: What is {challenge.a} + {challenge.b}?
                </label>
                {errors.captcha && <p className="text-[13px] text-red-600">{errors.captcha}</p>}
              </div>
              <div className="flex items-center gap-2">
                <input
                  id="contact-captcha"
                  type="text"
                  inputMode="numeric"
                  value={captchaInput}
                  onChange={(e) => setCaptchaInput(e.target.value)}
                  placeholder="Answer"
                  className="w-24 h-10 px-3 rounded-[10px] border border-[#D9E2EF] bg-white text-[15px] text-center text-[#06244C]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setChallenge(createChallenge());
                    setCaptchaInput('');
                  }}
                  aria-label="Refresh security question"
                  className="p-2 rounded-[10px] border border-[#D9E2EF] bg-white text-[#4E5D75] hover:text-[#06244C]"
                >
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="bg-[#8DBB26] hover:bg-[#7AA61D] active:scale-[0.98] text-[#06244C] font-medium text-[16px] px-7 py-3 rounded-[12px] transition-all duration-200"
            >
              Send request
            </button>
          </form>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#EEF3FA] rounded-[20px] p-8 space-y-3">
              <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26]" />
              <h2 className="font-heading font-bold text-[20px] text-[#073A78]">
                What happens next
              </h2>
              <p className="font-sans text-[15px] leading-[1.7] text-[#4E5D75]">
                1. We read your request.
                <br />
                2. We reply by email with questions or an initial estimate.
                <br />
                3. We fix a time to talk and walk through screens.
              </p>
            </div>

            <div className="bg-white border border-[#D9E2EF] rounded-[20px] p-8 space-y-4">
              <h2 className="font-heading font-bold text-[20px] text-[#073A78]">
                Direct contact
              </h2>
              <div className="space-y-3 text-[15px] text-[#4E5D75]">
                <a
                  href={`mailto:${db.settings.email}`}
                  className="flex items-center gap-3 hover:text-[#073A78] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#073A78] shrink-0" aria-hidden="true" />
                  <span>{db.settings.email}</span>
                </a>
                <a
                  href={`tel:${db.settings.phone}`}
                  className="flex items-center gap-3 hover:text-[#073A78] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#073A78] shrink-0" aria-hidden="true" />
                  <span>{db.settings.phone}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#073A78] shrink-0 mt-1" aria-hidden="true" />
                  <span>{db.settings.address}</span>
                </div>
              </div>

              <div className="rounded-[14px] bg-[#F1F7E4] border border-[#D9E2EF] p-4 space-y-1">
                <p className="font-heading font-bold text-[14px] text-[#3F6609]">
                  Office location &amp; hours
                </p>
                <p className="text-[13px] text-[#4E5D75]">{db.settings.mapEmbedLabel}</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}

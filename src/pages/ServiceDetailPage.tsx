import { ArrowLeft, CheckCircle2, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { DynamicIcon } from '../components/common/DynamicIcon';
import { PageBanner } from '../components/common/PageBanner';
import { PageTransition } from '../components/motion/MotionPrimitives';
import { useStore } from '../data/store';
import { usePageMeta } from '../hooks/usePageMeta';
import {
  checkSubmissionRateLimit,
  isValidEmail,
  markSubmissionTimestamp,
} from '../utils/validators';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { db, submitLead } = useStore();
  const navigate = useNavigate();

  const service = db.services.find((s) => s.slug === slug && s.visible);

  usePageMeta(service ? service.title : 'Service not found', service?.summary);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [budgetRange, setBudgetRange] = useState('₹50,000 – ₹1,50,000');
  const [message, setMessage] = useState('');
  const [challenge] = useState(() => {
    const a = 3;
    const b = 5;
    return { a, b, sum: a + b };
  });
  const [captchaVal, setCaptchaVal] = useState('');
  const [error, setError] = useState('');

  if (!service) {
    return <NotFoundPage />;
  }

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const rate = checkSubmissionRateLimit('service_quote');
    if (!rate.allowed) {
      setError(`Please wait ${rate.waitSeconds} seconds before submitting another quote.`);
      return;
    }
    if (!name.trim() || !isValidEmail(email) || !message.trim()) {
      setError('Please enter your name, a valid email, and brief project details.');
      return;
    }
    if (Number(captchaVal.trim()) !== challenge.sum) {
      setError('Please solve the quick human check correctly.');
      return;
    }

    submitLead({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: '',
      service: service.title,
      budgetRange,
      message: message.trim(),
      sourcePage: `/services/${service.slug}`,
    });
    markSubmissionTimestamp('service_quote');
    navigate('/contact/sent', { state: { email: email.trim() } });
  };

  return (
    <PageTransition>
      <PageBanner eyebrow="Service detail" title={service.title} subtitle={service.summary} />

      <section className="w-full px-5 sm:px-8 lg:px-12 xl:px-[120px] py-14 md:py-20 bg-white">
        <div className="kk-container space-y-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-[14px] font-medium text-[#073A78] hover:text-[#3F6609]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-10">
              <div className="bg-[#EEF3FA]/55 border border-[#D9E2EF] rounded-[20px] p-8 space-y-4">
                <div className="inline-flex items-center gap-3">
                  <span className="w-10 h-10 rounded-[12px] bg-[#06244C] text-[#B7DB62] inline-flex items-center justify-center">
                    <DynamicIcon name={service.icon} className="w-5 h-5" />
                  </span>
                  <h2 className="font-heading font-bold text-[22px] text-[#073A78]">Overview</h2>
                </div>
                <p className="font-sans text-[16px] leading-[1.65] text-[#4E5D75]">
                  {service.details}
                </p>
              </div>

              <div className="space-y-4">
                <h2 className="font-heading font-bold text-[24px] text-[#073A78]">
                  Key benefits
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((benefit) => (
                    <div
                      key={benefit}
                      className="border border-[#D9E2EF] rounded-[16px] p-5 flex items-start gap-3"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#3F6609] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-[15px] leading-[1.5] text-[#06244C]">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="font-heading font-bold text-[24px] text-[#073A78]">
                  Technologies we use
                </h2>
                <div className="flex flex-wrap gap-2.5">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-4 py-2 rounded-full bg-[#F1F7E4] text-[#3F6609] font-medium text-[14px] border border-[#D9E2EF]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {service.faqs.length > 0 && (
                <div className="space-y-4">
                  <h2 className="font-heading font-bold text-[24px] text-[#073A78]">
                    Service questions
                  </h2>
                  <div className="space-y-3">
                    {service.faqs.map((faq) => (
                      <div
                        key={faq.question}
                        className="border border-[#D9E2EF] rounded-[16px] p-6 space-y-2"
                      >
                        <h3 className="font-heading font-bold text-[17px] text-[#073A78]">
                          {faq.question}
                        </h3>
                        <p className="text-[15px] leading-[1.6] text-[#4E5D75]">{faq.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="lg:col-span-5 bg-white border border-[#D9E2EF] rounded-[20px] p-6 sm:p-8 shadow-sm lg:sticky lg:top-24">
              <div className="w-10 h-1.5 rounded-[3px] bg-[#8DBB26] mb-3" />
              <h2 className="font-heading font-bold text-[22px] text-[#073A78]">
                Request a quote for {service.title}
              </h2>
              <p className="text-[14px] text-[#4E5D75] mt-1 mb-5">
                Get a written estimate and timeline by email.
              </p>

              <form onSubmit={handleQuoteSubmit} noValidate className="space-y-4">
                {error && (
                  <p
                    role="alert"
                    className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-red-700 text-[13px] font-medium"
                  >
                    {error}
                  </p>
                )}

                <div>
                  <label htmlFor="srv-name" className="block text-[13px] font-medium mb-1">
                    Your name (required)
                  </label>
                  <input
                    id="srv-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full h-11 px-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                  />
                </div>

                <div>
                  <label htmlFor="srv-email" className="block text-[13px] font-medium mb-1">
                    Email (required)
                  </label>
                  <input
                    id="srv-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="srv-phone" className="block text-[13px] font-medium mb-1">
                      Phone
                    </label>
                    <input
                      id="srv-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91..."
                      className="w-full h-11 px-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                    />
                  </div>
                  <div>
                    <label htmlFor="srv-budget" className="block text-[13px] font-medium mb-1">
                      Budget
                    </label>
                    <select
                      id="srv-budget"
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full h-11 px-3 rounded-[12px] border border-[#D9E2EF] text-[14px] bg-white"
                    >
                      <option value="Under ₹50,000">Under ₹50,000</option>
                      <option value="₹50,000 – ₹1,50,000">₹50,000 – ₹1,50,000</option>
                      <option value="₹1,50,000 – ₹3,00,000">₹1,50,000 – ₹3,00,000</option>
                      <option value="₹3,00,000+">₹3,00,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="srv-msg" className="block text-[13px] font-medium mb-1">
                    Project details (required)
                  </label>
                  <textarea
                    id="srv-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What should this system help you do?"
                    className="w-full p-3.5 rounded-[12px] border border-[#D9E2EF] text-[15px]"
                  />
                </div>

                <div className="flex items-center justify-between gap-3 bg-[#EEF3FA]/70 rounded-[12px] p-3">
                  <label htmlFor="srv-captcha" className="text-[13px] font-medium text-[#073A78]">
                    Human check: {challenge.a} + {challenge.b} =
                  </label>
                  <div className="flex items-center gap-1.5">
                    <input
                      id="srv-captcha"
                      type="text"
                      inputMode="numeric"
                      value={captchaVal}
                      onChange={(e) => setCaptchaVal(e.target.value)}
                      className="w-16 h-9 text-center rounded-[8px] border border-[#D9E2EF] bg-white text-[14px]"
                    />
                    <RefreshCw className="w-3.5 h-3.5 text-[#4E5D75]" aria-hidden="true" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#8DBB26] hover:bg-[#7AA61D] text-[#06244C] font-medium text-[15px] py-3 rounded-[12px] transition-colors"
                >
                  Request free quote
                </button>
              </form>
            </aside>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

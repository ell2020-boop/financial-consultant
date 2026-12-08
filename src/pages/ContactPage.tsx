import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/teoarisData';
import { EditorialReveal } from '../components/MotionPrimitives';

export function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    practiceArea: 'Strategy Development & Execution',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (formData.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[\d+\-\s()]{7,20}$/.test(formData.phone.trim())) {
      next.phone = 'Please enter a valid phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      next.message =
        'Please share a brief overview of your business need (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${BUSINESS_INFO.coordinates.lat},${BUSINESS_INFO.coordinates.lng}&z=15&output=embed`;

  return (
    <div className="bg-[#F6F2EA] text-[#14120F]">
      {/* Top Form & Office Info Split */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-16 lg:pt-22 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Title + Direct Contact Details */}
          <div className="lg:col-span-5">
            <EditorialReveal variant="fadeInDown">
              <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                <span>Private Advisory Desk</span>
                <span aria-hidden="true">·</span>
                <span>Ogba, Ikeja</span>
              </div>
              <h1 className="mt-4 font-display text-5xl sm:text-6xl font-light leading-[1.0] tracking-[-0.02em] text-[#14120F] text-balance">
                Start a <span className="italic">Mandate.</span>
              </h1>
              <p className="mt-5 text-base font-light leading-[1.7] text-[#5E584F] max-w-md">
                Complete the consultation brief so our partners can prepare for a focused discussion on your strategy, transformation, or organizational goals.
              </p>
            </EditorialReveal>

            <EditorialReveal variant="fadeInLeft" delay={0.1} className="mt-10 space-y-5">
              <div className="bg-white border border-[#DDD5C5] p-6">
                <div className="flex items-center gap-2.5 text-[#A67C2E]">
                  <Phone className="w-4 h-4 shrink-0" />
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] font-medium">
                    Call Us
                  </h2>
                </div>
                <p className="mt-3 text-sm font-mono text-[#14120F] tabular-nums">
                  <a href="tel:+2349056252929" className="hover:text-[#A67C2E] block">
                    {BUSINESS_INFO.phones[0]}
                  </a>
                  <a href="tel:+2347061797947" className="hover:text-[#A67C2E] block mt-1">
                    {BUSINESS_INFO.phones[1]}
                  </a>
                </p>
              </div>

              <div className="bg-white border border-[#DDD5C5] p-6">
                <div className="flex items-center gap-2.5 text-[#A67C2E]">
                  <Mail className="w-4 h-4 shrink-0" />
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] font-medium">
                    Send Us an Email
                  </h2>
                </div>
                <p className="mt-3 text-sm font-medium text-[#14120F]">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="hover:text-[#A67C2E] underline underline-offset-4"
                  >
                    {BUSINESS_INFO.email}
                  </a>
                </p>
              </div>

              <div className="bg-white border border-[#DDD5C5] p-6">
                <div className="flex items-center gap-2.5 text-[#A67C2E]">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] font-medium">
                    Visit Our Office
                  </h2>
                </div>
                <p className="mt-3 text-sm font-light text-[#5E584F] leading-relaxed">
                  {BUSINESS_INFO.addressLine1},
                  <br />
                  {BUSINESS_INFO.addressLine2}
                </p>
              </div>

              <div className="bg-white border border-[#DDD5C5] p-6">
                <div className="flex items-center gap-2.5 text-[#A67C2E]">
                  <Clock className="w-4 h-4 shrink-0" />
                  <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] font-medium">
                    Working Hours
                  </h2>
                </div>
                <ul className="mt-3 space-y-1 text-xs font-mono text-[#5E584F] tabular-nums">
                  {BUSINESS_INFO.workingHours.map((wh) => (
                    <li key={wh.days}>
                      <span className="text-[#14120F] font-medium">{wh.days}:</span> {wh.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </EditorialReveal>
          </div>

          {/* Right: Structured Editorial Form Panel (tagged so BuiltByBadge auto-hides) */}
          <div className="lg:col-span-7">
            <EditorialReveal variant="fadeInRight">
              <div
                data-contact-form="true"
                className="bg-white border border-[#DDD5C5] p-7 sm:p-10 lg:p-12"
              >
                <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                  Briefing Form
                </span>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl font-light text-[#14120F]">
                  Consultation Request
                </h2>

                {submitted ? (
                  <div className="mt-8 border border-[#C9BFA9] bg-[#F6F2EA] p-8">
                    <div className="flex items-center gap-3 text-[#A67C2E]">
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                      <h3 className="font-display text-3xl font-light text-[#14120F]">
                        Inquiry Received
                      </h3>
                    </div>
                    <p className="mt-3 text-sm font-light text-[#5E584F] leading-relaxed">
                      Thank you, {formData.fullName}. Your consultation request regarding{' '}
                      <span className="text-[#14120F] font-medium">
                        {formData.practiceArea}
                      </span>{' '}
                      has been logged. Our advisory desk will respond via{' '}
                      {BUSINESS_INFO.email} or {BUSINESS_INFO.phones[0]} within one business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: '',
                          phone: '',
                          email: '',
                          practiceArea: 'Strategy Development & Execution',
                          message: '',
                        });
                      }}
                      className="mt-6 teoaris-btn-primary cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      <div>
                        <label
                          htmlFor="contact-fullname"
                          className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8175]"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-fullname"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          placeholder="e.g. Adebayo Ogunlesi"
                          className="teoaris-underline-input mt-1"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8175]"
                        >
                          Phone Number
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) =>
                            setFormData({ ...formData, phone: e.target.value })
                          }
                          placeholder="+234 ..."
                          className="teoaris-underline-input mt-1"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8175]"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@company.com"
                          className="teoaris-underline-input mt-1"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-practice"
                          className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8175]"
                        >
                          Practice Area
                        </label>
                        <select
                          id="contact-practice"
                          value={formData.practiceArea}
                          onChange={(e) =>
                            setFormData({ ...formData, practiceArea: e.target.value })
                          }
                          className="teoaris-underline-input mt-1 bg-transparent"
                        >
                          <option value="Strategy Development & Execution">
                            Strategy Development &amp; Execution
                          </option>
                          <option value="Business Transformation">
                            Business Transformation &amp; Process Improvement
                          </option>
                          <option value="Organisation & People">
                            Organisation, Leadership &amp; People
                          </option>
                          <option value="Market Entry & Feasibility">
                            Market Entry &amp; Feasibility Studies
                          </option>
                          <option value="Executive Search & Retreats">
                            Executive Search &amp; Strategic Retreats
                          </option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[11px] font-mono uppercase tracking-[0.18em] text-[#8A8175]"
                      >
                        Mandate Summary
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Briefly outline your organization, timeline, and key advisory objectives..."
                        className="teoaris-underline-input mt-1 resize-y"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <button type="submit" className="teoaris-btn-primary w-full sm:w-auto cursor-pointer">
                        Submit Consultation Request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Get Directions Interactive Map Section on White Band */}
      <section className="bg-white border-t border-[#DDD5C5] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <EditorialReveal variant="fadeInLeft">
              <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A67C2E] font-medium">
                Lagos Location
              </span>
              <h2 className="mt-3 font-display text-4xl font-light tracking-[-0.02em] text-[#14120F]">
                Get <span className="italic">Directions</span>
              </h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#5E584F]">
                Need to stop by our Ogba, Ikeja office? Use the map to navigate to {BUSINESS_INFO.shortAddress}.
              </p>
              <a
                href={BUSINESS_INFO.mapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 teoaris-btn-primary inline-flex items-center gap-2"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </EditorialReveal>
          </div>

          <div className="lg:col-span-8">
            <EditorialReveal variant="fadeInRight">
              <div className="w-full h-[380px] sm:h-[440px] border border-[#DDD5C5] bg-[#EFE9DC] overflow-hidden">
                <iframe
                  title="Teoaris Consulting Lagos Office Map"
                  src={mapEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

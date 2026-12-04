import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KineticLine, MagneticWrap } from '../components/MotionPrimitives';
import { EASE_DRAMATIC, SPRING_SNAPPY } from '../motion/motionTokens';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  organisation: '',
  enquiryType: '',
  subject: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [shakeKey, setShakeKey] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {
      fullName: !form.fullName.trim(),
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()),
      enquiryType: !form.enquiryType,
      subject: !form.subject.trim(),
      message: !form.message.trim(),
    };

    setErrors(nextErrors);
    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) {
      setShakeKey((k) => k + 1);
      setStatus({
        type: 'error',
        text: 'Please check the highlighted fields and try again.',
      });
      return;
    }

    setStatus({
      type: 'success',
      text: 'Thank you for your message. Your enquiry has been prepared — official contact routing will be connected upon deployment.',
    });
    setForm(INITIAL_FORM);
  };

  const inputClass = (hasError) =>
    `w-full rounded text-zinc-950 focus:border-zinc-950 focus:ring-zinc-950 transition-colors ${
      hasError ? 'border-red-600 focus:border-red-600 focus:ring-red-600' : 'border-zinc-200'
    }`;

  return (
    <>
      <section className="bg-zinc-950 text-white py-20 sm:py-24 px-5 sm:px-6 lg:px-8 bg-mono-grid">
        <div className="max-w-7xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_DRAMATIC }}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400"
          >
            Contact Us
          </motion.span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-3xl">
            <KineticLine delay={0.08}>Let's start a conversation.</KineticLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_DRAMATIC }}
            className="mt-5 text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed"
          >
            Whether you're interested in our products, exploring a partnership or simply want to get in touch, we'd be happy to hear from you.
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            key={shakeKey}
            animate={shakeKey > 0 ? { x: [0, -10, 10, -8, 8, -4, 0] } : {}}
            transition={{ duration: 0.36, ease: 'easeInOut' }}
            className="lg:col-span-7 bg-white border border-zinc-200 p-6 sm:p-10"
          >
            <h2 className="font-display text-2xl font-bold text-zinc-950">Send us a message</h2>
            <p className="mt-1.5 text-sm text-zinc-600">
              Fields marked with <span className="text-red-600">*</span> are required.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              <AnimatePresence mode="wait">
                {status && (
                  <motion.div
                    key={status.type + status.text}
                    initial={{ opacity: 0, scale: 0.96, y: -8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={SPRING_SNAPPY}
                    role="status"
                    aria-live="polite"
                    className={
                      status.type === 'error'
                        ? 'p-4 rounded bg-red-50 border border-red-200 text-red-800 text-sm'
                        : 'p-4 rounded bg-zinc-100 border border-zinc-950 text-zinc-950 text-sm font-medium'
                    }
                  >
                    {status.text}
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label htmlFor="full-name" className="block text-sm font-semibold text-zinc-950 mb-1.5">
                  Full name <span className="text-red-600">*</span>
                </label>
                <input
                  id="full-name"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  autoComplete="name"
                  className={inputClass(errors.fullName)}
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-600">Please enter your full name.</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-zinc-950 mb-1.5">
                    Email address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.email)}
                    autoComplete="email"
                    className={inputClass(errors.email)}
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-600">Please enter a valid email address.</p>}
                </div>
                <div>
                  <label htmlFor="organisation" className="block text-sm font-semibold text-zinc-950 mb-1.5">
                    Organisation <span className="text-zinc-500 font-normal">(optional)</span>
                  </label>
                  <input
                    id="organisation"
                    name="organisation"
                    type="text"
                    value={form.organisation}
                    onChange={handleChange}
                    autoComplete="organization"
                    className={inputClass(false)}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-type" className="block text-sm font-semibold text-zinc-950 mb-1.5">
                  Enquiry type <span className="text-red-600">*</span>
                </label>
                <select
                  id="enquiry-type"
                  name="enquiryType"
                  value={form.enquiryType}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.enquiryType)}
                  className={inputClass(errors.enquiryType)}
                >
                  <option value="">Select an enquiry category</option>
                  <option value="general">General enquiry</option>
                  <option value="partnership">Business partnership</option>
                  <option value="product">Product enquiry</option>
                  <option value="media">Media enquiry</option>
                  <option value="other">Other</option>
                </select>
                {errors.enquiryType && <p className="mt-1 text-xs text-red-600">Please select an enquiry type.</p>}
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-zinc-950 mb-1.5">
                  Subject <span className="text-red-600">*</span>
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.subject)}
                  className={inputClass(errors.subject)}
                />
                {errors.subject && <p className="mt-1 text-xs text-red-600">Please enter a subject.</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-zinc-950 mb-1.5">
                  Message <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  className={inputClass(errors.message)}
                />
                {errors.message && <p className="mt-1 text-xs text-red-600">Please enter your message.</p>}
              </div>

              <MagneticWrap>
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 focus-visible:ring-offset-2 transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </MagneticWrap>
            </form>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE_DRAMATIC }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">
                Company Information
              </span>
              <h2 className="font-display text-2xl font-bold text-zinc-950">FP Technologies (Pty) Ltd</h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                For The People Technologies — registered in South Africa.
              </p>
              <div className="pt-4 border-t border-zinc-200 space-y-4 text-sm">
                <div>
                  <p className="font-semibold text-zinc-950">Registration Number</p>
                  <p className="text-zinc-600">K2026972824</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-950">Official Email</p>
                  <p className="text-zinc-600">[Official contact email to be supplied]</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-950">Telephone</p>
                  <p className="text-zinc-600">[Official telephone number to be supplied]</p>
                </div>
                <div>
                  <p className="font-semibold text-zinc-950">Office Address</p>
                  <p className="text-zinc-600">[Official physical address to be supplied]</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-zinc-200">
              <h3 className="font-display text-lg font-bold text-zinc-950">Product Support</h3>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
                Looking for Place4U? Visit{' '}
                <a
                  href="https://place4u.xyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-zinc-950 underline hover:text-zinc-600"
                >
                  place4u.xyz
                </a>{' '}
                directly or select &ldquo;Product enquiry&rdquo; in the form.
              </p>
            </div>
          </motion.aside>
        </div>
      </section>
    </>
  );
}

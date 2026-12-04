import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, PRINCIPLES, APPROACH_STEPS } from '../data/siteData';
import {
  AnimatedRule,
  KineticLine,
  MagneticWrap,
  RevealSection,
} from '../components/MotionPrimitives';
import {
  EASE_DRAMATIC,
  SPRING_SNAPPY,
  VIEWPORT_ONCE,
  fadeUpItem,
  staggerContainer,
} from '../motion/motionTokens';

export default function HomePage() {
  const heroRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const currentStep = APPROACH_STEPS[activeStep];

  return (
    <>
      {/* 6.2 Full-Bleed Monochrome Hero */}
      <section ref={heroRef} className="relative bg-zinc-950 text-white overflow-x-clip">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <img
            src="/images/hero-bg.svg"
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        <motion.div
          style={{ y: textY }}
          className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-16 pb-28 sm:pt-28 sm:pb-44 lg:pt-36 lg:pb-52"
        >
          <div className="max-w-6xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_DRAMATIC }}
              className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-zinc-400 mb-4 sm:mb-6"
            >
              For The People Technologies
            </motion.p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[74px] font-extrabold tracking-tight leading-[1.05] text-white">
              <KineticLine delay={0.08}>Technology for people.</KineticLine>
              <KineticLine delay={0.2} className="text-zinc-400">
                Solutions for everyday life.
              </KineticLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE_DRAMATIC }}
              className="mt-5 sm:mt-8 text-base sm:text-xl text-zinc-300 max-w-xl leading-relaxed"
            >
              Digital products that simplify everyday life and create real opportunities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE_DRAMATIC }}
              className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <MagneticWrap>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded bg-white text-zinc-950 text-sm sm:text-base font-semibold hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors duration-150"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </MagneticWrap>
              <MagneticWrap>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-5 sm:px-6 py-3 sm:py-3.5 rounded border border-zinc-600 text-white text-sm sm:text-base font-semibold hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors duration-150"
                >
                  About Us
                </Link>
              </MagneticWrap>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 6.3 Company Introduction (Compact Overlapping White Bridge) */}
      <section className="relative z-20 -mt-12 sm:-mt-20 px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EASE_DRAMATIC }}
          className="max-w-7xl mx-auto bg-white border border-zinc-200 shadow-sm py-6 px-5 sm:py-10 sm:px-10 lg:px-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Who We Are</span>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950">
                Technology with purpose.
              </h2>
            </div>
            <p className="lg:col-span-7 text-sm sm:text-lg text-zinc-600 leading-relaxed">
              We build and operate independent digital products designed around real everyday challenges.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 6.4 Product Portfolio Section — Floating Partner-Style Logo Marquee */}
      <section id="products" className="py-14 sm:py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <RevealSection className="text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Portfolio</span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Our Products
            </h2>
          </RevealSection>
        </div>

        <div className="mt-10 sm:mt-14 relative marquee-wrapper">
          {/* Soft monochrome edge fade masks */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10" aria-hidden="true" />

          <div className="animate-marquee-ltr flex items-center">
            {[0, 1, 2, 3].map((repeatIdx) => (
              <div key={repeatIdx} className="flex items-center gap-12 sm:gap-20 px-6 sm:px-10 shrink-0" aria-hidden={repeatIdx > 0}>
                {PRODUCTS.map((product) => (
                  <Link
                    key={`${repeatIdx}-${product.id}`}
                    to={product.route}
                    tabIndex={repeatIdx === 0 ? 0 : -1}
                    aria-label={product.name}
                    className="group inline-flex items-center py-3 opacity-80 hover:opacity-100 hover:-translate-y-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 rounded"
                  >
                    <img
                      src={`/images/logo-${product.id}.svg`}
                      alt={product.name}
                      className="h-10 sm:h-12 w-auto object-contain"
                    />
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6.5 Company Philosophy Section — Compact Editorial Ledger */}
      <section className="py-14 sm:py-24 px-5 sm:px-6 lg:px-8 bg-zinc-50 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
          <RevealSection className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Our Philosophy</span>
            <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Built around people.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Different industries, one principle: practical technology that improves everyday life.
            </p>
          </RevealSection>

          <motion.div
            variants={staggerContainer(0.06, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-7 divide-y divide-zinc-200 border-y border-zinc-200"
          >
            {PRINCIPLES.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeUpItem}
                className="py-4 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 items-baseline group"
              >
                <span className="sm:col-span-1 font-display text-xs font-bold tracking-widest text-zinc-500">
                  {item.number}
                </span>
                <h3 className="sm:col-span-4 font-display text-base sm:text-lg font-bold text-zinc-950 group-hover:translate-x-1 transition-transform duration-200">
                  {item.title}
                </h3>
                <p className="sm:col-span-7 text-sm text-zinc-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6.6 Our Approach Section — Interactive Mobile Stepper + Desktop 5-Column */}
      <section className="py-14 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Our Approach</span>
              <h2 className="mt-1.5 font-display text-2xl sm:text-4xl font-bold tracking-tight text-zinc-950">
                From real problems to practical solutions.
              </h2>
            </div>
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 hover:underline shrink-0 group"
            >
              <span>Full process</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </RevealSection>

          <AnimatedRule className="mt-8 sm:mt-12" />

          {/* Mobile: Compact interactive pill stepper */}
          <div className="mt-6 md:hidden">
            <div className="flex items-center gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Approach stages">
              {APPROACH_STEPS.map((step, idx) => (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={activeStep === idx}
                  onClick={() => setActiveStep(idx)}
                  className={`px-3.5 py-2 rounded text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    activeStep === idx
                      ? 'bg-zinc-950 text-white'
                      : 'bg-zinc-100 text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  {step.number} &middot; {step.shortTitle}
                </button>
              ))}
            </div>
            <motion.div
              key={currentStep.number}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: EASE_DRAMATIC }}
              className="mt-4 p-5 border border-zinc-200 bg-zinc-50"
            >
              <span className="font-display text-xs font-bold tracking-widest text-zinc-500">
                STEP {currentStep.number}
              </span>
              <h3 className="mt-1 font-display text-lg font-bold text-zinc-950">{currentStep.shortTitle}</h3>
              <p className="mt-1.5 text-sm text-zinc-600">{currentStep.stageDescription}</p>
            </motion.div>
          </div>

          {/* Desktop: Clean 5-column horizontal layout */}
          <motion.ol
            variants={staggerContainer(0.07, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="hidden md:grid md:grid-cols-5 gap-8 pt-10"
          >
            {APPROACH_STEPS.map((step) => (
              <motion.li
                key={step.number}
                variants={fadeUpItem}
                transition={SPRING_SNAPPY}
                className="space-y-2.5"
              >
                <span className="font-display text-xs font-bold tracking-widest text-zinc-500">
                  STEP {step.number}
                </span>
                <h3 className="font-display text-lg font-bold text-zinc-950">{step.shortTitle}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{step.shortDescription}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* 6.7 Closing CTA Section */}
      <section className="bg-zinc-950 text-white py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-mono-grid">
        <RevealSection className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Let's build something meaningful.
          </h2>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-zinc-300 max-w-lg mx-auto">
            Have an idea, partnership opportunity or question? We'd like to hear from you.
          </p>
          <div className="mt-7 sm:mt-9">
            <MagneticWrap>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-white text-zinc-950 text-sm sm:text-base font-semibold hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors duration-150"
              >
                Get in Touch
              </Link>
            </MagneticWrap>
          </div>
        </RevealSection>
      </section>
    </>
  );
}

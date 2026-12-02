import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, PRINCIPLES, APPROACH_STEPS } from '../data/siteData';
import ProductCard from '../components/ProductCard';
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
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  return (
    <>
      {/* 6.2 Full-Bleed Monochrome Hero with Kinetic Headlines */}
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
          className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 pt-24 pb-36 sm:pt-32 sm:pb-44 lg:pt-36 lg:pb-52"
        >
          <div className="max-w-6xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE_DRAMATIC }}
              className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-zinc-400 mb-6"
            >
              For The People Technologies
            </motion.p>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-[74px] font-extrabold tracking-tight leading-[1.04] text-white">
              <KineticLine delay={0.08}>Technology for people.</KineticLine>
              <KineticLine delay={0.2} className="text-zinc-400">
                Solutions for everyday life.
              </KineticLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.34, ease: EASE_DRAMATIC }}
              className="mt-7 sm:mt-8 text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed"
            >
              We build digital products and software solutions that solve real-world problems, simplify everyday experiences and create opportunities for people.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.44, ease: EASE_DRAMATIC }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticWrap>
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded bg-white text-zinc-950 text-sm sm:text-base font-semibold hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors duration-150"
                >
                  <span>Explore Our Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </MagneticWrap>
              <MagneticWrap>
                <Link
                  to="/about"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded border border-zinc-600 text-white text-sm sm:text-base font-semibold hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors duration-150"
                >
                  Discover FP Technologies
                </Link>
              </MagneticWrap>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 6.3 Company Introduction (Overlapping Solid White Editorial Bridge) */}
      <section className="relative z-20 -mt-14 sm:-mt-20 px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EASE_DRAMATIC }}
          className="max-w-7xl mx-auto bg-white border border-zinc-200 shadow-sm py-8 px-6 sm:py-12 sm:px-10 lg:px-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Who We Are</span>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
                Technology with purpose.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
              <p>
                At FP Technologies, we believe technology should do more than demonstrate innovation. It should solve meaningful problems, improve experiences and create value for people.
              </p>
              <p>
                We develop and operate digital products designed around the challenges people experience in their everyday lives.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 6.4 Product Portfolio Section */}
      <section id="products" className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <RevealSection className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Portfolio</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Our Products
            </h2>
            <p className="mt-3 text-lg font-medium text-zinc-950">Independent products. Shared purpose.</p>
            <p className="mt-2 text-base text-zinc-600 leading-relaxed">
              We develop digital platforms across different industries, each designed to solve a specific problem.
            </p>
          </RevealSection>

          <motion.div
            variants={staggerContainer(0.08, 0.06)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {PRODUCTS.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6.5 Company Philosophy Section — Clean Editorial Ledger */}
      <section className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-zinc-50 border-y border-zinc-200">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <RevealSection className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Our Philosophy</span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Built around people.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
              Our products may serve different industries, but they share one underlying philosophy: technology should make a meaningful difference in people's lives.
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
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline group"
              >
                <span className="sm:col-span-1 font-display text-xs font-bold tracking-widest text-zinc-500">
                  {item.number}
                </span>
                <h3 className="sm:col-span-4 font-display text-lg font-bold text-zinc-950 group-hover:translate-x-1 transition-transform duration-200">
                  {item.title}
                </h3>
                <p className="sm:col-span-7 text-sm sm:text-base text-zinc-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 6.6 Our Approach Section — Numbered Editorial Process */}
      <section className="py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <RevealSection className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Our Approach</span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
                From real problems to practical solutions.
              </h2>
              <p className="mt-3 text-base sm:text-lg text-zinc-600">
                We believe meaningful technology begins with understanding the people who need it.
              </p>
            </div>
            <Link
              to="/approach"
              className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950 hover:underline shrink-0 group"
            >
              <span>Read our full approach</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </RevealSection>

          <AnimatedRule className="mt-12" />

          <motion.ol
            variants={staggerContainer(0.07, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-5 gap-8 pt-10"
          >
            {APPROACH_STEPS.map((step) => (
              <motion.li
                key={step.number}
                variants={fadeUpItem}
                transition={SPRING_SNAPPY}
                className="space-y-3"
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
      <section className="bg-zinc-950 text-white py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-mono-grid">
        <RevealSection className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Let's build something meaningful.
          </h2>
          <p className="mt-4 text-lg text-zinc-300 max-w-xl mx-auto">
            Have an idea, partnership opportunity or question? We'd like to hear from you.
          </p>
          <div className="mt-9">
            <MagneticWrap>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded bg-white text-zinc-950 text-base font-semibold hover:bg-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 transition-colors duration-150"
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

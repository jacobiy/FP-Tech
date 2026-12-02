import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { APPROACH_STEPS } from '../data/siteData';
import { AnimatedRule, KineticLine, MagneticWrap, RevealSection } from '../components/MotionPrimitives';
import { EASE_DRAMATIC, VIEWPORT_ONCE, fadeUpItem, staggerContainer } from '../motion/motionTokens';

export default function ApproachPage() {
  return (
    <>
      <section className="bg-zinc-950 text-white py-20 sm:py-28 px-5 sm:px-6 lg:px-8 bg-mono-grid">
        <div className="max-w-7xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_DRAMATIC }}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400"
          >
            Our Approach
          </motion.span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl">
            <KineticLine delay={0.08}>Good technology starts with understanding people.</KineticLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_DRAMATIC }}
            className="mt-5 text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed"
          >
            Our approach begins with understanding real challenges and ends with delivering solutions that make a meaningful difference.
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedRule className="mb-12" />
          <motion.ol
            variants={staggerContainer(0.08, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-5 gap-10"
          >
            {APPROACH_STEPS.map((step) => (
              <motion.li key={step.number} variants={fadeUpItem} className="space-y-3">
                <span className="font-display text-xs font-bold tracking-widest text-zinc-500">
                  STAGE {step.number}
                </span>
                <h2 className="font-display text-2xl font-bold text-zinc-950">{step.stageTitle}</h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{step.stageDescription}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-zinc-50 border-t border-zinc-200 text-center">
        <RevealSection className="max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950">
            Want to see our approach in action?
          </h2>
          <p className="mt-3 text-base text-zinc-600">
            Explore the platforms we are building or reach out to discuss a partnership.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <MagneticWrap>
              <Link
                to="/products"
                className="inline-block px-6 py-3 rounded bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors"
              >
                Explore Our Products
              </Link>
            </MagneticWrap>
            <MagneticWrap>
              <Link
                to="/contact"
                className="inline-block px-6 py-3 rounded border border-zinc-200 text-zinc-950 text-sm font-semibold hover:border-zinc-950 transition-colors"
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

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { JOURNEY_MILESTONES } from '../data/siteData';
import JourneyRoadmap from '../components/JourneyRoadmap';
import { KineticLine, MagneticWrap, RevealSection } from '../components/MotionPrimitives';
import { EASE_DRAMATIC } from '../motion/motionTokens';

export default function JourneyPage() {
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
            Our Journey
          </motion.span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl">
            <KineticLine delay={0.08}>Building step by step, with purpose.</KineticLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_DRAMATIC }}
            className="mt-5 text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed"
          >
            From our first platform in January 2026 to launching FP Technologies (Pty) Ltd and expanding our product portfolio.
          </motion.p>
        </div>
      </section>

      <section className="py-14 sm:py-24 px-5 sm:px-6 lg:px-8 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-5xl mx-auto">
          <JourneyRoadmap milestones={JOURNEY_MILESTONES} />
        </div>
      </section>

      <section className="py-16 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white text-center">
        <RevealSection className="max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950">
            Explore what we are building.
          </h2>
          <p className="mt-3 text-base text-zinc-600">
            See our active products or get in touch to collaborate with FP Technologies.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <MagneticWrap>
              <Link
                to="/products"
                className="inline-block px-6 py-3 rounded bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors"
              >
                Our Products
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

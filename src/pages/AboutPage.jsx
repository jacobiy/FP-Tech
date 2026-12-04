import { motion } from 'framer-motion';
import {
  PRODUCTS,
  PRINCIPLES,
  APPROACH_STEPS,
} from '../data/siteData';
import ProductCard from '../components/ProductCard';
import { AnimatedRule, KineticLine, RevealSection } from '../components/MotionPrimitives';
import { EASE_DRAMATIC, VIEWPORT_ONCE, fadeUpItem, staggerContainer } from '../motion/motionTokens';

export default function AboutPage() {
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
            About FP Technologies
          </motion.span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl">
            <KineticLine delay={0.08}>We build technology with people in mind.</KineticLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_DRAMATIC }}
            className="mt-5 text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed"
          >
            FP Technologies (Pty) Ltd develops practical digital products and software solutions that address real world challenges.
          </motion.p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-12 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white border-b border-zinc-200">
        <RevealSection className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Who We Are</span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-zinc-950">
              For The People Technologies.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-lg text-zinc-600 leading-relaxed">
            <p>FP Technologies (Pty) Ltd develops and operates independent digital products across different industries.</p>
            <p>
              We focus on identifying everyday challenges and building practical, accessible software that solves them.
            </p>
          </div>
        </RevealSection>
      </section>

      {/* Vision & Mission */}
      <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white border-b border-zinc-200">
        <motion.div
          variants={staggerContainer(0.1, 0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16"
        >
          <motion.div variants={fadeUpItem} className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Direction</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950">Our Vision</h2>
            <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed">
              To build a technology group that positively impacts people's lives through accessible, innovative and practical software solutions.
            </p>
          </motion.div>
          <motion.div variants={fadeUpItem} className="space-y-3 md:border-l md:border-zinc-200 md:pl-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Purpose</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950">Our Mission</h2>
            <p className="text-sm sm:text-lg text-zinc-600 leading-relaxed">
              To identify real world challenges and develop technology driven solutions that make everyday experiences easier, safer and more accessible.
            </p>
          </motion.div>
        </motion.div>
      </section>

      {/* Our Approach (Combined) */}
      <section id="approach" className="py-14 sm:py-24 px-5 sm:px-6 lg:px-8 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <RevealSection className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Our Approach</span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-zinc-950">
              Good technology starts with understanding people.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Our process begins with understanding real challenges and ends with delivering solutions that make a meaningful difference.
            </p>
          </RevealSection>

          <AnimatedRule className="mt-10 mb-10" />

          <motion.ol
            variants={staggerContainer(0.08, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8"
          >
            {APPROACH_STEPS.map((step) => (
              <motion.li key={step.number} variants={fadeUpItem} className="space-y-2.5">
                <span className="font-display text-xs font-bold tracking-widest text-zinc-500">
                  STAGE {step.number}
                </span>
                <h3 className="font-display text-xl font-bold text-zinc-950">{step.stageTitle}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{step.stageDescription}</p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-14 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto">
          <RevealSection className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Core Values</span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-zinc-950">What We Believe</h2>
          </RevealSection>

          <AnimatedRule className="mt-8 sm:mt-10" />

          <motion.div
            variants={staggerContainer(0.06, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="divide-y divide-zinc-200 border-b border-zinc-200"
          >
            {PRINCIPLES.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeUpItem}
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-1 font-display text-xs font-bold tracking-widest text-zinc-500">
                  {item.number}
                </span>
                <h3 className="sm:col-span-4 font-display text-base sm:text-lg font-bold text-zinc-950">{item.title}</h3>
                <p className="sm:col-span-7 text-sm sm:text-base text-zinc-600">{item.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Growing Portfolio */}
      <section className="py-14 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <RevealSection className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Product Group</span>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold text-zinc-950">Our Growing Portfolio</h2>
            <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
              Independent software products built and operated under FP Technologies (Pty) Ltd.
            </p>
          </RevealSection>

          <motion.div
            variants={staggerContainer(0.08, 0.05)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-8 sm:mt-10 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {PRODUCTS.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

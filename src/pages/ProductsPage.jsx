import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { KineticLine, MagneticWrap } from '../components/MotionPrimitives';
import { EASE_DRAMATIC, VIEWPORT_ONCE, fadeUpItem, staggerContainer } from '../motion/motionTokens';

export default function ProductsPage() {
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
            Product Portfolio
          </motion.span>
          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl">
            <KineticLine delay={0.08}>Technology built for real-world needs.</KineticLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_DRAMATIC }}
            className="mt-5 text-lg sm:text-xl text-zinc-300 max-w-2xl leading-relaxed"
          >
            Explore the digital products developed and operated by FP Technologies.
          </motion.p>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
        <motion.div
          variants={staggerContainer(0.08, 0.04)}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="max-w-7xl mx-auto divide-y divide-zinc-200 border-y border-zinc-200"
        >
          {PRODUCTS.map((product, index) => (
            <motion.article
              key={product.id}
              variants={fadeUpItem}
              className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="font-display text-xs font-bold tracking-widest text-zinc-500">
                    0{index + 1}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                    {product.category}
                  </span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-zinc-950">{product.name}</h2>
                <span className="inline-block px-2.5 py-1 rounded border border-zinc-200 text-xs font-medium text-zinc-600">
                  {product.status}
                </span>
              </div>

              <div className="lg:col-span-8 flex flex-col justify-between gap-6">
                <p className="text-base sm:text-xl text-zinc-600 leading-relaxed">
                  {product.overviewDescription}
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <MagneticWrap>
                    <Link
                      to={product.route}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors"
                    >
                      <span>{product.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </MagneticWrap>
                  {product.externalUrl && (
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded border border-zinc-200 text-sm font-semibold text-zinc-950 hover:border-zinc-950 transition-colors"
                    >
                      <span>Visit {product.externalLabel}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </section>
    </>
  );
}

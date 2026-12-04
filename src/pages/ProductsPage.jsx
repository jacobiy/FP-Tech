import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { AnimatedRule, KineticLine, MagneticWrap, RevealSection } from '../components/MotionPrimitives';
import { EASE_DRAMATIC, SPRING_SNAPPY, VIEWPORT_ONCE } from '../motion/motionTokens';

const FILTERS = ['All', 'Property Tech', 'Safety Tech', 'Marketplace'];

export default function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProducts =
    activeFilter === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === activeFilter);

  return (
    <>
      {/* Hero */}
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
            <KineticLine delay={0.08}>Technology built for real world needs.</KineticLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_DRAMATIC }}
            className="mt-5 text-base sm:text-xl text-zinc-300 max-w-2xl leading-relaxed"
          >
            Independent digital platforms developed and operated by FP Technologies (Pty) Ltd.
          </motion.p>
        </div>
      </section>

      {/* Filter Bar + Editorial Portfolio */}
      <section className="py-12 sm:py-20 px-5 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex items-center gap-2 overflow-x-auto pb-4"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-zinc-600 hover:text-zinc-950 bg-zinc-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="products-filter-pill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-zinc-950 -z-0"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>

          <AnimatedRule className="mt-4" />

          {/* Product Rows */}
          <div className="divide-y divide-zinc-200 border-b border-zinc-200">
            {filteredProducts.map((product, index) => {
              const isLive = product.status === 'Live';
              return (
                <motion.article
                  key={product.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_DRAMATIC }}
                  className="group py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
                >
                  {/* Left: Index, Logo & Status */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="font-display text-xs font-bold tracking-widest text-zinc-400">
                        0{PRODUCTS.findIndex((p) => p.id === product.id) + 1}
                      </span>
                      <span className="h-3 w-px bg-zinc-200" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                        {product.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 ml-auto px-2.5 py-0.5 rounded-full border border-zinc-200 text-[11px] font-semibold text-zinc-700">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isLive ? 'bg-emerald-500' : 'bg-zinc-400'
                          }`}
                          aria-hidden="true"
                        />
                        {product.status}
                      </span>
                    </div>

                    <div className="pt-1">
                      <img
                        src={`/images/logo-${product.id}.svg`}
                        alt={product.name}
                        className="h-10 sm:h-12 w-auto object-contain"
                      />
                    </div>
                  </div>

                  {/* Right: Value Prop, Pillars & Actions */}
                  <div className="lg:col-span-7 space-y-6">
                    <p className="text-base sm:text-xl text-zinc-700 leading-relaxed font-medium">
                      {product.overviewDescription}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                      {product.pillars.map((pillar) => (
                        <div
                          key={pillar.title}
                          className="rounded-xl border border-zinc-300 bg-white shadow-sm hover:border-zinc-950 transition-colors p-4"
                        >
                          <h3 className="font-display text-sm font-bold text-zinc-950">
                            {pillar.title}
                          </h3>
                          <p className="mt-1 text-xs text-zinc-600 leading-relaxed">
                            {pillar.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <MagneticWrap>
                        <Link
                          to={product.route}
                          className="inline-flex items-center gap-2 px-5 py-3 rounded bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors"
                        >
                          <span>{product.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      </MagneticWrap>

                      {product.externalUrl && (
                        <a
                          href={product.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-3 rounded border border-zinc-200 text-sm font-semibold text-zinc-950 hover:border-zinc-950 transition-colors"
                        >
                          <span>{product.externalLabel}</span>
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio CTA */}
      <section className="py-14 sm:py-20 px-5 sm:px-6 lg:px-8 bg-zinc-50 border-t border-zinc-200 text-center">
        <RevealSection className="max-w-2xl mx-auto">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950">
            Interested in partnering on a product?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-zinc-600">
            Reach out to discuss commercial partnerships, product enquiries, or future opportunities.
          </p>
          <div className="mt-7">
            <MagneticWrap>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded bg-zinc-950 text-white text-sm font-semibold hover:bg-zinc-800 transition-colors"
              >
                <span>Get in Touch</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </MagneticWrap>
          </div>
        </RevealSection>
      </section>
    </>
  );
}

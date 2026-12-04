import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, ArrowLeft } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { AnimatedRule, KineticLine, MagneticWrap } from '../components/MotionPrimitives';
import { EASE_DRAMATIC, SPRING_SNAPPY, VIEWPORT_ONCE, fadeUpItem, staggerContainer } from '../motion/motionTokens';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  const isLive = product.status === 'Live';

  return (
    <>
      <section className="bg-zinc-950 text-white py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-mono-grid">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-zinc-400 flex items-center gap-2 mb-6">
              <Link to="/products" className="hover:text-white inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Our Products</span>
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-white font-semibold">{product.name}</span>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EASE_DRAMATIC }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                {product.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-zinc-700 bg-zinc-900 text-[11px] font-semibold text-zinc-200">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${isLive ? 'bg-emerald-400' : 'bg-zinc-400'}`}
                  aria-hidden="true"
                />
                {product.status}
              </span>
            </motion.div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              <KineticLine delay={0.08}>{product.detailHeadline}</KineticLine>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22, ease: EASE_DRAMATIC }}
              className="mt-5 text-base sm:text-xl text-zinc-300 leading-relaxed max-w-2xl"
            >
              {product.detailDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: EASE_DRAMATIC }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <MagneticWrap>
                {product.externalUrl ? (
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-white text-zinc-950 text-sm font-semibold hover:bg-zinc-200 transition-colors"
                  >
                    <span>Visit {product.name}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded bg-white text-zinc-950 text-sm font-semibold hover:bg-zinc-200 transition-colors"
                  >
                    <span>Enquire About {product.name}</span>
                  </Link>
                )}
              </MagneticWrap>

              <Link
                to="/products"
                className="inline-flex items-center px-6 py-3.5 rounded border border-zinc-700 text-white text-sm font-semibold hover:border-white transition-colors"
              >
                Back to Portfolio
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE_DRAMATIC }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-white p-6 sm:p-8 shadow-lg">
              <img
                src={`/images/logo-${product.id}.svg`}
                alt={product.name}
                className="h-10 w-auto object-contain mb-5"
              />
              <div className="rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50">
                <img src={product.image} alt={product.imageAlt} className="w-full h-auto object-cover" />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-zinc-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedRule className="mb-12" />
          <motion.div
            variants={staggerContainer(0.08, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
          >
            {product.pillars.map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                variants={fadeUpItem}
                whileHover={{ y: -4 }}
                transition={SPRING_SNAPPY}
                className="rounded-2xl border border-zinc-300 bg-white p-6 sm:p-8 shadow-sm hover:shadow-md hover:border-zinc-950 transition-all space-y-3"
              >
                <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
                  <span className="font-display text-xs font-bold tracking-widest text-zinc-500">
                    0{idx + 1}
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                    Key Capability
                  </span>
                </div>
                <h2 className="font-display text-xl font-bold text-zinc-950 pt-1">{pillar.title}</h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

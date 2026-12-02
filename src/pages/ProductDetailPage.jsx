import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { PRODUCTS } from '../data/siteData';
import { AnimatedRule, KineticLine, MagneticWrap } from '../components/MotionPrimitives';
import { EASE_DRAMATIC, VIEWPORT_ONCE, fadeUpItem, staggerContainer } from '../motion/motionTokens';

export default function ProductDetailPage() {
  const { productId } = useParams();
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <>
      <section className="bg-zinc-950 text-white py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-mono-grid">
        <div className="max-w-7xl mx-auto">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-zinc-400 flex items-center gap-2 mb-6">
            <Link to="/products" className="hover:text-white">Our Products</Link>
            <span aria-hidden="true">/</span>
            <span className="text-white font-semibold">{product.name}</span>
          </nav>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE_DRAMATIC }}
            className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400"
          >
            {product.category}
          </motion.span>

          <h1 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl">
            <KineticLine delay={0.08}>{product.detailHeadline}</KineticLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22, ease: EASE_DRAMATIC }}
            className="mt-5 text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl"
          >
            {product.detailDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32, ease: EASE_DRAMATIC }}
            className="mt-9 flex flex-wrap gap-4"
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
      </section>

      <section className="py-16 sm:py-24 px-5 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedRule className="mb-12" />
          <motion.div
            variants={staggerContainer(0.08, 0.04)}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 md:grid-cols-3 gap-10"
          >
            {product.pillars.map((pillar, idx) => (
              <motion.div key={pillar.title} variants={fadeUpItem} className="space-y-3">
                <span className="font-display text-xs font-bold tracking-widest text-zinc-500">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-xl font-bold text-zinc-950">{pillar.title}</h2>
                <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}

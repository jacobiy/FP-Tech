import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SPRING_SNAPPY, fadeUpItem } from '../motion/motionTokens';

export default function ProductCard({ product, index = 0 }) {
  return (
    <motion.article
      variants={fadeUpItem}
      whileHover={{ y: -4 }}
      transition={SPRING_SNAPPY}
      className="group rounded-2xl bg-white border border-zinc-300 shadow-sm hover:shadow-md hover:border-zinc-950 transition-all duration-200 flex flex-col justify-between p-5 sm:p-7"
    >
      <div>
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200">
          <span className="font-display text-xs font-bold tracking-widest text-zinc-500">
            0{index + 1}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
            {product.category}
          </span>
        </div>

        <h3 className="mt-4 sm:mt-5 font-display text-xl sm:text-2xl font-bold tracking-tight text-zinc-950">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
          {product.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-zinc-200 flex items-center justify-between gap-4">
        <Link
          to={product.route}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-zinc-950 group-hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-950 rounded"
        >
          <span>{product.ctaLabel}</span>
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
        {product.externalUrl && (
          <a
            href={product.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-zinc-500 hover:text-zinc-950"
          >
            {product.externalLabel}
          </a>
        )}
      </div>
    </motion.article>
  );
}

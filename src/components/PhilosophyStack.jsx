import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function StackCard({ item, index, total, progress }) {
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const start = index / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const isFinal = index === total - 1;

  return (
    <div
      className="sticky"
      style={{
        top: `${96 + index * 14}px`,
        zIndex: index + 1,
      }}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className={`rounded-2xl border p-6 sm:p-8 shadow-sm transition-colors ${
          isFinal
            ? 'bg-zinc-950 text-white border-zinc-950'
            : 'bg-white text-zinc-950 border-zinc-200'
        }`}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-current/15">
          <span
            className={`font-display text-xs font-bold tracking-widest ${
              isFinal ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            {item.number}
          </span>
          <span
            className={`text-[11px] font-semibold uppercase tracking-widest ${
              isFinal ? 'text-zinc-400' : 'text-zinc-400'
            }`}
          >
            Principle
          </span>
        </div>

        <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold tracking-tight">
          {item.title}
        </h3>
        <p
          className={`mt-2 text-sm sm:text-base leading-relaxed ${
            isFinal ? 'text-zinc-300' : 'text-zinc-600'
          }`}
        >
          {item.description}
        </p>
      </motion.div>
    </div>
  );
}

export default function PhilosophyStack({ principles }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end end'],
  });

  return (
    <div ref={containerRef} className="space-y-6 sm:space-y-8 pb-8">
      {principles.map((item, index) => (
        <StackCard
          key={item.id}
          item={item}
          index={index}
          total={principles.length}
          progress={scrollYProgress}
        />
      ))}
    </div>
  );
}

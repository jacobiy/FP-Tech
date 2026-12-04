import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { EASE_DRAMATIC, SPRING_SNAPPY, VIEWPORT_ONCE } from '../motion/motionTokens';

export default function JourneyRoadmap({ milestones }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 85%'],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative py-4 sm:py-8">
      {/* Desktop: Organic winding S-curve SVG path down the center */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 900"
        fill="none"
        preserveAspectRatio="none"
        className="hidden md:block pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-40 h-full"
      >
        {/* Subtle guide track */}
        <path
          d="M100 20 C 175 130, 25 240, 100 350 C 175 460, 25 570, 100 680 C 150 760, 100 830, 100 880"
          stroke="#E4E4E7"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="6 8"
        />
        {/* Animated scroll-drawn ink path */}
        <motion.path
          d="M100 20 C 175 130, 25 240, 100 350 C 175 460, 25 570, 100 680 C 150 760, 100 830, 100 880"
          stroke="#09090B"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>

      {/* Mobile: Compact wiggly SVG path along the left */}
      <svg
        aria-hidden="true"
        viewBox="0 0 48 900"
        fill="none"
        preserveAspectRatio="none"
        className="md:hidden pointer-events-none absolute left-0 top-0 bottom-0 w-10 h-full"
      >
        <path
          d="M24 20 C 42 130, 6 240, 24 350 C 42 460, 6 570, 24 680 C 38 760, 24 830, 24 880"
          stroke="#E4E4E7"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="5 6"
        />
        <motion.path
          d="M24 20 C 42 130, 6 240, 24 350 C 42 460, 6 570, 24 680 C 38 760, 24 830, 24 880"
          stroke="#09090B"
          strokeWidth="3"
          strokeLinecap="round"
          style={{ pathLength }}
        />
      </svg>

      <ol className="relative space-y-12 sm:space-y-20">
        {milestones.map((item, idx) => {
          const isRight = idx % 2 === 1;
          const isLatest = idx === milestones.length - 1;

          return (
            <motion.li
              key={item.date}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_DRAMATIC }}
              className="relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-20 items-center"
            >
              {/* Mobile node */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_SNAPPY, delay: idx * 0.08 }}
                aria-hidden="true"
                className={`md:hidden absolute left-[10px] top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  isLatest ? 'bg-zinc-950 border-zinc-950' : 'bg-white border-zinc-950'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isLatest ? 'bg-white' : 'bg-zinc-950'}`} />
              </motion.span>

              {/* Desktop center node */}
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={VIEWPORT_ONCE}
                transition={{ ...SPRING_SNAPPY, delay: idx * 0.08 }}
                aria-hidden="true"
                className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full border-2 items-center justify-center z-10 shadow-sm ${
                  isLatest ? 'bg-zinc-950 border-zinc-950' : 'bg-white border-zinc-950'
                }`}
              >
                <span className={`w-2.5 h-2.5 rounded-full ${isLatest ? 'bg-white' : 'bg-zinc-950'}`} />
              </motion.span>

              {/* Alternating editorial milestone card */}
              <div className={isRight ? 'md:col-start-2' : 'md:col-start-1'}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={SPRING_SNAPPY}
                  className={`rounded-2xl border p-6 sm:p-8 shadow-sm transition-colors ${
                    isLatest
                      ? 'bg-zinc-950 text-white border-zinc-950'
                      : 'bg-white text-zinc-950 border-zinc-200 hover:border-zinc-950'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className={`font-display text-xs sm:text-sm font-bold uppercase tracking-widest ${
                        isLatest ? 'text-zinc-300' : 'text-zinc-950'
                      }`}
                    >
                      {item.date}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full border text-[11px] font-semibold uppercase tracking-wider ${
                        isLatest
                          ? 'border-zinc-700 bg-zinc-900 text-zinc-300'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-600'
                      }`}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold">{item.title}</h3>
                  <p
                    className={`mt-2 text-sm sm:text-base leading-relaxed ${
                      isLatest ? 'text-zinc-300' : 'text-zinc-600'
                    }`}
                  >
                    {item.description}
                  </p>
                </motion.div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring } from 'framer-motion';
import { EASE_DRAMATIC, SPRING_SNAPPY, VIEWPORT_ONCE } from '../motion/motionTokens';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-zinc-950 origin-left z-[60]"
      style={{ scaleX }}
    />
  );
}

export function KineticLine({ children, delay = 0, className = '' }) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '110%', opacity: 0, rotateX: 16 }}
        animate={{ y: '0%', opacity: 1, rotateX: 0 }}
        transition={{
          duration: 0.72,
          delay,
          ease: EASE_DRAMATIC,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function AnimatedRule({ className = '', dark = false }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, ease: EASE_DRAMATIC }}
      className={`h-px w-full origin-left ${dark ? 'bg-zinc-800' : 'bg-zinc-200'} ${className}`}
    />
  );
}

export function RevealSection({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.56,
        delay,
        ease: EASE_DRAMATIC,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MagneticWrap({ children, className = '' }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, SPRING_SNAPPY);
  const springY = useSpring(y, SPRING_SNAPPY);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const offsetY = (e.clientY - (rect.top + rect.height / 2)) * 0.2;
    x.set(offsetX);
    y.set(offsetY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.12, ease: 'easeOut' }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

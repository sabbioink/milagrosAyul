import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function SectionTitle({ title, subtitle, align = 'center' }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`page-heading ${align === 'left' ? 'text-left ml-0' : ''}`}
    >
      <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] text-text mb-4 text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted text-base md:text-lg max-w-lg mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

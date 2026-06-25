import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Button from '../ui/Button';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg">
      <div className="absolute inset-0">
        <img
          src="/img/foto-portada/unnamed.jpg"
          alt="Milagros Ayul — Fotografía de perfil profesional"
          className="w-full h-full object-cover"
          style={{ filter: 'brightness(0.35) saturate(0.85)' }}
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-bg/50 via-bg/10 to-bg" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container relative z-10 text-center px-4"
      >
        <motion.p
          variants={childVariants}
          className="text-accent text-[0.65rem] md:text-sm tracking-[0.3em] uppercase mb-5"
        >
          {t('hero.subtitle')}
        </motion.p>

        <motion.h1
          variants={childVariants}
          className="font-display text-[clamp(2.5rem,8vw,7rem)] text-text mb-5 leading-[1.05] tracking-tight text-balance"
        >
          {t('hero.title')}
        </motion.h1>

        <motion.p
          variants={childVariants}
          className="text-muted text-sm md:text-lg max-w-lg mx-auto mb-10 leading-relaxed px-2"
        >
          {t('hero.description')}
        </motion.p>

        <motion.div
          variants={childVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4"
        >
          <Button variant="primary" href="/portfolio">
            {t('hero.cta')}
          </Button>
          <Button variant="secondary" href="/contact">
            {t('hero.cta_secondary')}
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4 text-dim" aria-hidden="true" />
        </motion.div>
      </motion.div>
    </section>
  );
}

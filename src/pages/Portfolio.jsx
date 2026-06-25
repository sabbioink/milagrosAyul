import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import CategoryGrid from '../components/portfolio/CategoryGrid';

export default function Portfolio() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Helmet>
        <title>Portfolio — Milagros Ayul</title>
        <meta
          name="description"
          content="Explorá el portfolio de Milagros Ayul: fotografía, producción audiovisual, eventos, marcas y contenido para redes sociales."
        />
      </Helmet>

      <section className="section section-header min-h-screen-safe">
        <div className="container">
          <div className="page-heading">
            <h1 className="font-display text-[clamp(2rem,5vw,3.75rem)] text-text mb-4 text-balance">
              {t('portfolio.title')}
            </h1>
            <p className="text-muted text-base md:text-lg">
              {t('portfolio.subtitle')}
            </p>
          </div>
          <div className="max-w-6xl mx-auto">
            <CategoryGrid />
          </div>
        </div>
      </section>
    </motion.div>
  );
}

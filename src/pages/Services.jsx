import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import ServiceCard from '../components/ui/ServiceCard';
import Button from '../components/ui/Button';

const serviceIcons = [
  'Camera', 'Clapperboard', 'Users',
  'Smartphone', 'Edit', 'Calendar',
];

export default function Services() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const services = t('services.items', { returnObjects: true });

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Helmet>
        <title>Servicios — Milagros Ayul</title>
        <meta
          name="description"
          content="Servicios de fotografía, producción audiovisual, community management, creación de contenido y edición de video."
        />
      </Helmet>

      <section className="section section-header min-h-screen-safe">
        <div className="container">
          <div className="page-heading">
            <h1 className="font-display text-[clamp(2rem,5vw,3.75rem)] text-text mb-4 text-balance">
              {t('services.title')}
            </h1>
            <p className="text-muted text-base md:text-lg">
              {t('services.subtitle')}
            </p>
          </div>

          {Array.isArray(services) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 mb-20 max-w-6xl mx-auto">
              {services.map((service, i) => (
                <ServiceCard
                  key={i}
                  service={service}
                  icon={serviceIcons[i]}
                  index={i}
                />
              ))}
            </div>
          )}

          <div className="text-center py-16 border-t border-line max-w-lg mx-auto">
            <h2 className="font-display text-2xl md:text-3xl text-text mb-5">
              {t('services.cta')}
            </h2>
            <Button variant="primary" href="/contact">
              {t('services.cta_button')}
            </Button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

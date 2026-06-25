import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Button from '../components/ui/Button';

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <>
      <Helmet>
        <title>Página no encontrada — Milagros Ayul</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="section min-h-screen-safe flex items-center justify-center bg-bg">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-lg px-4"
        >
          <p className="font-display text-8xl md:text-9xl text-accent/20 mb-4 select-none leading-none">
            404
          </p>
          <h1 className="font-display text-2xl md:text-3xl text-text mb-3 text-balance">
            {t('not_found.title')}
          </h1>
          <p className="text-dim mb-8 leading-relaxed">
            {t('not_found.description')}
          </p>
          <Button href="/">{t('not_found.cta')}</Button>
        </motion.div>
      </section>
    </>
  );
}

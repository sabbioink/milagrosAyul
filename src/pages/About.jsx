import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Camera, Video, Users, Edit3, Image, Smartphone } from 'lucide-react';

const specialties = [
  { icon: Camera, label: 'Fotografía' },
  { icon: Video, label: 'Filmmaking' },
  { icon: Users, label: 'Community Mgmt' },
  { icon: Edit3, label: 'Edición' },
  { icon: Image, label: 'Contenido Visual' },
  { icon: Smartphone, label: 'Redes Sociales' },
];

export default function About() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const experience = t('about.experience_items', { returnObjects: true });

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Helmet>
        <title>Sobre Mí — Milagros Ayul</title>
        <meta
          name="description"
          content="Conocé más sobre Milagros Ayul, Lic. en Comunicación Audiovisual egresada de la Universidad de Palermo."
        />
      </Helmet>

      <section className="section section-header min-h-screen-safe">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 items-center mb-20">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-md mx-auto lg:mx-0"
              >
                <div className="relative">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                    <img
                      src="/img/foto-portada/unnamed.jpg"
                      alt="Milagros Ayul retrato profesional"
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  </div>
                  <div className="absolute -bottom-3 -right-3 w-full h-full border border-accent/30 rounded-2xl -z-10" />
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-center lg:text-left"
              >
                <p className="text-accent text-xs tracking-[0.25em] uppercase mb-4">
                  {t('about.title')}
                </p>
                <h1 className="font-display text-[clamp(1.75rem,5vw,3.5rem)] text-text mb-6 leading-[1.15] text-balance">
                  {t('about.subtitle')}
                </h1>
                <p className="text-muted leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
                  {t('about.description')}
                </p>

                <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto lg:mx-0">
                  {specialties.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
                      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card border border-line"
                    >
                      <item.icon className="w-5 h-5 text-accent" aria-hidden="true" />
                      <span className="text-dim text-[0.65rem] text-center leading-tight">
                        {item.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="font-display text-2xl md:text-3xl text-text mb-10 text-center">
                {t('about.experience')}
              </h2>
              <div className="space-y-8">
                {Array.isArray(experience) && experience.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="relative pl-8 border-l border-line group hover:border-accent/50 transition-colors duration-300"
                  >
                    <div className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full bg-line group-hover:bg-accent -translate-x-[5.25px] transition-colors duration-300" />
                    <span className="text-accent text-xs tracking-wide uppercase">
                      {item.period}
                    </span>
                    <h3 className="text-text font-semibold text-lg mt-1">{item.title}</h3>
                    <p className="text-muted text-sm mt-1 leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

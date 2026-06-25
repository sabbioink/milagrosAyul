import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { ArrowLeft, Play } from 'lucide-react';
import { projects } from '../data/content';
import MediaViewer from '../components/portfolio/MediaViewer';

export default function ProjectPage() {
  const { slug } = useParams();
  const { t, i18n } = useTranslation();
  const [viewer, setViewer] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="section section-header min-h-screen-safe flex items-center justify-center bg-bg">
        <div className="text-center max-w-md px-4">
          <p className="font-display text-6xl text-accent/20 mb-4">---</p>
          <h1 className="font-display text-2xl text-text mb-3">{t('not_found.title')}</h1>
          <p className="text-dim mb-8">{t('not_found.description')}</p>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors duration-300 text-sm tracking-wide"
          >
            <ArrowLeft className="w-4 h-4" />
            {t('portfolio.project_detail.back')}
          </Link>
        </div>
      </section>
    );
  }

  const description = i18n.language === 'es' ? project.description_es : project.description_en;

  return (
    <motion.div
      key={slug}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Helmet>
        <title>{project.client} — Milagros Ayul</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={`${project.client} — Milagros Ayul`} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={project.cover.startsWith('/') ? `https://milagrosayul.com${project.cover}` : project.cover} />
      </Helmet>

      <section className="section section-header min-h-screen-safe">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 text-dim hover:text-accent transition-colors duration-300 text-sm mb-8 md:mb-10"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                {t('portfolio.project_detail.back')}
              </Link>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 mb-16 items-start">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-center lg:text-left"
              >
                {project.clientHandle && (
                  <p className="text-accent text-xs tracking-[0.25em] uppercase mb-2">
                    {project.clientHandle}
                  </p>
                )}
                <h1 className="font-display text-[clamp(1.75rem,4vw,3rem)] text-text mb-6 leading-[1.1] text-balance">
                  {project.client}
                </h1>
                <p className="text-muted leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
                  {description}
                </p>

                <dl className="space-y-5 max-w-sm mx-auto lg:mx-0">
                  <div>
                    <dt className="text-dim text-xs tracking-wide uppercase mb-1">
                      {t('portfolio.project_detail.client')}
                    </dt>
                    <dd className="text-text">{project.client}</dd>
                  </div>
                  <div>
                    <dt className="text-dim text-xs tracking-wide uppercase mb-2">
                      {t('portfolio.project_detail.services')}
                    </dt>
                    <dd className="flex flex-wrap gap-2">
                      {project.services.map((s, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent border border-accent/20"
                        >
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-3 max-w-lg mx-auto lg:mx-0 w-full"
              >
                {project.media.slice(0, 1).map((item, i) => (
                  <button
                    key={i}
                    onClick={() => setViewer(i)}
                    className="w-full relative rounded-xl overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-accent"
                    aria-label={`Ver galería de ${project.client}`}
                  >
                    {item.type === 'video' ? (
                      <>
                        <video
                          src={item.src}
                          className="w-full aspect-video object-cover"
                          autoPlay
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          aria-hidden="true"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-accent/90 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-black/30">
                            <Play className="w-6 h-7 text-bg ml-0.5" fill="currentColor" aria-hidden="true" />
                          </div>
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.src}
                        alt={`${project.client} — imagen principal`}
                        className="w-full aspect-video object-cover rounded-xl"
                        loading="eager"
                      />
                    )}
                  </button>
                ))}

                {project.media.length > 1 && (
                  <div className="grid grid-cols-3 gap-2 md:gap-3" role="list" aria-label="Galería de imágenes">
                    {project.media.slice(1, 4).map((item, i) => (
                      <button
                        key={i}
                        onClick={() => setViewer(i + 1)}
                        className="relative aspect-video rounded-lg overflow-hidden cursor-pointer group focus-visible:outline-2 focus-visible:outline-accent"
                        role="listitem"
                        aria-label={`Ver imagen ${i + 2} de ${project.media.length}`}
                      >
                        {item.type === 'video' ? (
                          <>
                            <video
                              src={item.src}
                              className="w-full h-full object-cover"
                              autoPlay
                              muted
                              loop
                              playsInline
                              preload="metadata"
                              aria-hidden="true"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-accent/90 flex items-center justify-center">
                                <Play className="w-3.5 h-4 text-bg ml-0.5" fill="currentColor" aria-hidden="true" />
                              </div>
                            </div>
                          </>
                        ) : (
                          <img
                            src={item.src}
                            alt={`${project.client} — imagen ${i + 2}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        )}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                      </button>
                    ))}
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {viewer !== null && (
        <MediaViewer
          media={project.media}
          index={viewer}
          onClose={() => setViewer(null)}
        />
      )}
    </motion.div>
  );
}

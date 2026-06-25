import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '../../data/content';

const featured = projects.slice(0, 4);

export default function FeaturedProjects() {
  const { t } = useTranslation();

  return (
    <section className="section bg-surface">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="page-heading"
        >
          <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] text-text mb-4 text-balance">
            {t('portfolio.title')}
          </h2>
          <p className="text-muted text-base md:text-lg">
            {t('portfolio.subtitle')}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-10 md:mb-12 max-w-5xl mx-auto">
            {featured.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </motion.div>

        <div className="text-center">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-accent hover:text-accent-hover transition-colors duration-300 text-sm tracking-wide group"
          >
            {t('portfolio.view_project')}
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

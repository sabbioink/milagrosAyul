import { useTranslation } from 'react-i18next';
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from '../ui/ProjectCard';
import { projects } from '../../data/content';

const allCategories = [
  { id: 'all', key: 'all' },
  { id: 'fotografia', key: 'fotografia' },
  { id: 'video_edicion', key: 'video' },
  { id: 'eventos', key: 'eventos' },
  { id: 'marcas', key: 'marcas' },
];

export default function CategoryGrid() {
  const { t } = useTranslation();
  const [active, setActive] = useState('all');

  const filtered = useMemo(() => {
    if (active === 'all') return projects;
    if (active === 'fotografia') {
      return projects.filter(
        (p) => p.category === 'fotografia' || p.category === 'fotografia_video'
      );
    }
    return projects.filter((p) => p.category === active);
  }, [active]);

  return (
    <div>
      <div
        className="flex flex-wrap justify-center gap-2 mb-10 md:mb-12"
        role="tablist"
        aria-label="Filtrar por categoría"
      >
        {allCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActive(cat.id)}
            role="tab"
            aria-selected={active === cat.id}
            className={`px-4 md:px-5 py-2 rounded-full text-sm tracking-wide transition-all duration-300 ${
              active === cat.id
                ? 'bg-accent text-bg font-medium shadow-lg shadow-accent/20'
                : 'bg-card text-dim border border-line hover:border-accent/30 hover:text-accent'
            }`}
          >
            {cat.key === 'all' ? t('portfolio.all') : t(`portfolio.categories.${cat.key}`)}
          </button>
        ))}
      </div>

      <div className="max-w-5xl mx-auto">
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}

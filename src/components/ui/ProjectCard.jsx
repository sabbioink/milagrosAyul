import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const [loaded, setLoaded] = useState(false);
  const isVideo = project.type === 'video';

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link
        to={`/portfolio/${project.slug}`}
        className="group block relative overflow-hidden rounded-xl bg-card will-change-transform"
        style={{ aspectRatio: '4/3' }}
        aria-label={`Ver proyecto: ${project.client}`}
      >
        {!loaded && (
          <div className="absolute inset-0 bg-card animate-pulse" />
        )}

        {isVideo ? (
          <video
            src={project.cover}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.03] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={project.thumbnail || undefined}
            onCanPlay={() => setLoaded(true)}
            aria-hidden="true"
          />
        ) : (
          <img
            src={project.cover}
            alt={project.client}
            className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-[1.03] ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
            loading="lazy"
            onLoad={() => setLoaded(true)}
          />
        )}

        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-accent/90 flex items-center justify-center transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-black/30">
              <Play className="w-6 h-6 text-bg ml-0.5" fill="currentColor" />
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="text-white font-semibold text-lg mb-0.5">{project.client}</h3>
            {project.clientHandle && (
              <p className="text-white/50 text-sm">{project.clientHandle}</p>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

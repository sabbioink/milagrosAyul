import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function MediaViewer({ media, index, onClose }) {
  const [current, setCurrent] = useState(index);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % media.length);
  }, [media.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + media.length) % media.length);
  }, [media.length]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, next, prev]);

  const item = media[current];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Visor multimedia"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 md:top-6 md:right-6 z-10 text-white/50 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
        aria-label="Cerrar visor"
      >
        <X className="w-6 h-6 md:w-8 h-8" />
      </button>

      {media.length > 1 && (
        <>
          <button
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            className="absolute left-2 md:left-6 z-10 text-white/50 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-8 h-8 md:w-10 md:h-10" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            className="absolute right-2 md:right-6 z-10 text-white/50 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/10"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-8 h-8 md:w-10 md:h-10" />
          </button>
        </>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="max-w-[92vw] max-h-[90vh] flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {item?.type === 'video' ? (
            <video
              src={item.src}
              className="max-w-full max-h-[90vh] rounded-lg"
              controls
              autoPlay
              loop
              playsInline
            />
          ) : (
            <img
              src={item.src}
              alt=""
              className="max-w-full max-h-[90vh] object-contain rounded-lg"
              draggable={false}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {media.length > 1 && (
        <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {media.map((_, i) => (
            <button
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setCurrent(i);
              }}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? 'w-6 h-2 bg-accent'
                  : 'w-2 h-2 bg-white/30 hover:bg-white/60'
              }`}
              aria-label={`Ir a elemento ${i + 1}`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

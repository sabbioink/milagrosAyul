import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import * as Icons from 'lucide-react';

const iconMap = {
  Camera: Icons.Camera,
  Clapperboard: Icons.Clapperboard,
  Video: Icons.Video,
  Calendar: Icons.Calendar,
  Briefcase: Icons.Briefcase,
  PenTool: Icons.PenTool,
  Edit: Icons.Edit,
  Users: Icons.Users,
  Image: Icons.Image,
  Smartphone: Icons.Smartphone,
};

export default function ServiceCard({ service, icon, index }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const IconComponent = iconMap[icon] || Icons.HelpCircle;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="group p-6 md:p-8 rounded-xl bg-card border border-line hover:border-accent/25 transition-all duration-500 h-full text-center">
        <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-5 mx-auto group-hover:bg-accent/20 transition-colors duration-500">
          <IconComponent className="w-5 h-5 text-accent" aria-hidden="true" />
        </div>
        <h3 className="text-text font-semibold text-lg mb-3">
          {service.title}
        </h3>
        <p className="text-muted text-sm leading-relaxed">
          {service.description}
        </p>
      </div>
    </motion.div>
  );
}

import { useTranslation } from 'react-i18next';
import { Mail, Heart } from 'lucide-react';
import { personalInfo } from '../../data/content';

function InstagramIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface" role="contentinfo">
      <div className="container py-10 md:py-16 text-center">
        <div className="max-w-md mx-auto">
          <p className="font-display text-xl text-text mb-1">{personalInfo.name}</p>
          <p className="text-dim text-sm mb-6">{t('footer.tagline')}</p>

          <nav aria-label="Redes sociales" className="flex items-center justify-center gap-6 mb-8">
            <a
              href={personalInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-dim hover:text-accent transition-colors duration-300"
              aria-label={`Instagram de ${personalInfo.name}`}
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-dim hover:text-accent transition-colors duration-300"
              aria-label={`Email de ${personalInfo.name}`}
            >
              <Mail className="w-5 h-5" />
            </a>
          </nav>
        </div>

        <div className="pt-8 border-t border-line">
          <p className="text-dim text-xs">
            &copy; {year} {personalInfo.name}. {t('footer.rights')}
          </p>
          <p className="text-dim/50 text-xs mt-2 flex items-center justify-center gap-1">
            {t('footer.made')} <Heart className="w-3 h-3 text-accent" fill="currentColor" aria-hidden="true" />
          </p>
        </div>
      </div>
    </footer>
  );
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Mail, Phone } from 'lucide-react';
import ContactForm from '../components/contact/ContactForm';
import { personalInfo } from '../data/content';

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

const contactItems = [
  {
    icon: Mail, label: 'Email', value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
  },
  {
    icon: Phone, label: 'Teléfono', value: personalInfo.phone,
    href: `https://wa.me/5491154839614`,
  },
  {
    icon: InstagramIcon, label: 'Instagram', value: personalInfo.instagramHandle,
    href: personalInfo.instagram,
  },
];

export default function Contact() {
  const { t } = useTranslation();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Helmet>
        <title>Contacto — Milagros Ayul</title>
        <meta
          name="description"
          content="Contactate con Milagros Ayul para proyectos audiovisuales, fotografía y contenido para marcas."
        />
      </Helmet>

      <section className="section section-header min-h-screen-safe">
        <div className="container">
          <div className="page-heading">
            <h1 className="font-display text-[clamp(2rem,5vw,3.75rem)] text-text mb-4 text-balance">
              {t('contact.title')}
            </h1>
            <p className="text-muted text-base md:text-lg">
              {t('contact.description')}
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <ContactForm />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col items-center lg:items-start justify-center gap-8 pt-4 lg:pt-0"
              >
                {contactItems.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-4 group"
                    aria-label={`${item.label}: ${item.value}`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-card border border-line group-hover:border-accent/30 flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                      <item.icon className="w-5 h-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-dim text-xs tracking-wide uppercase mb-0.5">
                        {item.label}
                      </p>
                      <p className="text-text group-hover:text-accent transition-colors duration-300 truncate">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

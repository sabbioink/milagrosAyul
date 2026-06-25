import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import FeaturedProjects from '../components/home/FeaturedProjects';

export default function Home() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Helmet>
        <title>Milagros Ayul — Comunicadora Audiovisual</title>
        <meta
          name="description"
          content="Portfolio profesional de Milagros Ayul, Lic. en Comunicación Audiovisual especializada en fotografía, filmmaking, community management y creación de contenido."
        />
        <meta property="og:title" content="Milagros Ayul — Lic. en Comunicación Audiovisual" />
        <meta
          property="og:description"
          content="Portfolio profesional de Milagros Ayul, Lic. en Comunicación Audiovisual."
        />
      </Helmet>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: 'Milagros Ayul',
            jobTitle: 'Lic. en Comunicaci\u00f3n Audiovisual',
            email: 'milagrosayulph@gmail.com',
            telephone: '+54 11 5483-9614',
            url: 'https://milagrosayul.com',
            sameAs: ['https://www.instagram.com/miliayul_ph'],
          }),
        }}
      />
      <Hero />
      <FeaturedProjects />
    </motion.div>
  );
}

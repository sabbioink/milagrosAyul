import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  return (
    <>
      <a
        href="#main-content"
        className="fixed -top-full left-4 z-[60] px-6 py-3 bg-accent text-bg text-sm font-medium rounded-b-lg transition-all duration-300 focus-visible:top-0"
      >
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

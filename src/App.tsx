import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation, Link } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageLoader } from './components/PageLoader';
import { Home } from './pages/Home';
import { Workshops } from './pages/Workshops';
import { Tutoring } from './pages/Tutoring';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const attemptScroll = () => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };
      if (!attemptScroll()) {
        const timer = window.setTimeout(attemptScroll, 80);
        return () => window.clearTimeout(timer);
      }
      return;
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function NotFoundPage() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-[#F4F1EC] px-5 py-24 text-center text-[#0B0B0B]">
      <p className="font-mono-label text-xs text-[#B52F32]">404 / Page Not Found</p>
      <h1 className="font-display mt-3 text-4xl font-extrabold tracking-tight sm:text-6xl">
        This page isn&apos;t built yet.
      </h1>
      <Link
        to="/"
        className="font-mono-label mt-8 bg-[#0B0B0B] px-6 py-4 text-xs text-[#F4F1EC] hover:bg-[#B52F32]"
      >
        Return to VINURA Home
      </Link>
    </section>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <PageLoader />
        <div className="vinura-grain" aria-hidden="true" />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main id="main-content" className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/workshops" element={<Workshops />} />
              <Route path="/tutoring" element={<Tutoring />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;

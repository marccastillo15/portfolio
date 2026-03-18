import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect, useState } from 'react';
export default function App() {
  const [navbarVisible, setNavbarVisible] = useState(true);

  useEffect(() => {
    AOS.init();

    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setNavbarVisible(false);
      } else {
        setNavbarVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-vh-100" style={{ background: "linear-gradient(to bottom, #F5DEB3 0%, #5F9EA0 50%, #8A2BE2 75%, #ffffff 100%)" }}>
      <div className={navbarVisible ? 'navbar-visible' : 'navbar-hidden'}>
        <Navbar />
      </div>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Contact />

      <footer className="py-4" style={{ backgroundColor: "rgba(255,255,255,0.95)" }}>
        <div className="container-fluid text-center text-muted">
          <small>© 2026 SN Portfolio. Built with React, TypeScript, and Bootstrap.</small>
        </div>
      </footer>
    </div>
  );
}

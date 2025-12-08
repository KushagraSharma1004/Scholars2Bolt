import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import Facilities from './components/Facilities';
import Admissions from './components/Admissions';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import Footer from './components/Footer';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Navigation scrolled={scrolled} />
      <Hero />
      <Features />
      <Facilities />
      <Admissions />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;

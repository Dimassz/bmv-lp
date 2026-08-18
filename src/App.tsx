import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';

import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import Hero from './components/Hero';
import DidYouKnow from './components/DidYouKnow';
import WhyChooseUs from './components/WhyChooseUs';
import Highlights from './components/Highlights';
import Partners from './components/Partners';
import Sektors from './components/Sektors';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import DownloadableResources from './components/DownloadableResources';
import DocumentationGallery from './components/DocumentationGallery';
import Team from './components/Team';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import NotFound from './pages/NotFound';

function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="w-full overflow-x-hidden">
        <Hero />
        <DidYouKnow />
        <WhyChooseUs />
        <Highlights />
        <Partners />
        <Sektors />
        <Services />
        <HowItWorks />
        <DownloadableResources />
        <DocumentationGallery />
        <Team />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-slate-900 selection:bg-gold-light selection:text-gold-hover">
        <CustomCursor />
        <FloatingWhatsApp />
        
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

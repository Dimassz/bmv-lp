import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tentang', href: '#tentang' },
    { name: 'Layanan', href: '#layanan' },
    { name: 'Sektor', href: '#sektor' },
    { name: 'Unduhan', href: '#unduhan' },
    { name: 'Proses', href: '#proses' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm py-4'
          : 'bg-transparent py-6'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Left Logo Container */}
        <div className="w-[320px] flex items-center">
          <a href="#" className="flex items-center gap-3">
            <img
              src="/images/logo-navbar-bina-mitra-visitama.avif"
              alt="PT Bina Mitra Visitama"
              className="h-10 sm:h-11 w-auto object-contain"
            />
            <span className={`font-extrabold tracking-wide text-xs sm:text-[13px] font-outfit uppercase hidden sm:inline-block leading-none transition-colors duration-300 ${
              isScrolled ? 'text-navy-dark' : 'text-white'
            }`}>
              PT Bina Mitra Visitama
            </span>
          </a>
        </div>

        {/* Desktop Menu - Mathematically Centered */}
        <div className="hidden md:flex flex-1 justify-center items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isScrolled ? 'text-slate-600 hover:text-gold-primary' : 'text-white/90 hover:text-[#C5A028]'
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right CTA Button Container */}
        <div className="hidden md:flex w-60 justify-end items-center">
          <a
            href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20sertifikasi%20(Halal,%20HACCP,%20SLHS,%20ISO,%20TKDN,%20SNI,%20BPOM)."
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-gold-primary hover:bg-gold-hover text-white text-sm font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
          >
            Konsultasi Gratis
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden p-2 transition-colors ${
            isScrolled ? 'text-slate-700 hover:text-gold-primary' : 'text-white hover:text-[#C5A028]'
          }`}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl px-6 py-6 flex flex-col gap-4 animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-base font-semibold text-slate-700 hover:text-gold-primary transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20sertifikasi%20(Halal,%20HACCP,%20SLHS,%20ISO,%20TKDN,%20SNI,%20BPOM)."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="w-full text-center px-6 py-3 bg-gold-primary hover:bg-gold-hover text-white font-semibold rounded-full shadow-md transition-all mt-2"
          >
            Konsultasi Gratis
          </a>
        </div>
      )}
    </nav>
  );
}

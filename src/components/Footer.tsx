import { MapPin, Award } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-0 bg-navy-dark bg-batik-dark pt-16 pb-8 overflow-hidden text-slate-400">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        
        {/* Company Info */}
        <div className="flex flex-col gap-4">
          <img
            src="/images/logo-bina-mitra-visitama.avif"
            alt="PT Bina Mitra Visitama"
            className="h-10 w-auto object-contain self-start"
          />
          <p className="text-xs md:text-sm text-slate-400 font-light leading-relaxed mt-2">
            <strong>PT Bina Mitra Visitama</strong> adalah perusahaan konsultan pendampingan sertifikasi dan implementasi sistem jaminan produk Halal BPJPH, keamanan pangan (HACCP), serta Sertifikat Laik Higiene Sanitasi (SLHS) tepercaya di Indonesia.
          </p>

          {/* Social Media Buttons */}
          <div className="flex items-center gap-2.5 mt-2">
            <a
              href="https://www.tiktok.com/@binamitravisitama"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok @binamitravisitama"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-gold-primary hover:bg-gold-primary text-white flex items-center justify-center transition-all duration-300 shadow-sm"
            >
              <i className="fa-brands fa-tiktok text-sm"></i>
            </a>
            <a
              href="https://www.instagram.com/binamitravisitama/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @binamitravisitama"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-gold-primary hover:bg-gold-primary text-white flex items-center justify-center transition-all duration-300 shadow-sm"
            >
              <i className="fa-brands fa-instagram text-sm"></i>
            </a>
            <a
              href="https://www.facebook.com/people/Bina-Mitra-Visitama/61590629010426/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Bina Mitra Visitama"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-gold-primary hover:bg-gold-primary text-white flex items-center justify-center transition-all duration-300 shadow-sm"
            >
              <i className="fa-brands fa-facebook text-sm"></i>
            </a>
            <a
              href="https://wa.me/6287748534671"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-gold-primary hover:bg-gold-primary text-white flex items-center justify-center transition-all duration-300 shadow-sm"
            >
              <i className="fa-brands fa-whatsapp text-sm"></i>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 tracking-wider uppercase">Layanan Kami</h4>
          <ul className="space-y-2 text-xs md:text-sm font-light">
            <li><a href="#layanan" className="hover:text-gold-primary transition-colors">Pendampingan Halal BPJPH</a></li>
            <li><a href="#layanan" className="hover:text-gold-primary transition-colors">Sertifikasi HACCP</a></li>
            <li><a href="#layanan" className="hover:text-gold-primary transition-colors">Sertifikasi SLHS</a></li>
            <li><a href="#layanan" className="hover:text-gold-primary transition-colors">Registrasi Izin BPOM</a></li>
            <li><a href="#layanan" className="hover:text-gold-primary transition-colors">Pelatihan Higiene & GMP</a></li>
          </ul>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 tracking-wider uppercase">Perusahaan</h4>
          <ul className="space-y-2 text-xs md:text-sm font-light">
            <li><a href="#tentang" className="hover:text-gold-primary transition-colors">Tentang Kami</a></li>
            <li><a href="#sektor" className="hover:text-gold-primary transition-colors">Sektor Layanan</a></li>
            <li><a href="#proses" className="hover:text-gold-primary transition-colors">Alur Proses Kerja</a></li>
            <li><a href="#faq" className="hover:text-gold-primary transition-colors">FAQ & Bantuan</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-white font-bold text-sm mb-4 tracking-wider uppercase">Kontak Utama</h4>
          <ul className="space-y-3 text-xs md:text-sm font-light">
            <li className="flex items-start gap-2.5">
              <MapPin size={16} className="text-gold-primary flex-shrink-0 mt-1" />
              <span>Jl. Cempaka 1 No 18, Rengas, Ciputat Timur, Tangerang Selatan</span>
            </li>
            <li className="flex items-center gap-2.5">
              <i className="fa-brands fa-whatsapp text-white text-base w-4 text-center shrink-0"></i>
              <a href="https://wa.me/6287748534671" className="hover:text-gold-primary transition-colors">+62 877-4853-4671</a>
            </li>
            <li className="flex items-center gap-2.5">
              <i className="fa-regular fa-envelope text-white text-sm w-4 text-center shrink-0"></i>
              <a href="mailto:binamitravisitama@gmail.com" className="hover:text-gold-primary transition-colors">binamitravisitama@gmail.com</a>
            </li>
            <li className="flex items-center gap-2.5">
              <i className="fa-brands fa-facebook text-white text-base w-4 text-center shrink-0"></i>
              <a href="https://www.facebook.com/people/Bina-Mitra-Visitama/61590629010426/" target="_blank" rel="noopener noreferrer" className="hover:text-gold-primary transition-colors">Bina Mitra Visitama</a>
            </li>
            <li className="flex items-center gap-2.5">
              <i className="fa-brands fa-instagram text-white text-base w-4 text-center shrink-0"></i>
              <a href="https://www.instagram.com/binamitravisitama/" target="_blank" rel="noopener noreferrer" className="hover:text-gold-primary transition-colors">@binamitravisitama</a>
            </li>
            <li className="flex items-center gap-2.5">
              <i className="fa-brands fa-tiktok text-white text-base w-4 text-center shrink-0"></i>
              <a href="https://www.tiktok.com/@binamitravisitama" target="_blank" rel="noopener noreferrer" className="hover:text-gold-primary transition-colors">@binamitravisitama</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6 border-t border-navy-medium pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <p>&copy; {new Date().getFullYear()} PT Bina Mitra Visitama. All rights reserved.</p>
        <div className="flex items-center gap-2 text-slate-400">
          <Award size={14} className="text-gold-primary" />
          <span>Fokus Mutu & Regulasi Nasional</span>
        </div>
      </div>
    </footer>
  );
}

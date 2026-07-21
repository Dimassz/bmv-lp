import { motion } from 'framer-motion';
import { Home, SearchX, ShieldAlert, Sparkles, MessageCircle, FileText } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="h-screen w-screen bg-navy-dark bg-batik-dark text-white flex flex-col justify-between relative overflow-hidden selection:bg-gold-light selection:text-gold-hover font-sans">
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-primary/10 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full blur-[100px] pointer-events-none z-0" />

      {/* Header Logo */}
      <header className="relative z-10 max-w-6xl mx-auto px-6 pt-6 pb-2 w-full flex items-center justify-between shrink-0">
        <a href="/" className="flex items-center gap-3 group">
          <img
            src="/images/logo-navbar-bina-mitra-visitama.avif"
            alt="PT Bina Mitra Visitama"
            className="h-8 sm:h-9 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-extrabold tracking-wide text-xs sm:text-sm font-outfit uppercase text-white">
            PT Bina Mitra Visitama
          </span>
        </a>

        <a
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-gold-primary transition-colors py-1.5 px-3.5 rounded-full border border-white/10 hover:border-gold-primary/40 bg-white/5 backdrop-blur-sm"
        >
          <Home size={14} />
          <span>Beranda</span>
        </a>
      </header>

      {/* Main Content - Centered */}
      <main className="relative z-10 max-w-3xl mx-auto px-6 py-2 flex-1 flex flex-col items-center justify-center text-center overflow-hidden">
        
        {/* Animated Graphic 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-3 shrink-0"
        >
          <h1 className="text-7xl sm:text-8xl md:text-[9.5rem] font-black font-outfit tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-200 to-white/10 select-none opacity-25">
            404
          </h1>

          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-navy-medium border border-gold-primary/40 flex items-center justify-center shadow-[0_0_30px_rgba(197,160,40,0.25)] backdrop-blur-md"
            >
              <SearchX className="w-8 h-8 sm:w-10 sm:h-10 text-[#C5A028]" />
            </motion.div>
          </div>
        </motion.div>

        {/* Text Information */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="max-w-xl shrink-0"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A028]/15 border border-[#C5A028]/30 text-[#C5A028] text-[11px] font-bold tracking-widest uppercase mb-3 font-outfit">
            <ShieldAlert size={13} />
            Halaman Tidak Ditemukan
          </div>

          <h2 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight font-outfit leading-snug mb-2">
            Oops! Alamat URL Yang Anda Cari Tidak Ada
          </h2>

          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-light mb-6">
            Halaman yang Anda tuju mungkin telah dipindahkan, dihapus, atau alamat URL kurang tepat. Anda dapat kembali ke beranda atau menghubungi konsultan kami.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
            <a
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-gold-primary to-gold-hover text-white font-bold text-xs rounded-full shadow-lg shadow-gold-primary/25 hover:shadow-xl hover:shadow-gold-primary/40 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <Home size={15} />
              Kembali ke Beranda
            </a>

            <a
              href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20mengalami%20kendala%20saat%20mengakses%20halaman%20website."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs rounded-full backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <MessageCircle size={15} className="text-emerald-400" />
              Bantuan WhatsApp
            </a>
          </div>
        </motion.div>

        {/* Compact Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="w-full max-w-lg p-4 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-left shrink-0"
        >
          <p className="text-[11px] font-bold text-[#C5A028] uppercase tracking-wider mb-2 flex items-center gap-1.5 font-outfit">
            <Sparkles size={13} />
            Tautan Cepat Populer:
          </p>

          <div className="grid grid-cols-2 gap-1.5 text-xs font-medium text-slate-300">
            <a href="/#layanan" className="p-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors flex items-center gap-2 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A028] shrink-0"></span>
              Sertifikasi Halal & HACCP
            </a>
            <a href="/#unduhan" className="p-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors flex items-center gap-2 truncate">
              <FileText size={13} className="text-[#C5A028] shrink-0" />
              Unduh Checklist Audit
            </a>
            <a href="/#proses" className="p-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors flex items-center gap-2 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A028] shrink-0"></span>
              Alur Proses Kerja
            </a>
            <a href="/#faq" className="p-2 rounded-lg hover:bg-white/10 hover:text-white transition-colors flex items-center gap-2 truncate">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C5A028] shrink-0"></span>
              Pertanyaan Umum (FAQ)
            </a>
          </div>
        </motion.div>

      </main>

      {/* Compact Footer */}
      <footer className="relative z-10 py-3 border-t border-white/10 text-center text-[11px] text-slate-400 shrink-0">
        <p>&copy; {new Date().getFullYear()} PT Bina Mitra Visitama. All rights reserved.</p>
      </footer>

    </div>
  );
}

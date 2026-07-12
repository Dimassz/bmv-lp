import { motion } from 'framer-motion';

export default function FloatingWhatsApp() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 group"
    >
      {/* Tooltip Label */}
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out whitespace-nowrap bg-white text-slate-800 text-xs font-semibold px-0 group-hover:px-4 py-2 rounded-full shadow-md border border-slate-100 flex items-center gap-1.5 pointer-events-none select-none">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
        Hubungi Konsultan Kami
      </span>

      {/* Button */}
      <a
        href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20sertifikasi%20(Halal,%20HACCP,%20SLHS,%20ISO,%20TKDN,%20SNI,%20BPOM)."
        target="_blank"
        rel="noopener noreferrer"
        className="relative w-14 h-14 rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-500/30 hover:scale-110 transition-transform duration-300 active:scale-95"
      >
        {/* Glow Ring Effect */}
        <span className="absolute -inset-1.5 rounded-full bg-emerald-500/20 animate-pulse -z-10"></span>
        
        <i className="fa-brands fa-whatsapp text-2xl"></i>
      </a>
    </motion.div>
  );
}

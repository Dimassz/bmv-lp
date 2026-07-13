import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {


  return (
    <section className="relative h-screen flex items-center pt-32 pb-24 bg-[#071E49] z-10 w-full border-b border-slate-900 shadow-[0_12px_40px_-15px_rgba(7,30,73,0.3)] overflow-hidden">
      
      {/* Hero Background Image with rich dark overlays matching the reference */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none">
        <img 
          src="/images/background-hero.avif" 
          alt="Hero Background" 
          className="w-full h-full object-cover object-center opacity-80 transform scale-105"
        />
        {/* Dark blue gradient overlay for premium depth & text contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071E49]/85 via-[#071E49]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071E49]/70 via-transparent to-transparent" />
      </div>

      {/* Subtle brand motif */}
      <div className="absolute inset-0 bg-batik-dark opacity-30 pointer-events-none z-0" />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 xl:px-24 w-full relative z-10">
        <div className="max-w-4xl">
          
          {/* Tagline */}
          <div className="flex items-center gap-2 mb-6">
            <span className="w-8 h-[2px] bg-[#C5A028]"></span>
            <span className="text-base sm:text-lg md:text-xl font-extrabold tracking-[0.18em] text-[#C5A028] uppercase font-outfit">PT BINA MITRA VISITAMA</span>
          </div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] as any }}
            className="text-4xl sm:text-5xl md:text-6.5xl font-extrabold tracking-tight text-white leading-[1.15] font-outfit"
          >
            Your Trusted Partner <br />
            In <span className="text-[#C5A028] font-serif italic font-normal">Certification Success</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] as any }}
            className="mt-6 text-sm md:text-base text-slate-300 max-w-2xl leading-relaxed font-light"
          >
            Membantu perusahaan memenuhi standar nasional dan internasional melalui layanan konsultasi, pelatihan, dan pendampingan sertifikasi yang profesional, efektif, dan terpercaya.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
            className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto z-20"
          >
            <a
              href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20sertifikasi%20(Halal,%20HACCP,%20SLHS,%20ISO,%20TKDN,%20SNI,%20BPOM)."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C5A028] hover:bg-[#AA7C11] text-white font-semibold rounded-full shadow-lg shadow-[#C5A028]/25 transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Konsultasi Layanan
              <ArrowRight size={18} />
            </a>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdtyqvbVyaXM9xtb0DL-sRXKxb3sjRPHIfrhAjSGZ8kUMTQ-w/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-full backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Request Order
            </a>
            
            <a
              href="#layanan"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-white/80 hover:text-white font-semibold transition-all duration-300"
            >
              Lihat Layanan &rarr;
            </a>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

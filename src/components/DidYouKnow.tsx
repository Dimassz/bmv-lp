import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

export default function DidYouKnow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-16 sm:py-20 md:py-24 bg-gold-light bg-batik rounded-t-[32px] sm:rounded-t-[40px] md:rounded-t-[48px] rounded-b-[32px] sm:rounded-b-[40px] md:rounded-b-[48px] relative z-20 shadow-xl border-t border-slate-100/50 overflow-hidden">

      {/* Floating decorative cartoon accents — background watermarks (large screens only) */}
      <motion.img
        src="/images/cartoon.avif"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={isInView ? { opacity: 0.06, y: 0, scale: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.4 }}
        className="absolute -left-10 bottom-0 w-[420px] h-auto pointer-events-none select-none hidden 2xl:block z-0"
      />
      <motion.img
        src="/images/cartoon.avif"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 30, scale: 0.9 }}
        animate={isInView ? { opacity: 0.04, y: 0, scale: 1 } : {}}
        transition={{ duration: 1.2, delay: 0.6 }}
        className="absolute -right-6 top-6 w-[320px] h-auto pointer-events-none select-none hidden 2xl:block z-0 -scale-x-100"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">

        {/* Card wrapper — slides up with scale */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_50px_rgba(7,30,73,0.12),0_2px_8px_rgba(7,30,73,0.06)] border border-slate-100"
        >

          {/* ===== TOP SECTION: Problem Statement with Cartoon ===== */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white p-6 sm:p-8 md:p-10 lg:p-12"
          >
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">

              {/* Cartoon illustration — left side */}
              <motion.div
                initial={{ opacity: 0, scale: 0.7, rotate: -5 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.9, delay: 0.5, type: "spring", stiffness: 120 }}
                className="flex-shrink-0 relative"
              >
                {/* Glow behind */}
                <div className="absolute inset-0 bg-[#C5A028]/10 rounded-full blur-2xl scale-125" />
                <motion.img
                  src="/images/cartoon.avif"
                  alt="Curiosity illustration"
                  animate={isInView ? { y: [0, -6, 0] } : {}}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative z-10 w-32 sm:w-40 md:w-44 lg:w-52 h-auto drop-shadow-xl"
                />
              </motion.div>

              {/* Text content — right side */}
              <div className="flex flex-col justify-center text-center md:text-left">
                {/* Label */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 }}
                  className="flex items-center gap-2.5 mb-4 sm:mb-5 justify-center md:justify-start"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gold-primary/15 flex items-center justify-center">
                    <Sparkles size={14} className="text-[#C5A028] animate-pulse sm:hidden" />
                    <Sparkles size={16} className="text-[#C5A028] animate-pulse hidden sm:block" />
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold tracking-[0.2em] sm:tracking-[0.25em] text-[#C5A028] uppercase font-outfit">Tahukah Anda?</span>
                </motion.div>

                {/* Statement */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="text-navy-dark text-sm sm:text-base md:text-lg lg:text-xl font-outfit font-medium leading-[1.7] tracking-tight"
                >
                  Banyak perusahaan mengalami <span className="text-red-500 font-semibold">keterlambatan</span> bahkan <span className="text-red-500 font-semibold">kegagalan</span> memperoleh sertifikasi — bukan karena produknya tidak memenuhi standar, tetapi karena{' '}
                  <span className="underline decoration-[#C5A028]/40 decoration-2 underline-offset-4">kesalahan dalam sistem, dokumentasi, dan implementasi.</span>
                </motion.p>
              </div>
            </div>
          </motion.div>

          {/* ===== BOTTOM SECTION: Commitment / Solution ===== */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-navy-dark p-6 sm:p-8 md:p-10 lg:p-12 relative overflow-hidden"
          >
            {/* Decorative circle glow */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#C5A028]/10 blur-3xl pointer-events-none"
            />
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 0.6 } : {}}
              transition={{ duration: 1.4, delay: 1, ease: "easeOut" }}
              className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#C5A028]/5 blur-2xl pointer-events-none"
            />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10">
              {/* Left: text */}
              <div className="flex-1 text-center md:text-left">
                {/* Icon + Label */}
                <div className="flex items-center gap-3 mb-4 justify-center md:justify-start">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                    animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.7, type: "spring", stiffness: 200 }}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#C5A028]/15 flex items-center justify-center"
                  >
                    <ShieldCheck size={18} className="text-[#C5A028] sm:hidden" />
                    <ShieldCheck size={20} className="text-[#C5A028] hidden sm:block" />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.8 }}
                    className="text-white/70 text-xs sm:text-sm font-extrabold tracking-[0.2em] sm:tracking-[0.25em] uppercase font-outfit"
                  >
                    Komitmen Kami
                  </motion.p>
                </div>

                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-black leading-snug tracking-tight font-outfit"
                >
                  Kami memastikan hal itu{' '}
                  <span className="text-[#C5A028]">tidak terjadi</span>{' '}
                  pada bisnis Anda.
                </motion.p>
              </div>

              {/* Right: CTA buttons */}
              <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row items-stretch gap-3 flex-shrink-0">
                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1.1 }}
                  href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20sertifikasi%20(Halal,%20HACCP,%20SLHS,%20ISO,%20TKDN,%20SNI,%20BPOM)."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C5A028] hover:bg-[#AA7C11] text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase rounded-full transition-all duration-300 transform hover:-translate-y-0.5 shadow-md shadow-[#C5A028]/10 text-center whitespace-nowrap"
                >
                  Konsultasi Gratis
                  <ArrowRight size={14} />
                </motion.a>

                <motion.a
                  initial={{ opacity: 0, y: 10 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1.2 }}
                  href="https://docs.google.com/forms/d/e/1FAIpQLSdtyqvbVyaXM9xtb0DL-sRXKxb3sjRPHIfrhAjSGZ8kUMTQ-w/viewform?usp=header"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/20 hover:border-[#C5A028]/50 text-white/80 hover:text-white text-[10px] sm:text-xs font-bold tracking-wider uppercase rounded-full bg-white/5 backdrop-blur-sm transition-all duration-300 transform hover:-translate-y-0.5 text-center whitespace-nowrap"
                >
                  Request Order
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

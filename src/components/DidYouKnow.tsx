import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function DidYouKnow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="py-24 bg-gold-light bg-batik rounded-t-[40px] md:rounded-t-[48px] rounded-b-[40px] md:rounded-b-[48px] relative z-20 shadow-xl border-t border-slate-100/50 overflow-hidden">

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Card wrapper — slides up with scale */}
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.97 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 md:grid-cols-5 gap-0 rounded-2xl overflow-hidden shadow-[0_12px_50px_rgba(7,30,73,0.12),0_2px_8px_rgba(7,30,73,0.06)] border border-slate-100"
        >
          {/* Left — Problem Statement */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-3 bg-white p-8 sm:p-10 md:p-12 flex flex-col justify-center"
          >
            {/* Label */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-2.5 mb-5"
            >
              <div className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center">
                <AlertTriangle size={14} className="text-red-400" />
              </div>
              <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase font-outfit">Tahukah Anda?</span>
            </motion.div>

            {/* Statement */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-navy-dark text-base sm:text-lg md:text-xl font-outfit font-medium leading-[1.7] tracking-tight"
            >
              Banyak perusahaan mengalami <span className="text-red-400 font-semibold">keterlambatan</span> bahkan <span className="text-red-400 font-semibold">kegagalan</span> memperoleh sertifikasi — bukan karena produknya tidak memenuhi standar, tetapi karena{' '}
              <span className="underline decoration-[#C5A028]/40 decoration-2 underline-offset-4">kesalahan dalam sistem, dokumentasi, dan implementasi.</span>
            </motion.p>
          </motion.div>

          {/* Right — Commitment / Solution */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-2 bg-navy-dark p-8 sm:p-10 md:p-12 flex flex-col justify-center relative overflow-hidden"
          >
            {/* Decorative circle glow */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#C5A028]/10 blur-3xl pointer-events-none"
            />

            <div className="relative z-10">
              {/* Icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotate: -15 }}
                animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.7, type: "spring", stiffness: 200 }}
                className="w-10 h-10 rounded-xl bg-[#C5A028]/15 flex items-center justify-center mb-5"
              >
                <ShieldCheck size={20} className="text-[#C5A028]" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="text-white/50 text-[10px] font-bold tracking-[0.2em] uppercase mb-3 font-outfit"
              >
                Komitmen Kami
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="text-white text-lg sm:text-xl md:text-2xl font-extrabold leading-snug tracking-tight font-outfit"
              >
                Kami memastikan hal itu{' '}
                <span className="text-[#C5A028]">tidak terjadi</span>{' '}
                pada bisnis Anda.
              </motion.p>

              <motion.a
                initial={{ opacity: 0, x: -10 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 1.1 }}
                href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20sertifikasi%20(Halal,%20HACCP,%20SLHS,%20ISO,%20TKDN,%20SNI,%20BPOM)."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 text-[#C5A028] text-xs font-bold tracking-wider uppercase hover:gap-3 transition-all duration-300 group font-outfit"
              >
                Konsultasi Gratis
                <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

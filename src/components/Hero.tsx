import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const headlineWords = "Sertifikasi Halal, HACCP & SLHS untuk SPPG Nasional".split(" ");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const wordVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as any,
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-32 pb-24 lg:pb-0 bg-white bg-batik z-10 w-full border-b border-slate-200/80 shadow-[0_12px_40px_-15px_rgba(7,30,73,0.12)]">
      
      {/* Light decorative elements on sides */}
      <img src="/images/decoration-1.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-25 pointer-events-none select-none z-0" />
      <img src="/images/decoration-2.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-25 pointer-events-none select-none z-0" />

      <div className="max-w-[1600px] mx-auto px-6 md:px-12 xl:px-24 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Text & CTA */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left pb-0 lg:py-12">
            {/* Tagline */}
            <div className="flex items-center gap-2 mb-6 justify-center lg:justify-start">
              <span className="w-8 h-[2px] bg-[#C5A028]"></span>
              <span className="text-xs font-bold tracking-widest text-[#C5A028] uppercase font-outfit">PT BINA MITRA VISITAMA</span>
            </div>

            {/* Headline */}
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-4xl sm:text-5xl md:text-6.5xl font-extrabold tracking-tight text-navy-dark leading-[1.12] font-outfit"
            >
              {headlineWords.map((word, idx) => (
                <motion.span
                  key={idx}
                  variants={wordVariants}
                  className="inline-block mr-[0.25em]"
                >
                  {word === "Halal," || word === "HACCP" || word === "&" || word === "SLHS" ? (
                    <span className="text-[#C5A028] font-serif italic font-normal">
                      {word}
                    </span>
                  ) : (
                    word
                  )}
                </motion.span>
              ))}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] as any }}
              className="mt-6 text-sm md:text-base text-slate-400 max-w-2xl leading-relaxed font-light"
            >
              Partner strategis pendampingan pemenuhan regulasi gizi nasional. Kami memfasilitasi sertifikasi <span className="font-semibold text-navy-dark">Halal BPJPH</span>, sistem mutu keamanan pangan <span className="font-semibold text-navy-dark">HACCP</span>, dan Sertifikat Laik Higiene Sanitasi <span className="font-semibold text-navy-dark">SLHS</span> untuk Satuan Pelayanan Pemenuhan Gizi (SPPG) di seluruh Indonesia.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
              className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto z-20"
            >
              <a
                href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20sertifikasi%20Halal%20HACCP%20SLHS%20untuk%20SPPG."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C5A028] hover:bg-[#AA7C11] text-white font-semibold rounded-full shadow-lg shadow-[#C5A028]/25 transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Konsultasi Layanan
                <ArrowRight size={18} />
              </a>
              
              <a
                href="#sektor"
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border border-slate-200 hover:border-[#C5A028]/50 text-slate-700 hover:text-[#AA7C11] font-semibold rounded-full bg-white transition-all duration-300"
              >
                Pelajari Sektor
              </a>
            </motion.div>
          </div>

          {/* Right Column: Visual Mockup Image (Seamless bottom overlap) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 relative flex items-end justify-center self-end w-full z-20 lg:-mb-14"
          >
            {/* Model Image rendered seamlessly */}
            <img
              src="/images/photo-model-hero.avif"
              alt="Pendampingan SPPG PT Bina Mitra Visitama"
              className="relative z-10 w-full h-auto object-contain select-none pointer-events-none block"
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}

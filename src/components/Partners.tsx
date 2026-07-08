import { motion } from 'framer-motion';

export default function Partners() {
  const partnerLogos = [
    { name: "BPJPH", src: "/images/logo-bpjph.avif" },
    { name: "LPPOM MUI", src: "/images/lppom-logo-black.avif" },
    { name: "SUCOFINDO", src: "/images/Logo_sucofindo.avif" },
    { name: "LPH Hidayatullah", src: "/images/Logo-LPH-Hidayatullah.avif" }
  ];

  return (
    <section id="kemitraan" className="py-16 bg-white bg-batik rounded-t-[40px] md:rounded-t-[48px] rounded-b-[40px] md:rounded-b-[48px] relative z-20 -mt-12 shadow-xl border-t border-slate-100/50 overflow-hidden">
      {/* Side Decoration Elements */}
      <img src="/images/decoration-1.avif" alt="" className="hidden lg:block absolute left-4 top-1/2 -translate-y-1/2 w-32 xl:w-40 opacity-30 pointer-events-none select-none z-0" />
      <img src="/images/decoration-2.avif" alt="" className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 w-32 xl:w-40 opacity-30 pointer-events-none select-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="w-4 h-px bg-slate-300"></span>
            <span className="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Sinergi Lembaga Pemeriksa Halal & Audit</span>
            <span className="w-4 h-px bg-slate-300"></span>
          </div>
        </div>

        {/* Partners Logos Grid */}
        <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20">
          {partnerLogos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-center justify-center w-36 h-20 md:w-44 md:h-24 px-4 bg-white border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:border-gold-primary/20 transition-all duration-300 group"
            >
              <img
                src={logo.src}
                alt={logo.name}
                className="max-w-full max-h-12 md:max-h-16 object-contain filter grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all duration-500"
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

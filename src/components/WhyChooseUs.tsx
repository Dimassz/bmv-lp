import { motion } from 'framer-motion';
import { Shield, Sparkles, UserCheck, LayoutGrid } from 'lucide-react';

export default function WhyChooseUs() {
  const cards = [
    {
      icon: Shield,
      title: "Spesialis 80+ SPPG",
      desc: "Rekam jejak teruji mendampingi puluhan Satuan Pelayanan Pemenuhan Gizi nasional."
    },
    {
      icon: Sparkles,
      title: "Pendampingan End-to-End",
      desc: "Mulai dari gap analysis, penyusunan dokumen, bimbingan tim, hingga audit terbit."
    },
    {
      icon: UserCheck,
      title: "Tenaga Ahli & Konsultan",
      desc: "Tim profesional berpengalaman lebih dari 5 tahun bersertifikasi BNSP resmi."
    },
    {
      icon: LayoutGrid,
      title: "Metodologi Multi-Sektor",
      desc: "Keahlian terintegrasi untuk pangan, hotel, katering, rumah sakit, dan logistik."
    }
  ];

  return (
    <section id="tentang" className="py-24 bg-white bg-batik rounded-t-[40px] md:rounded-t-[48px] rounded-b-[40px] md:rounded-b-[48px] relative z-20 -mt-12 shadow-xl border-t border-slate-100/50 overflow-hidden">
      {/* Scroll Split Gate Transition Overlay */}
      <div className="absolute inset-0 pointer-events-none z-40 flex overflow-hidden">
        <motion.div
          initial={{ x: "0%" }}
          whileInView={{ x: "-100%" }}
          viewport={{ once: true, margin: "-50px 0px" }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
          className="w-1/2 h-full bg-white border-r border-slate-50"
        />
        <motion.div
          initial={{ x: "0%" }}
          whileInView={{ x: "100%" }}
          viewport={{ once: true, margin: "-50px 0px" }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
          className="w-1/2 h-full bg-white border-l border-slate-50"
        />
      </div>
      {/* Side Decoration Elements */}
      <img src="/images/decoration-3.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-30 pointer-events-none select-none z-0" />
      <img src="/images/decoration-1.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-30 pointer-events-none select-none z-0" />

      {/* Decorative Blob */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-gold-primary/5 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Tentang Kami */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-px bg-gold-primary"></span>
              <span className="text-[11px] font-bold tracking-widest text-gold-hover uppercase">Tentang Kami</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-dark tracking-tight mb-6 font-outfit">
              PT Bina Mitra Visitama
            </h2>
            <p className="text-slate-500 text-sm md:text-base font-light leading-relaxed mb-6">
              Kami adalah perusahaan konsultan profesional yang menyediakan layanan pendampingan sertifikasi dan implementasi sistem manajemen keamanan pangan, higiene sanitasi, dan jaminan produk halal terintegrasi.
            </p>
            <p className="text-slate-500 text-sm md:text-base font-light leading-relaxed">
              Dengan berfokus pada regulasi sertifikasi Halal BPJPH, HACCP, dan SLHS (Sertifikat Laik Higiene Sanitasi), kami bertindak sebagai mitra strategis untuk memastikan operasional dapur SPPG dan industri pangan Anda patuh hukum nasional.
            </p>
          </motion.div>

          {/* Right Column: Keunggulan Kompetitif (Why Choose Us) */}
          <div className="lg:col-span-7">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-8 text-center lg:text-left">
              — Keunggulan Utama Kami
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {cards.map((card, index) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.08 }}
                    className="p-6 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:border-gold-primary/20 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gold-light flex items-center justify-center text-gold-primary mb-4">
                      <Icon size={20} />
                    </div>
                    <h4 className="text-base font-bold text-navy-dark mb-2">
                      {card.title}
                    </h4>
                    <p className="text-xs text-slate-500 font-light leading-relaxed">
                      {card.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

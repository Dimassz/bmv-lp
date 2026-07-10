import { motion } from 'framer-motion';
import { Camera, CheckCircle } from 'lucide-react';

export default function DocumentationGallery() {
  const items = [
    {
      src: "/images/dokumentasi-sppg.avif",
      title: "Gap Analysis & Audit Halal-HACCP Dapur",
      desc: "Identifikasi titik kendali kritis (CCP) dapur gizi serta pemeriksaan kesesuaian bahan baku untuk standar Halal."
    },
    {
      src: "/images/dokumentasi-sppg-2.avif",
      title: "Pelatihan Penyelia Halal & Tim HACCP",
      desc: "Pembekalan standar penjaminan produk halal (SJPH) serta bimbingan keamanan pangan HACCP bagi staf SPPG."
    },
    {
      src: "/images/dokumentasi-sppg-3.avif",
      title: "Penyusunan Sistem Dokumen Mutu",
      desc: "Penyusunan manual SJPH serta formulir alur penanganan makanan gizi higienis sesuai regulasi nasional."
    },
    {
      src: "/images/dokumentasi-sppg-4.avif",
      title: "Simulasi Evaluasi Akhir Dapur SPPG",
      desc: "Uji coba dan pengecekan final kepatuhan dapur SPPG sebelum menghadapi proses audit eksternal LPH & BPJPH."
    }
  ];

  return (
    <section id="galeri" className="relative z-20 py-24 bg-white bg-batik rounded-t-[40px] md:rounded-t-[48px] rounded-b-[40px] md:rounded-b-[48px] -mt-12 shadow-xl border-t border-slate-100/50 overflow-hidden">
      {/* Decorative side images */}
      <img src="/images/decoration-1.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-25 pointer-events-none select-none z-0" />
      <img src="/images/decoration-3.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-25 pointer-events-none select-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-8 h-px bg-gold-primary"></span>
            <span className="text-[11px] font-bold tracking-widest text-gold-hover uppercase flex items-center gap-1.5">
              <Camera size={12} className="text-gold-primary" />
              Bukti Nyata Lapangan
            </span>
            <span className="w-8 h-px bg-gold-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-dark tracking-tight mb-4 font-outfit">
            Dokumentasi Pendampingan SPPG
          </h2>
          <p className="text-slate-500 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Melihat lebih dekat dedikasi dan kegiatan tim konsultan kami dalam memandu pemenuhan regulasi nasional di dapur Satuan Pelayanan Pemenuhan Gizi (SPPG).
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-md hover:shadow-xl hover:border-gold-primary/20 transition-all duration-300 flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-[4/3] bg-slate-100 shrink-0">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-dark/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Text Area */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-base font-extrabold text-navy-dark mb-3 group-hover:text-gold-hover transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm font-light leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 text-gold-hover text-[11px] font-bold uppercase tracking-wider mt-auto">
                  <CheckCircle size={14} className="text-gold-primary" />
                  Kepatuhan Mutu
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Hospital, ChefHat, Factory, Store, Sparkles, ShieldCheck } from 'lucide-react';

export default function Sektors() {
  const groups = [
    {
      title: "Gizi & Institusi Publik",
      icon: Hospital,
      desc: "Pendampingan kepatuhan gizi dan higienitas untuk program nasional dan fasilitas kesehatan.",
      subSectors: ["Satuan Pelayanan Pemenuhan Gizi (SPPG)", "Dapur MBG (Makan Bergizi Gratis)", "Instalasi Gizi Rumah Sakit (Tipe A, B, & C)"]
    },
    {
      title: "Horeka & Jasa Boga",
      icon: ChefHat,
      desc: "Sertifikasi dan audit untuk industri pelayanan makanan, perhotelan, dan jasa boga skala besar.",
      subSectors: ["Hotel & Resort Hospitality", "Restoran, Cafe, & Waralaba", "Katering Penerbangan, Event, & Korporat"]
    },
    {
      title: "Manufaktur & Logistik Pangan",
      icon: Factory,
      desc: "Sertifikasi rantai pasok dari pengolahan bahan baku hingga distribusi logistik.",
      subSectors: ["Pabrik Pangan & Bahan Baku", "Armada Cold Chain & Pergudangan", "Rumah Potong Hewan (RPH) Modern"]
    },
    {
      title: "Ritel & UMKM Rakyat",
      icon: Store,
      desc: "Pembinaan khusus sertifikasi halal dengan proses praktis dan efisien untuk usaha lokal.",
      subSectors: ["UMKM Kuliner & Makanan Olahan", "Bakery, Patisserie, & Industri Roti", "Toko Ritel & Distributor Pangan Lokal"]
    },
    {
      title: "Kosmetika & Barang Gunaan",
      icon: Sparkles,
      desc: "Pendampingan sertifikasi halal wajib untuk produk perawatan tubuh, kecantikan, dan kemasan.",
      subSectors: ["Pabrik Maklon Kosmetik", "Skincare & Personal Care Brand", "Barang Gunaan & Kemasan Kontak Pangan"]
    }
  ];

  return (
    <section id="sektor" className="py-24 bg-white bg-batik rounded-t-[40px] md:rounded-t-[48px] rounded-b-[40px] md:rounded-b-[48px] relative z-20 -mt-12 shadow-xl border-t border-slate-100/50 overflow-hidden">
      {/* Side Decoration Elements */}
      <img src="/images/decoration-3.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-30 pointer-events-none select-none z-0" />
      <img src="/images/decoration-1.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-30 pointer-events-none select-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 border-b border-slate-200/60 pb-10">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-gold-primary"></span>
              <span className="text-[11px] font-bold tracking-widest text-gold-hover uppercase">Kategori Sektor Pelayanan</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-dark tracking-tight font-outfit">
              Sektor Layanan yang Kami Fasilitasi
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-500 text-sm md:text-base font-light leading-relaxed">
              Kami mengelompokkan keahlian pendampingan kami ke dalam 5 pilar sektor utama untuk mempermudah pemenuhan standar regulasi dan sistem mutu bisnis Anda.
            </p>
          </div>
        </div>

        {/* Grouped Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {groups.map((group, index) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group bg-white border border-slate-100 rounded-3xl p-8 shadow-sm hover:shadow-xl hover:border-gold-primary/20 transition-all duration-300 flex flex-col justify-between ${
                  index === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div>
                  {/* Header Row */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gold-light flex items-center justify-center text-gold-primary group-hover:bg-gold-primary group-hover:text-white transition-all duration-300 shrink-0">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-navy-dark group-hover:text-gold-hover transition-colors">
                      {group.title}
                    </h3>
                  </div>

                  <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed mb-6">
                    {group.desc}
                  </p>

                  {/* Sub-sectors listed as pills */}
                  <div className="flex flex-wrap gap-2">
                    {group.subSectors.map((sub, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-[11px] font-semibold text-slate-600 hover:bg-gold-light hover:text-gold-hover hover:border-gold-primary/10 transition-colors cursor-default"
                      >
                        <ShieldCheck size={12} className="text-gold-primary" />
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

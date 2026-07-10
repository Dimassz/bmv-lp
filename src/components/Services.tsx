import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Award, Settings, ShieldCheck, ClipboardCheck } from 'lucide-react';

export default function Services() {
  const [activeTab, setActiveTab] = useState('sertifikasi');

  const categories = [
    { id: 'sertifikasi', label: 'Sertifikasi Kepatuhan', icon: Award },
    { id: 'implementasi', label: 'Implementasi Sistem', icon: Settings },
    { id: 'audit', label: 'Audit & Pelatihan', icon: ClipboardCheck },
    { id: 'konsultasi', label: 'Konsultasi Strategis', icon: ShieldCheck }
  ];

  const serviceData = {
    sertifikasi: [
      { name: "Sertifikasi HALAL (BPJPH)", desc: "Pendampingan end-to-end registrasi SIHALAL, penyusunan manual SJPH, hingga terbit sertifikat halal resmi.", popular: true },
      { name: "Sertifikasi Keamanan Pangan HACCP", desc: "Analisis bahaya dan titik kendali kritis untuk jaminan standar mutu produk pangan nasional.", popular: true },
      { name: "Sertifikasi Sistem Manajemen Mutu (ISO 9001)", desc: "Implementasi standar manajemen bisnis internasional untuk optimalisasi sistem & mutu organisasi.", popular: false },
      { name: "Sertifikasi Manajemen Keamanan Pangan (ISO 22000)", desc: "Standar terpadu pengelolaan risiko keamanan pangan dari hulu ke hilir.", popular: false },
      { name: "Sertifikasi Good Manufacturing Practices (GMP)", desc: "Penerapan standar dasar kelayakan pengolahan produk pangan, obat, dan kosmetik secara aman.", popular: false },
      { name: "Sertifikat Laik Higiene Sanitasi (Food Safety / SLHS)", desc: "Sertifikat higiene sanitasi Kemenkes/Dinkes untuk kelayakan dapur SPPG, restoran, dan katering.", popular: true },
      { name: "Sertifikasi Standar Nasional Indonesia (SNI)", desc: "Bimbingan kepatuhan mutu produk industri agar memenuhi standar sertifikasi SNI resmi.", popular: false },
      { name: "Sertifikasi Tingkat Komponen Dalam Negeri (TKDN)", desc: "Fasilitasi perhitungan nilai TKDN untuk kepatuhan tender pengadaan barang dan jasa pemerintah.", popular: false },
      { name: "Registrasi Izin Edar BPOM (MD / ML)", desc: "Pendaftaran izin edar resmi BPOM untuk produk obat, kosmetik, serta pangan olahan industri.", popular: false },
      { name: "Sertifikasi Sistem Manajemen K3 (SMK3)", desc: "Sertifikasi audit keselamatan & kesehatan kerja perusahaan sesuai regulasi Kementerian Ketenagakerjaan.", popular: false }
    ],
    implementasi: [
      { name: "Implementasi HACCP", desc: "Penyusunan rencana hazard analysis critical control point terperinci untuk manufaktur pangan.", popular: true },
      { name: "Good Manufacturing Practices (GMP)", desc: "Implementasi standar cara pembuatan obat/makanan yang baik.", popular: false },
      { name: "Sanitation Standard Operating Procedures (SSOP)", desc: "Prosedur operasional standar sanitasi untuk jaminan kebersihan dapur.", popular: false },
      { name: "Program Prasyarat (PRP)", desc: "Penyusunan dasar operasional pendukung keamanan pangan di SPPG dan dapur.", popular: false },
      { name: "Penyusunan Dokumen Sistem Manajemen", desc: "Manual book, SOP, instruksi kerja, dan formulir sistem kepatuhan lengkap.", popular: false }
    ],
    audit: [
      { name: "Audit Internal & Pra-Audit", desc: "Audit independen untuk memastikan kesiapan sistem sebelum audit resmi pihak ketiga.", popular: false },
      { name: "Pelatihan Penyelia Halal", desc: "Pembekalan tim internal bersertifikat kompetensi penyelia halal.", popular: true },
      { name: "Pelatihan Kepatuhan HACCP", desc: "Pelatihan prinsip analisis bahaya pangan untuk tim operasional.", popular: false },
      { name: "Pelatihan Higiene & GMP", desc: "Edukasi dasar penanganan pangan aman untuk staf operasional dapur dan SPPG.", popular: false }
    ],
    konsultasi: [
      { name: "Konsultasi Keamanan Pangan", desc: "Konsultasi komprehensif terkait regulasi BPOM, Kemenkes, dan standar ekspor impor.", popular: true },
      { name: "Desain Layout Alur Proses Dapur/Pabrik", desc: "Perencanaan alur produksi higienis agar memenuhi standar regulasi bebas kontaminasi silang.", popular: false }
    ]
  };

  return (
    <section id="layanan" className="py-24 bg-white bg-batik rounded-t-[40px] md:rounded-t-[48px] rounded-b-[40px] md:rounded-b-[48px] relative z-20 -mt-12 shadow-xl border-t border-slate-100/50 overflow-hidden">
      {/* Side Decoration Elements */}
      <img src="/images/decoration-2.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-30 pointer-events-none select-none z-0" />
      <img src="/images/decoration-3.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-30 pointer-events-none select-none z-0" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-16 border-b border-slate-100 pb-10">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-gold-primary"></span>
              <span className="text-[11px] font-bold tracking-widest text-gold-hover uppercase">Solusi Sistem & Regulasi</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-dark tracking-tight font-outfit">
              Layanan Utama Pendampingan
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-500 text-sm md:text-base font-light leading-relaxed">
              Pilihan layanan lengkap dari penyusunan dokumen awal, pelatihan kompetensi tim, pelaksanaan pra-audit internal, hingga bimbingan penuh saat audit eksternal.
            </p>
          </div>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 md:flex md:justify-center md:flex-wrap gap-2 md:gap-4 mb-12 w-full">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center justify-center gap-1.5 px-2 py-3 md:px-5 md:py-3 rounded-full text-[11px] md:text-sm font-semibold transition-all duration-300 w-full md:w-auto ${
                  isActive
                    ? 'bg-navy-dark text-white shadow-md shadow-navy-dark/10'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Icon size={14} className={`${isActive ? 'text-gold-primary' : 'text-slate-400'} shrink-0`} />
                <span className="truncate">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Filtered Grid */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {serviceData[activeTab as keyof typeof serviceData].map((service, index) => (
                <div
                  key={index}
                  className={`group relative bg-white border border-slate-100 rounded-2xl p-8 shadow-sm hover:shadow-lg hover:border-gold-primary/25 transition-all duration-300 flex flex-col justify-between ${
                    service.popular ? 'ring-2 ring-gold-primary/40' : ''
                  }`}
                >
                  {service.popular && (
                    <span className="absolute -top-3 right-6 px-3 py-1 bg-gold-primary text-white text-[9px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                      Paling Diminati
                    </span>
                  )}
                  
                  <div>
                    <h3 className="text-lg font-bold text-navy-dark mb-4 leading-snug group-hover:text-gold-hover transition-colors">
                      {service.name}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 font-light leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-gold-hover text-xs font-semibold group-hover:text-navy-dark transition-colors">
                    <CheckCircle size={14} className="text-gold-primary" />
                    Konsultasi gratis tersedia
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

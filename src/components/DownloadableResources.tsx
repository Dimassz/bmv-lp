import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, Download, Eye, CheckCircle2, Sparkles, ArrowRight } from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  category: string;
  description: string;
  fileName: string;
  fileSize: string;
  filePath: string;
  badgeColor: string;
  features: string[];
}

export default function DownloadableResources() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const resources: Resource[] = [
    {
      id: 'halal-checklist',
      title: 'Dokumen Ceklist Sertifikasi Halal',
      category: 'Sertifikasi Halal',
      description: 'Panduan dan daftar periksa kelengkapan dokumen SJPH (Sistem Jaminan Produk Halal) sesuai standar BPJPH.',
      fileName: 'DOKUMEN CEKLIST SERTIFIKASI HALAL.pdf',
      fileSize: '228 KB',
      filePath: '/pdf/DOKUMEN CEKLIST SERTIFIKASI HALAL.pdf',
      badgeColor: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
      features: [
        'Daftar kelengkapan berkas administrasi BPJPH',
        'Checklist kriteria Sistem Jaminan Produk Halal (SJPH)',
        'Pedoman penyiapan tim penyelia halal',
      ],
    },
    {
      id: 'haccp-checklist',
      title: 'Checklist Persiapan Audit HACCP',
      category: 'Keamanan Pangan / HACCP',
      description: 'Daftar evaluasi persiapan audit keamanan pangan HACCP mencakup kelayakan fasilitas, dapur, dan sanitasi.',
      fileName: 'CHECKLIST PERSIAPAN AUDIT HACCP.pdf',
      fileSize: '687 KB',
      filePath: '/pdf/CHECKLIST PERSIAPAN AUDIT HACCP.pdf',
      badgeColor: 'bg-[#C5A028]/10 text-[#C5A028] border-[#C5A028]/20',
      features: [
        'Checklist kelayakan sarana & prasarana produksi',
        'Standar higiene & sanitasi operasional (SSOP)',
        'Evaluasi potensi bahaya (Hazard Analysis)',
      ],
    },
  ];

  return (
    <section id="unduhan" ref={ref} className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C5A028]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-navy-dark/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A028]/10 border border-[#C5A028]/20 text-[#C5A028] text-xs font-bold tracking-widest uppercase mb-4 font-outfit"
          >
            <Sparkles size={14} />
            Dokumen & Panduan Gratis
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-navy-dark tracking-tight font-outfit leading-tight"
          >
            Unduh Checklist & Panduan Audit
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed font-light"
          >
            Gunakan berkas persiapan resmi di bawah ini untuk mempermudah tim Anda dalam mempersiapkan dokumen dan sistem audit secara mandiri.
          </motion.p>
        </div>

        {/* Resource Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {resources.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + index * 0.15 }}
              className="bg-white rounded-2xl p-7 sm:p-8 border border-slate-200/80 shadow-[0_4px_20px_rgba(7,30,73,0.04)] hover:shadow-[0_12px_35px_rgba(7,30,73,0.1)] hover:border-[#C5A028]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header Badge & File Info */}
                <div className="flex items-center justify-between gap-3 mb-6">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${item.badgeColor}`}>
                    {item.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                    <FileText size={14} className="text-red-500" />
                    {item.fileSize}
                  </span>
                </div>

                {/* Card Title & Description */}
                <h3 className="text-xl sm:text-2xl font-bold text-navy-dark font-outfit mb-3 group-hover:text-[#C5A028] transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed font-light mb-6">
                  {item.description}
                </p>

                {/* Feature Bullet Points */}
                <div className="space-y-2.5 mb-8 pt-4 border-t border-slate-100">
                  {item.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 size={16} className="text-[#C5A028] flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-700 font-medium leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
                <a
                  href={item.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-slate-200 text-slate-700 hover:text-navy-dark hover:border-slate-400 text-xs font-bold tracking-wider uppercase transition-all duration-300 bg-slate-50 hover:bg-slate-100 text-center"
                >
                  <Eye size={15} />
                  Lihat Dokumen
                </a>

                <a
                  href={item.filePath}
                  download={item.fileName}
                  className="w-full sm:w-1/2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#C5A028] hover:bg-[#AA7C11] text-white text-xs font-bold tracking-wider uppercase shadow-md shadow-[#C5A028]/20 transition-all duration-300 transform hover:-translate-y-0.5 text-center"
                >
                  <Download size={15} />
                  Unduh PDF
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Consultation Help Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-navy-dark to-slate-900 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="text-center sm:text-left">
            <h4 className="text-lg font-bold font-outfit text-white mb-1">
              Butuh Bantuan Pengisian Dokumen atau Pendampingan Audit?
            </h4>
            <p className="text-slate-300 text-xs sm:text-sm font-light">
              Konsultasikan kendala sertifikasi bisnis Anda dengan tim konsultan ahli kami secara gratis.
            </p>
          </div>

          <a
            href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20sertifikasi%20(Halal,%20HACCP,%20SLHS,%20ISO,%20TKDN,%20SNI,%20BPOM)."
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#C5A028] hover:bg-[#AA7C11] text-white text-xs font-bold tracking-wider uppercase rounded-full shadow-lg shadow-[#C5A028]/25 transition-all duration-300 whitespace-nowrap"
          >
            Konsultasi gratis
            <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

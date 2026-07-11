import { motion } from 'framer-motion';
import { ShieldCheck, Users, Calendar, Award } from 'lucide-react';

export default function Highlights() {
  return (
    <section id="highlights" className="relative z-10 -mt-12 pt-32 pb-24 bg-navy-dark bg-batik-dark text-white overflow-hidden">
      {/* Scroll Split Gate Transition Overlay */}
      <div className="absolute inset-0 pointer-events-none z-40 flex overflow-hidden">
        <motion.div
          initial={{ x: "0%" }}
          whileInView={{ x: "-100%" }}
          viewport={{ once: true, margin: "-50px 0px" }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
          className="w-1/2 h-full bg-white border-r border-slate-100"
        />
        <motion.div
          initial={{ x: "0%" }}
          whileInView={{ x: "100%" }}
          viewport={{ once: true, margin: "-50px 0px" }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
          className="w-1/2 h-full bg-white border-l border-slate-100"
        />
      </div>
      {/* Side Decoration Elements */}
      <img src="/images/decoration-2.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-20 filter brightness-0 invert pointer-events-none select-none z-0" />
      <img src="/images/decoration-3.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-20 filter brightness-0 invert pointer-events-none select-none z-0" />

      {/* Decorative Blob */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-gold-primary/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-80 h-80 bg-navy-light/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-20 border-b border-navy-medium pb-10">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-px bg-gold-primary"></span>
              <span className="text-[11px] font-bold tracking-widest text-gold-primary uppercase">Kredibilitas & Bukti Nyata</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-outfit">
              Pilar Kepercayaan Mitra Kerja
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed">
              Komitmen tinggi kami dalam memberikan layanan pendampingan sertifikasi terbaik berstandar nasional dan internasional yang telah diakui oleh puluhan lembaga.
            </p>
          </div>
        </div>

        {/* Feature 1: 80+ SPPG */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-gold-primary/15 flex items-center justify-center text-gold-primary mb-6">
              <Users size={24} />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-6">
              Sukses Mendampingi <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-hover">80+ SPPG</span> di Indonesia
            </h3>
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed mb-6">
              Kami telah menjadi mitra utama bagi lebih dari 80 Satuan Pelayanan Pemenuhan Gizi (SPPG) di seluruh Indonesia. Pendampingan terpadu kami mencakup sertifikasi Halal BPJPH, sistem jaminan mutu HACCP, serta Sertifikat Laik Higiene Sanitasi (SLHS) untuk memastikan kepatuhan regulasi gizi nasional secara lengkap.
            </p>
            <ul className="space-y-3">
              {[
                "Sertifikasi Halal BPJPH untuk bahan baku & menu SPPG",
                "Sertifikat Laik Higiene Sanitasi (SLHS) dapur & penjamah makanan",
                "Implementasi sistem analisis bahaya & keamanan pangan HACCP"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-xs md:text-sm font-semibold text-slate-200">
                  <ShieldCheck size={18} className="text-gold-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-navy-medium bg-navy-medium group">
              <img
                src="/images/dapur-sppg.avif"
                alt="Pendampingan SPPG PT Bina Mitra Visitama"
                className="w-full h-auto object-cover max-h-[380px] group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating BGN Logo Badge */}
            <div className="absolute right-2 top-2 sm:-right-4 sm:-top-4 bg-white text-navy-dark px-3 py-1.5 sm:px-4 sm:py-2 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2 border border-slate-100 z-30">
              <img src="/images/logo-bgn.avif" alt="Logo Badan Gizi Nasional" className="h-6 sm:h-8 w-auto object-contain" />
              <div className="text-[8px] sm:text-[9px] uppercase tracking-wider font-extrabold text-navy-dark leading-tight">
                Standar Regulasi<br /><span className="text-[#C5A028]">Badan Gizi Nasional</span>
              </div>
            </div>
            {/* Small Floating Card */}
            <div className="absolute left-2 bottom-2 sm:-left-4 sm:bottom-6 bg-navy-medium text-white p-3 sm:p-5 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2.5 sm:gap-3 border border-navy-light/35">
              <div className="text-2xl sm:text-3xl font-extrabold text-gold-primary">80+</div>
              <div className="text-[8px] sm:text-[10px] uppercase tracking-wider font-semibold text-slate-300">
                SPPG Telah<br />Tersertifikasi
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature 2: 5+ Years Experience */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image (Placed Left on Desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 lg:order-1 order-2 relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-navy-medium bg-navy-medium group">
              <img
                src="/images/tim-pt-bini-mitra-visitama.avif"
                alt="Tenaga Ahli PT Bina Mitra Visitama"
                className="w-full h-auto object-cover max-h-[380px] group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Small Floating Card */}
            <div className="absolute right-2 bottom-2 sm:-right-4 sm:bottom-6 bg-gold-primary text-white p-3 sm:p-5 rounded-xl sm:rounded-2xl shadow-xl flex items-center gap-2 sm:gap-3">
              <Calendar size={18} className="sm:w-6 sm:h-6 shrink-0" />
              <div className="text-[8px] sm:text-[10px] uppercase tracking-wider font-bold">
                Berpengalaman<br />Lebih Dari 5 Tahun
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 lg:order-2 order-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-gold-primary/15 flex items-center justify-center text-gold-primary mb-6">
              <Award size={24} />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-6">
              Tim Ahli yang Siap Mendampingi Kesuksesan Bisnis Anda
            </h3>
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed mb-6">
              Kami percaya keberhasilan sertifikasi dimulai dari pendampingan yang tepat. PT Bina Mitra Visitama menghadirkan tim konsultan berpengalaman di bidang sertifikasi Halal, HACCP, ISO, keamanan pangan, dan sistem manajemen. Kami memberikan solusi praktis dan tepat sasaran untuk segala skala bisnis mulai dari UMKM hingga perusahaan nasional guna membantu Anda memenuhi regulasi sekaligus meningkatkan kepercayaan pasar.
            </p>
            <ul className="space-y-3">
              {[
                "Konsultan bersertifikasi kompetensi BNSP resmi",
                "Pemahaman mendalam regulasi BPJPH & Kemenkes",
                "Pendekatan praktis & solutif sesuai skala bisnis"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-xs md:text-sm font-semibold text-slate-200">
                  <ShieldCheck size={18} className="text-gold-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Feature 3: Contoh Sertifikasi */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-24">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="w-12 h-12 rounded-2xl bg-gold-primary/15 flex items-center justify-center text-gold-primary mb-6">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight mb-6">
              Contoh <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-primary to-gold-hover">Sertifikat Resmi</span> yang Kami Dampingi
            </h3>
            <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed mb-6">
              Berikut adalah contoh sertifikat Halal BPJPH dan sertifikat HACCP yang berhasil diterbitkan melalui pendampingan profesional PT Bina Mitra Visitama. Setiap dokumen resmi diproses sesuai regulasi pemerintah dan standar internasional yang berlaku.
            </p>
            <ul className="space-y-3">
              {[
                "Sertifikat Halal resmi diterbitkan oleh BPJPH",
                "Sertifikat HACCP sesuai standar",
                "Dokumen diakui oleh lembaga audit terakreditasi"
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-xs md:text-sm font-semibold text-slate-200">
                  <ShieldCheck size={18} className="text-gold-primary flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Certificate Images */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 relative"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Sertifikat Halal */}
              <div className="relative group">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-navy-medium bg-white">
                  <img
                    src="/images/contor-sertifikasi-halal.avif"
                    alt="Contoh Sertifikat Halal BPJPH hasil pendampingan PT Bina Mitra Visitama"
                    className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gold-primary/15 text-gold-primary text-[10px] font-bold uppercase tracking-wider rounded-full">
                    <Award size={12} />
                    Sertifikat Halal
                  </span>
                </div>
              </div>

              {/* Sertifikat HACCP */}
              <div className="relative group">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-navy-medium bg-white">
                  <img
                    src="/images/contoh-sertifikat-haccp.avif"
                    alt="Contoh Sertifikat HACCP hasil pendampingan PT Bina Mitra Visitama"
                    className="w-full h-auto object-contain group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gold-primary/15 text-gold-primary text-[10px] font-bold uppercase tracking-wider rounded-full">
                    <Award size={12} />
                    Sertifikat HACCP
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}

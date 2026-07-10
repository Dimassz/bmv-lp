import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function HowItWorks() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const steps = [
    { num: "01", title: "Konsultasi Awal, Pre Assesment & Gap Analysis", desc: "Evaluasi awal kondisi fisik dapur, higiene sanitasi, dan alur proses gizi SPPG untuk mendeteksi kesiapan sertifikasi." },
    { num: "02", title: "Penyusunan Dokumen & Prosedur", desc: "Penyusunan Manual SJPH (Halal), SOP Higiene (SSOP), GMP, serta dokumen pengajuan SLHS sesuai regulasi resmi." },
    { num: "03", title: "Pelatihan Tim Internal", desc: "Edukasi intensif kompetensi penyelia halal, penanganan higiene makanan, dan kepatuhan GMP bagi seluruh kru dapur." },
    { num: "04", title: "Simulasi Evaluasi Internal", desc: "Simulasi evaluasi internal oleh tim ahli kami untuk mematangkan kesiapan dokumen dan fisik operasional dapur." },
    { num: "05", title: "Verifikasi Lapangan", desc: "Pengajuan resmi serta pendampingan penuh saat proses verifikasi dan audit oleh lembaga pemeriksa resmi saat kunjungan lapangan." },
    { num: "06", title: "Perbaikan Temuan & Terbit Sertifikasi", desc: "Penyelesaian cepat atas saran perbaikan atau temuan hasil verifikasi hingga sertifikat Halal, HACCP, atau SLHS terbit resmi." }
  ];

  return (
    <section id="proses" className="relative z-10 -mt-12 pt-32 pb-24 bg-navy-dark bg-batik-dark text-white overflow-hidden">
      {/* Side Decoration Elements */}
      <img src="/images/decoration-1.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-20 filter brightness-0 invert pointer-events-none select-none z-0" />
      <img src="/images/decoration-2.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-20 filter brightness-0 invert pointer-events-none select-none z-0" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-8 h-px bg-gold-primary"></span>
            <span className="text-[11px] font-bold tracking-widest text-gold-primary uppercase">Alur & Metodologi Kerja</span>
            <span className="w-8 h-px bg-gold-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight mb-4 font-outfit">
            Langkah Pendampingan End-to-End
          </h2>
          <p className="text-slate-300 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Prosedur kerja terstruktur yang kami rancang untuk menjamin kesuksesan pengurusan dan kepatuhan sistem audit bisnis Anda secara efisien.
          </p>
        </div>

        {/* Timeline Container */}
        <div ref={containerRef} className="relative">
          {/* Background Connecting Line */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-navy-medium transform sm:-translate-x-1/2" />
          
          {/* Animated Connecting Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-gold-primary to-gold-hover transform sm:-translate-x-1/2 origin-top"
          />

          {/* Steps */}
          <div className="space-y-16">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between relative ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Step Info Card */}
                  <div className="w-full sm:w-[45%] pl-10 sm:pl-0">
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="bg-navy-medium border border-navy-light/20 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow"
                    >
                      <span className="text-xs font-bold text-gold-primary tracking-widest uppercase mb-1 block">
                        Langkah {step.num}
                      </span>
                      <h3 className="text-lg font-bold text-white mb-2">
                        {step.title}
                      </h3>
                      <p className="text-xs md:text-sm text-slate-300 font-light leading-relaxed">
                        {step.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Connecting Circle Badge */}
                  <div className="absolute left-0 sm:left-1/2 top-4 sm:top-auto w-9 h-9 rounded-full bg-navy-dark border-2 border-navy-light/45 flex items-center justify-center font-bold text-xs text-slate-300 transform sm:-translate-x-1/2 z-20 shadow-sm transition-colors">
                    {step.num}
                  </div>

                  {/* Spacer for Desktop Grid alignment */}
                  <div className="hidden sm:block w-[45%]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CTA() {
  return (
    <section className="relative z-10 -mt-12 pt-32 pb-24 bg-navy-dark bg-batik-dark text-white text-center overflow-hidden">
      {/* Side Decoration Elements */}
      <img src="/images/decoration-2.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-20 filter brightness-0 invert pointer-events-none select-none z-0" />
      <img src="/images/decoration-3.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-20 filter brightness-0 invert pointer-events-none select-none z-0" />

      {/* Decorative Blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-primary/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="w-6 h-px bg-gold-primary"></span>
          <span className="text-[11px] font-bold tracking-widest text-gold-primary uppercase">Mulai Konsultasi Anda</span>
          <span className="w-6 h-px bg-gold-primary"></span>
        </div>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-6 font-outfit max-w-2xl mx-auto leading-tight">
          Siap Memulai Proses Sertifikasi Bisnis Anda?
        </h2>
        <p className="text-slate-300 text-sm md:text-lg font-light max-w-xl mx-auto mb-10 leading-relaxed">
          Konsultasikan kebutuhan sertifikasi Halal, HACCP, atau SLHS dengan konsultan ahli kami sekarang secara gratis.
        </p>

        {/* CTA Buttons — symmetric layout */}
        <div className="flex flex-col items-center gap-4 max-w-xl mx-auto">
          {/* Primary CTA */}
          <a
            href="https://wa.me/6287748534671?text=Halo%20PT%20Bina%20Mitra%20Visitama,%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20sertifikasi%20(Halal,%20HACCP,%20SLHS,%20ISO,%20TKDN,%20SNI,%20BPOM)."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 bg-gradient-to-r from-gold-primary to-gold-hover text-white text-sm font-semibold rounded-full shadow-lg shadow-gold-primary/20 hover:shadow-xl hover:shadow-gold-primary/30 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <i className="fa-brands fa-whatsapp text-lg"></i>
            Hubungi via WhatsApp
          </a>

          {/* Secondary CTAs — equal width grid */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="mailto:binamitravisitama@gmail.com?subject=Tanya%20Pendampingan%20Sertifikasi%20-%20PT%20Bina%20Mitra%20Visitama"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white/5 border border-white/15 hover:border-gold-primary/60 text-white text-sm font-semibold rounded-full backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fa-regular fa-envelope text-base"></i>
              Kirim Email Resmi
            </a>

            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdtyqvbVyaXM9xtb0DL-sRXKxb3sjRPHIfrhAjSGZ8kUMTQ-w/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white/5 border border-white/15 hover:border-gold-primary/60 text-white text-sm font-semibold rounded-full backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              <i className="fa-solid fa-file-lines text-base"></i>
              Request Order
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

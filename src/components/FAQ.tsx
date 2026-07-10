import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

function FAQItem({ question, answer, isOpen, onClick }: FAQItemProps) {
  return (
    <div className="border-b border-slate-100 py-5">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-base font-bold text-navy-dark group-hover:text-gold-hover transition-colors pr-4">
          {question}
        </span>
        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 group-hover:bg-gold-light group-hover:text-gold-hover transition-colors">
          {isOpen ? <Minus size={16} /> : <Plus size={16} />}
        </span>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="pt-4 text-xs md:text-sm text-slate-500 font-light leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "Jenis produk apa saja yang bisa mendapatkan sertifikasi halal?",
      answer: "Produk yang dapat diajukan untuk sertifikasi halal meliputi makanan, minuman, obat-obatan, kosmetik, barang konsumsi (seperti bahan kimia penunjang, produk pembersih, bahan kulit, penyaring air), hingga layanan jasa penyaluran produk seperti logistik dan ritel sesuai regulasi Kepkaban No 141 Tahun 2021."
    },
    {
      question: "Berapa lama masa aktif dari sertifikat halal?",
      answer: "Berdasarkan ketentuan regulasi UU No. 6 Tahun 2023 terbaru, sertifikat halal yang diterbitkan kini memiliki masa berlaku seumur hidup selama tidak ada perubahan bahan atau proses produksi."
    },
    {
      question: "Apakah ada biaya untuk pengurusan Sertifikasi Halal?",
      answer: "Ya, proses pengurusan sertifikat halal reguler dikenakan biaya resmi yang meliputi biaya registrasi di BPJPH & LPH, tarif audit/pemeriksaan kehalalan produk oleh LPH, serta biaya administrasi penunjang. Nominal pastinya bervariasi bergantung pada skala bisnis, jenis produk, bahan baku, serta lokasi operasional usaha Anda."
    },
    {
      question: "Haruskah semua bahan baku yang digunakan memiliki sertifikat halal tersendiri?",
      answer: "Tidak selalu wajib. Bahan baku di luar turunan hewani (selain biota laut), perisa (flavor), wewangian (fragrance), penyedap rasa (seasoning), dan premiks vitamin dapat menggunakan dokumen pengganti seperti spesifikasi teknis produk, alur proses produksi, atau kuesioner asal-usul bahan. Bahan kategori 'Bahan Tidak Kritis' bahkan tidak membutuhkan dokumen pendukung tersebut."
    },
    {
      question: "Bagaimana alur mendaftar sertifikasi halal secara umum?",
      answer: "Alur sertifikasi halal jalur reguler meliputi: Penyusunan panduan tertulis Sistem Jaminan Produk Halal (SJPH), penerapan poin SJPH pada operasional harian, registrasi permohonan melalui portal SIHALAL, mengunggah data pendukung bahan baku, memilih Lembaga Pemeriksa Halal (LPH) untuk diaudit, menyelesaikan perbaikan temuan audit LPH jika ada, penetapan kehalalan dalam Sidang Fatwa, dan terakhir penerbitan Sertifikat Halal resmi."
    },
    {
      question: "Berapa lama estimasi waktu pembuatan sertifikat halal?",
      answer: "Estimasi waktu tercepat adalah sekitar 21 hari kerja sejak dokumen dinyatakan lengkap. Rincian prosesnya meliputi verifikasi dokumen dan penunjukan LPH (2 hari), pengujian sampel & audit lapangan oleh LPH (sekitar 15 hari tergantung kompleksitas), sidang penetapan Komisi Fatwa (3 hari), dan penerbitan dokumen sertifikat final (1 hari)."
    }
  ];

  return (
    <section id="faq" className="py-24 bg-white bg-batik rounded-t-[40px] md:rounded-t-[48px] rounded-b-[40px] md:rounded-b-[48px] relative z-20 -mt-12 shadow-xl border-t border-slate-100/50 overflow-hidden">
      {/* Side Decoration Elements */}
      <img src="/images/decoration-3.avif" alt="" className="hidden lg:block absolute left-4 top-1/4 -translate-y-1/2 w-36 xl:w-44 opacity-30 pointer-events-none select-none z-0" />
      <img src="/images/decoration-1.avif" alt="" className="hidden lg:block absolute right-4 bottom-1/4 translate-y-1/2 w-36 xl:w-44 opacity-30 pointer-events-none select-none z-0" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="w-8 h-px bg-gold-primary"></span>
            <span className="text-[11px] font-bold tracking-widest text-gold-hover uppercase">Tanya & Jawab Umum</span>
            <span className="w-8 h-px bg-gold-primary"></span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy-dark tracking-tight mb-4 font-outfit">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-slate-500 text-sm md:text-base font-light leading-relaxed max-w-2xl mx-auto">
            Temukan jawaban cepat seputar waktu pengerjaan, skema pendampingan halal, haccp, iso, dan solusi lainnya.
          </p>
        </div>

        {/* FAQ List */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 md:p-10 shadow-sm">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

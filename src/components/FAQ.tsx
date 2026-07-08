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
      question: "Berapa lama proses pendampingan sertifikasi Halal?",
      answer: "Lama proses pendampingan berkisar antara 1 hingga 2 bulan, tergantung pada kesiapan fasilitas produksi dan kelengkapan dokumen bahan baku Anda. Setelah diajukan melalui SIHALAL, proses audit LPH dan sidang fatwa MUI biasanya memerlukan waktu tambahan sekitar 15-20 hari kerja."
    },
    {
      question: "Apa perbedaan mendasar antara HACCP dan SLHS?",
      answer: "HACCP adalah sistem keamanan pangan berbasis analisis bahaya dan titik kendali kritis untuk meminimalkan kontaminasi biologis, kimia, dan fisik pada makanan. Sedangkan SLHS (Sertifikat Laik Higiene Sanitasi) adalah bukti kepatuhan standar kebersihan, fasilitas sanitasi, dan kelayakan higiene tempat usaha pangan yang diterbitkan oleh Dinas Kesehatan/Kemenkes."
    },
    {
      question: "Apakah UMKM bisa mendapatkan pendampingan sertifikasi?",
      answer: "Tentu saja. Kami memiliki program pendampingan khusus UMKM dengan alur pengerjaan yang disederhanakan, penyusunan dokumen yang praktis, serta skema harga yang bersahabat untuk membantu pelaku usaha lokal naik kelas dan memenuhi standar regulasi nasional."
    },
    {
      question: "Bagaimana kualifikasi konsultan dari PT Bina Mitra Visitama?",
      answer: "Seluruh konsultan kami memiliki latar belakang pendidikan teknologi pangan, gizi, atau teknik industri. Mereka juga telah memegang sertifikasi kompetensi auditor keamanan pangan HACCP, sertifikasi Penyelia Halal resmi dari BNSP, serta berpengalaman mendampingi puluhan unit SPPG."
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

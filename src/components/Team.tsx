import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Users } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export default function Team() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const team: TeamMember[] = [
    {
      name: "Eko Hendrik Santoso, S.H",
      role: "Direktur Utama & Lead",
      image: "/images/team-eko.avif",
    },
    {
      name: "Bagus Salam Ibrahim, S.Pi",
      role: "Tenaga Ahli",
      image: "/images/team-bagus.avif",
    },
    {
      name: "Intan Septiani Rosa, M.Pd.",
      role: "Tenaga Ahli & Trainer Halal",
      image: "/images/team-intan.avif",
    },
    {
      name: "Damas Chandra Suwito",
      role: "BisDev",
      image: "/images/team-damas.avif",
    },
    {
      name: "David Ardianto",
      role: "Eksekutif Marketing",
      image: "/images/team-david.avif",
    },
  ];

  return (
    <section id="tim" ref={ref} className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A028]/10 border border-[#C5A028]/20 text-[#C5A028] text-xs font-bold tracking-widest uppercase mb-4 font-outfit"
          >
            <Users size={14} />
            Tim Konsultan Kami
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl font-extrabold text-navy-dark tracking-tight font-outfit leading-tight"
          >
            Didukung oleh Tenaga Ahli Profesional
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-3 text-slate-500 text-sm sm:text-base leading-relaxed font-light"
          >
            Tim ahli kami berdedikasi tinggi membantu bisnis Anda memenuhi regulasi nasional serta jaminan mutu standar halal dan keamanan pangan.
          </motion.p>
        </div>

        {/* Team Grid */}
        <div className="flex flex-col gap-10">
          {/* Row 1: Eko, Bagus, Intan */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {team.slice(0, 3).map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.08 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Minimalist Square Image Wrapper */}
                <div className="relative w-56 h-56 rounded-2xl overflow-hidden bg-slate-200 mb-4 transition-transform duration-300 group-hover:scale-[1.02] shadow-sm">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Info Container */}
                <div>
                  <h3 className="text-base font-bold text-navy-dark font-outfit mb-0.5 group-hover:text-[#C5A028] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#C5A028] uppercase tracking-wider">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 2: Damas, David */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-2xl mx-auto w-full">
            {team.slice(3, 5).map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
                className="flex flex-col items-center text-center group"
              >
                {/* Minimalist Square Image Wrapper */}
                <div className="relative w-56 h-56 rounded-2xl overflow-hidden bg-slate-200 mb-4 transition-transform duration-300 group-hover:scale-[1.02] shadow-sm">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center"
                  />
                </div>

                {/* Info Container */}
                <div>
                  <h3 className="text-base font-bold text-navy-dark font-outfit mb-0.5 group-hover:text-[#C5A028] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-[11px] font-semibold text-[#C5A028] uppercase tracking-wider">
                    {member.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

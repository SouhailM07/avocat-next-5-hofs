"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const points = [
  "Expertise juridique pluridisciplinaire éprouvée",
  "Confidentialité absolue et secret professionnel garanti",
  "Accompagnement humain et disponibilité constance",
  "Transparence totale sur les honoraires et procédures",
];

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden h-[520px]"
          >
            <Image
              src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=2070&auto=format&fit=crop"
              alt="Intérieur de cabinet d'avocats"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Overlay badge */}
            <div className="absolute bottom-8 right-8 bg-[#0B1C3D] text-white rounded-2xl px-6 py-5 shadow-xl">
              <p className="text-3xl font-bold text-[#C8A95E] leading-none">
                15+
              </p>
              <p className="text-xs font-semibold text-white/80 mt-1.5 uppercase tracking-widest">
                Années d'expérience
              </p>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#C8A95E] mb-3">
              À propos du cabinet
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1C3D] tracking-tight leading-tight mb-6">
              L'excellence au service de votre défense
            </h2>

            <p className="text-base text-slate-500 leading-relaxed mb-10">
              Fondé sur des valeurs de rigueur et d'intégrité, notre cabinet
              s'engage à offrir une défense intransigeante et des conseils
              stratégiques de haut niveau. Nous privilégions une approche
              pragmatique pour résoudre vos problématiques juridiques.
            </p>

            <ul className="space-y-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="text-[#C8A95E] shrink-0 mt-0.5"
                    size={20}
                  />
                  <span className="text-[#0B1C3D] font-medium text-sm leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-8 pt-8 border-t border-gray-100">
              <a
                href="#contact"
                className="inline-flex items-center justify-center bg-[#0B1C3D] text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-[#0B1C3D]/90 transition-all duration-200 active:scale-95 text-sm"
              >
                Prendre rendez-vous
              </a>
              <div className="flex flex-col">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-1">
                  Directeur
                </span>
                <span className="text-[#0B1C3D] font-bold text-base">
                  Lamouri Imadeddine
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

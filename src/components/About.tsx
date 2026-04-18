"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    "Expertise juridique pluridisciplinaire éprouvée",
    "Confidentialité absolue et secret professionnel garanti",
    "Accompagnement humain et disponibilité constance",
    "Transparence totale sur les honoraires et procédures"
  ];

  return (
    <section id="about" className="bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Image Space */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full h-full relative min-h-[500px]"
          >
            <img 
              src="https://images.unsplash.com/photo-1505664173696-07514a1870a9?q=80&w=2070&auto=format&fit=crop" 
              alt="Intérieur de cabinet d'avocats"
              className="absolute inset-0 w-full h-full object-cover rounded-[var(--border-radius-base)]"
            />
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="mb-6 tracking-tight">
              L’excellence au service de votre défense
            </h2>
            
            <p className="mb-8 text-lg text-text-secondary leading-relaxed">
              Fondé sur des valeurs de rigueur et d'intégrité, notre cabinet s'engage à offrir une défense intransigeante et des conseils stratégiques de haut niveau. Nous privilégions une approche pragmatique pour résoudre vos problématiques juridiques.
            </p>

            <ul className="space-y-4 mb-10">
              {points.map((point, index) => (
                <li key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="text-secondary shrink-0 mt-1" size={24} />
                  <span className="text-primary font-medium">{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-6">
              <a href="#contact" className="btn-primary">
                Prendre rendez-vous
              </a>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-text-secondary uppercase tracking-widest mb-1">Directeur</span>
                <span className="text-primary font-bold text-lg">Lamouri Imadeddine</span>
              </div>
            </div>
            
          </motion.div>

        </div>
      </div>
    </section>
  );
}

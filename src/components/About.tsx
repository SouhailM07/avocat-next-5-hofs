"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const highlights = [
    "Rigueur et dévouement total à chaque dossier",
    "Confidentialité absolue et secret professionnel",
    "Expertise reconnue par ses pairs et ses clients",
    "Communication claire et accompagnement humain",
  ];

  return (
    <section id="about" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?q=80&w=2070&auto=format&fit=crop" 
                alt="Maître Lamouri Imadeddine" 
                className="w-full h-auto"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold rounded-2xl -z-10" />
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-navy/5 rounded-full -z-10" />
            
            <div className="absolute bottom-8 left-8 bg-white p-6 rounded-xl shadow-xl border-l-4 border-gold max-w-[200px]">
              <p className="text-navy font-bold text-2xl mb-1">15+</p>
              <p className="text-gray-500 text-sm italic">Années au service de la justice</p>
            </div>
          </motion.div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-secondary uppercase tracking-widest font-bold text-sm mb-4 block"
            >
              À propos du Cabinet
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-bold mb-8 secondary-font leading-tight"
            >
              L'Excellence au Service de <span className="text-secondary">Votre Défense</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-600 text-lg mb-8 leading-relaxed"
            >
              Maître Lamouri Imadeddine accompagne ses clients avec rigueur, confidentialité et expertise dans différentes affaires juridiques. Basé à Médéa, notre cabinet s'est forgé une réputation d'excellence grâce à un engagement total envers chaque affaire qui nous est confiée.
            </motion.p>
            
            <div className="space-y-4 mb-10">
              {highlights.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="text-secondary" size={24} />
                  <span className="text-navy font-medium text-lg">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <a href="#contact" className="btn-primary inline-flex items-center gap-3">
                Prendre Rendez-vous
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

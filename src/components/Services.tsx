"use client";

import { motion } from "framer-motion";
import { Gavel, Scale, Briefcase, FileText, UserCheck } from "lucide-react";

const services = [
  {
    title: "Droit Civil",
    description: "Protection de vos droits dans les litiges entre particuliers, contrats et affaires familiales.",
    icon: Scale,
  },
  {
    title: "Droit Pénal",
    description: "Défense rigoureuse de vos libertés et accompagnement devant toutes les juridictions pénales.",
    icon: Gavel,
  },
  {
    title: "Conseil Juridique",
    description: "Accompagnement stratégique pour prévenir les risques juridiques dans vos décisions majeures.",
    icon: Briefcase,
  },
  {
    title: "Contentieux",
    description: "Représentation efficace lors de vos litiges judiciaires pour obtenir réparation.",
    icon: FileText,
  },
  {
    title: "Représentation Judiciaire",
    description: "Plaidoyer d'excellence et présence assidue lors de toutes vos audiences à Médéa.",
    icon: UserCheck,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20 leading-tight">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-secondary uppercase tracking-[0.2em] font-bold text-xs mb-6 block"
          >
            Domaines d'expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-7xl font-bold mb-8 secondary-font"
          >
            Services Juridiques de <span className="text-secondary">Haut Niveau</span>
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto mb-10 rounded-full" />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-lg md:text-xl leading-relaxed"
          >
            Nous offrons une gamme complète de services juridiques adaptés aux besoins spécifiques de chaque client, avec une approche centrée sur les résultats.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-xl shadow-lg hover:shadow-2xl transition-all border-b-4 border-transparent hover:border-gold group"
            >
              <div className="w-16 h-16 bg-navy/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-navy group-hover:text-white transition-colors">
                <service.icon size={32} className="text-primary group-hover:text-secondary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 secondary-font">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="#contact" className="text-primary font-bold text-sm uppercase tracking-wider flex items-center gap-2 hover:text-secondary transition-colors">
                En savoir plus
                <div className="w-8 h-[2px] bg-gold" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Scale, ShieldAlert, FileText, Briefcase, Users, Building, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Droit Pénal",
    description: "Défense stratégique et assistance juridique à toutes les étapes de la procédure pénale, de la garde à vue à l'audience.",
    icon: ShieldAlert,
  },
  {
    title: "Droit Civil & Famille",
    description: "Accompagnement dans les litiges du quotidien, divorces, successions, et protection de votre patrimoine.",
    icon: Users,
  },
  {
    title: "Droit des Affaires",
    description: "Conseil aux entreprises, rédaction de contrats commerciaux, et résolution des contentieux entre sociétés.",
    icon: Briefcase,
  },
  {
    title: "Droit Immobilier",
    description: "Gestion des litiges locatifs, copropriété, vices cachés, et contentieux de la construction.",
    icon: Building,
  },
  {
    title: "Représentation Judiciaire",
    description: "Plaidoirie et défense de vos intérêts devant l'ensemble des tribunaux et cours d'appel d'Algérie.",
    icon: Scale,
  },
  {
    title: "Conseil Juridique",
    description: "Consultation, analyse de votre situation, et recommandations stratégiques pour sécuriser vos actes.",
    icon: FileText,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#F8F9FB] py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-[0.15em] text-[#C8A95E] mb-3"
            >
              Nos domaines d'intervention
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-bold text-[#0B1C3D] tracking-tight mb-4"
            >
              Services juridiques
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="text-slate-500 text-base leading-relaxed"
            >
              Une expertise pointue couvrant l'ensemble des domaines du droit pour garantir la protection de vos droits et intérêts.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 text-[#0B1C3D] font-semibold text-sm hover:text-[#C8A95E] transition-colors whitespace-nowrap"
            >
              Demander une consultation <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group bg-white border border-gray-100 rounded-2xl p-8 flex flex-col cursor-pointer hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-100 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#F8F9FB] rounded-xl flex items-center justify-center mb-6 text-[#0B1C3D] group-hover:bg-[#0B1C3D] group-hover:text-white transition-colors duration-300">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-bold text-[#0B1C3D] mb-3 group-hover:text-[#C8A95E] transition-colors">
                  {service.title}
                </h3>
                <p className="flex-grow text-slate-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex items-center gap-1.5 mt-auto text-[#0B1C3D] font-semibold text-sm group-hover:text-[#C8A95E] transition-colors">
                  En savoir plus <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

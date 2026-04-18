"use client";

import { motion } from "framer-motion";
import { Scale, ShieldAlert, FileText, Briefcase, Users, Building, ArrowRight } from "lucide-react";

export default function Services() {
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

  return (
    <section id="services" className="bg-[#F8F9FB]">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-4 tracking-tight"
            >
              Services juridiques
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              Une expertise pointue couvrant l'ensemble des domaines du droit pour garantir la protection de vos droits et intérêts.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <a href="#contact" className="hidden md:inline-flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors">
              Demander une consultation <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-minimal flex flex-col group cursor-pointer"
              >
                <div className="w-14 h-14 bg-[#F8F9FB] rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  <Icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-secondary transition-colors">{service.title}</h3>
                <p className="flex-grow mb-6 text-[15px]">{service.description}</p>
                <div className="flex items-center gap-2 mt-auto text-primary font-semibold text-sm group-hover:text-secondary transition-colors">
                  En savoir plus <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

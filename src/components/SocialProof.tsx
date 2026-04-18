"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";

export default function SocialProof() {
  const testimonials = [
    {
      name: "Ahmed K.",
      role: "Chef d'entreprise",
      content: "Maître Lamouri a su traiter notre dossier avec une efficacité redoutable. Sa maîtrise du droit des affaires nous a permis d'éviter un litige long et coûteux.",
    },
    {
      name: "Karima B.",
      role: "Particulier",
      content: "Une écoute attentive et un accompagnement humain irréprochable. Je me suis sentie en confiance et soutenue tout au long de la procédure familiale.",
    },
    {
      name: "Tarik F.",
      role: "Commerçant",
      content: "Rigoureux, transparent et toujours disponible pour répondre à mes questions. Je recommande vivement son cabinet pour toute question juridique.",
    }
  ];

  return (
    <section className="bg-white">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 bg-[#F8F9FB] px-6 py-3 rounded-full mb-6 border border-gray-100"
          >
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} className="text-accent fill-accent" />
              ))}
            </div>
            <span className="text-primary font-bold ml-2">5.0 étoiles</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-6 tracking-tight"
          >
            Ils nous font confiance
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto"
          >
            La satisfaction de nos clients est le reflet direct de notre engagement et de notre rigueur professionnelle.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="card-minimal flex flex-col h-full bg-[#F8F9FB] border-none"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-accent fill-accent" />
                ))}
              </div>
              <p className="flex-grow text-primary font-medium mb-8">"{testimonial.content}"</p>
              <div>
                <p className="font-bold text-primary">{testimonial.name}</p>
                <p className="text-sm text-text-secondary">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <a href="#" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-secondary transition-colors">
            Voir tous les avis sur Google 
            <ExternalLink size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

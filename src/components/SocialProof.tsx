"use client";

import { motion } from "framer-motion";
import { Star, ExternalLink } from "lucide-react";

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
  },
];

export default function SocialProof() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2.5 bg-amber-50 border border-amber-100 px-5 py-2.5 rounded-full mb-6"
          >
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-amber-400 fill-amber-400" />
              ))}
            </div>
            <span className="text-[#0B1C3D] font-bold text-sm">5.0 étoiles sur Google</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl font-bold text-[#0B1C3D] tracking-tight mb-4"
          >
            Ils nous font confiance
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-xl text-slate-500 text-base leading-relaxed"
          >
            La satisfaction de nos clients est le reflet direct de notre engagement et de notre rigueur professionnelle.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-[#F8F9FB] border border-gray-100 rounded-2xl p-8 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="flex-grow text-[#0B1C3D] font-medium leading-relaxed mb-8 text-sm">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="pt-5 border-t border-gray-200">
                <p className="font-bold text-[#0B1C3D] text-sm">{testimonial.name}</p>
                <p className="text-xs text-slate-400 font-medium mt-0.5">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Link */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[#0B1C3D] font-semibold text-sm hover:text-[#C8A95E] transition-colors duration-200"
          >
            Voir tous les avis sur Google
            <ExternalLink size={14} />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { Star, Quote, ArrowUp } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed B.",
    text: "Un avocat d'un professionnalisme rare. Il a su gérer mon affaire civile avec une efficacité remarquable. Je recommande vivement son cabinet.",
    rating: 5,
  },
  {
    name: "Sarah L.",
    text: "Maître Lamouri est très à l'écoute et surtout très clair dans ses explications. Son accompagnement a été précieux tout au long de la procédure.",
    rating: 5,
  },
  {
    name: "Mohamed K.",
    text: "Cabinet très sérieux et rigoureux. La confidentialité est totale et les résultats sont là. 5 étoiles méritées.",
    rating: 5,
  },
];

export default function SocialProof() {
  return (
    <section className="py-32 bg-navy relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-8"
          >
            <div className="flex bg-white/5 backdrop-blur-md p-6 rounded-3xl border border-white/10 shadow-2xl gap-2 items-center">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={28} className="text-secondary fill-secondary" />
                ))}
              </div>
              <span className="text-white text-4xl font-black ml-4 leading-none">5.0</span>
            </div>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white secondary-font mb-6"
          >
            Ce que disent nos <span className="text-secondary italic">Clients</span>
          </motion.h2>
          <motion.p
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
            className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed"
          >
            La satisfaction de nos clients est le socle de notre engagement. Découvrez les témoignages de ceux que nous avons accompagnés.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all group"
            >
              <Quote className="text-secondary mb-6 group-hover:scale-110 transition-transform" size={40} />
              <p className="text-white/80 text-lg italic mb-8 min-h-[100px]">
                "{t.text}"
              </p>
              <div className="flex justify-between items-center border-t border-white/10 pt-6">
                <span className="text-white font-bold">{t.name}</span>
                <div className="flex">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={14} className="text-secondary fill-secondary" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6 italic">Basé sur 38 avis certifiés sur Google My Business</p>
          <a href="#" className="inline-flex items-center gap-2 text-secondary font-bold hover:underline">
            Voir tous les avis sur Google
            <ArrowUp size={16} className="rotate-45" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

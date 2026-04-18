"use client";

import { motion } from "framer-motion";
import { Star, ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105" 
          style={{ 
            backgroundImage: "url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent lg:to-primary/20" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          {/* Social Proof Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-gold/30 px-4 py-2 rounded-full mb-8"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="text-secondary fill-secondary" />
              ))}
            </div>
            <span className="text-white text-sm font-medium">Cabinet Juridique 5 Étoiles</span>
          </motion.div>

          {/* Hero Content */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 secondary-font leading-tight"
          >
            Maître Lamouri <br />
            <span className="text-secondary">Imadeddine</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed"
          >
            Expertise juridique et défense de vos intérêts à Médéa. Nous transformons les défis juridiques complexes en solutions concrètes avec rigueur et confidentialité.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#contact" className="btn-primary flex items-center justify-center gap-2 py-4 px-8 text-lg bg-secondary text-primary hover:bg-white border-2 border-secondary">
              Prendre Rendez-vous
              <ArrowRight size={20} />
            </a>
            <a href="tel:+213773344890" className="btn-secondary flex items-center justify-center gap-2 py-4 px-8 text-lg text-white border-white hover:bg-white hover:text-primary">
              <ShieldCheck size={20} />
              Appeler Maintenant
            </a>
          </motion.div>

          {/* Stats/Features */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10"
          >
            <div>
              <p className="text-secondary text-2xl font-bold">5.0</p>
              <p className="text-gray-400 text-sm">Note Google</p>
            </div>
            <div>
              <p className="text-secondary text-2xl font-bold">15+</p>
              <p className="text-gray-400 text-sm">Années d'Expertise</p>
            </div>
            <div className="hidden md:block">
              <p className="text-secondary text-2xl font-bold">100%</p>
              <p className="text-gray-400 text-sm">Confidentialité</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating element for visual interest */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ 
          duration: 6, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute right-[10%] top-[20%] hidden lg:block w-32 h-32 border-2 border-gold/20 rounded-lg rotate-12"
      />
    </section>
  );
}

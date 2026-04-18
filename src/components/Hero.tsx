"use client";

import { motion } from "framer-motion";
import { Star, ArrowRight, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-24 overflow-hidden bg-background">
      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Content */}
          <div className="lg:col-span-6 lg:pr-8">
            {/* Social Proof Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm px-4 py-2 rounded-full mb-8"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="text-accent fill-accent" />
                ))}
              </div>
              <span className="text-primary text-sm font-semibold">Cabinet juridique 5 étoiles</span>
            </motion.div>

            {/* Hero Content */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-primary mb-6 leading-tight tracking-tight"
            >
              Maître Imadeddine <br className="hidden sm:block" />
              Lamouri
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-primary text-xl font-medium mb-4"
            >
              Expertise juridique et défense stratégique de vos intérêts à Médéa.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mb-10 max-w-lg leading-relaxed"
            >
              Nous transformons les défis juridiques complexes en solutions concrètes avec rigueur et confidentialité.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a href="#contact" className="btn-primary gap-2">
                Prendre rendez-vous
                <ArrowRight size={20} />
              </a>
              <a href="tel:+213773344890" className="btn-secondary gap-2 text-primary border-gray-300 hover:border-primary">
                <Phone size={20} />
                Appeler maintenant
              </a>
            </motion.div>

            {/* Stats/Features */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200"
            >
              <div>
                <p className="text-primary text-2xl font-bold">5.0</p>
                <p className="text-sm font-medium">Note Google</p>
              </div>
              <div>
                <p className="text-primary text-2xl font-bold">15+</p>
                <p className="text-sm font-medium">Années d'Expertise</p>
              </div>
              <div>
                <p className="text-primary text-2xl font-bold">100%</p>
                <p className="text-sm font-medium">Confidentialité</p>
              </div>
            </motion.div>
          </div>

          {/* Right Image */}
          <div className="lg:col-span-6 relative h-[600px] w-full rounded-[var(--border-radius-base)] overflow-hidden">
             <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute inset-0 bg-gradient-to-r from-background to-transparent z-10 w-1/4"
             />
             <motion.div
              initial={{ opacity: 0, x: 20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
             >
                <img 
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop" 
                  alt="Lady Justice"
                  className="w-full h-[600px] object-cover object-center rounded-[var(--border-radius-base)]"
                />
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#F8F9FB]">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-[#0B1C3D]/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left Content */}
          <div className="flex flex-col">
            {/* Name & Title */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-sm font-semibold uppercase tracking-[0.15em] text-[#C8A95E] mb-3"
            >
              Maître Imadeddine Lamouri
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl xl:text-6xl font-bold text-[#0B1C3D] leading-[1.1] tracking-tight mb-6"
            >
              Expertise juridique <br className="hidden sm:block" />
              <span className="text-[#C8A95E]">& défense</span> de vos intérêts à Médéa
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-lg text-slate-500 leading-relaxed mb-10 max-w-lg"
            >
              Nous transformons les défis juridiques complexes en solutions concrètes avec rigueur et confidentialité.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 mb-14"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-[#0B1C3D] text-white font-semibold px-8 py-4 rounded-xl hover:bg-[#0B1C3D]/90 transition-all duration-200 active:scale-95 shadow-lg shadow-[#0B1C3D]/20"
              >
                Prendre rendez-vous
                <ArrowRight size={18} />
              </a>
              <a
                href="tel:+213773344890"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0B1C3D] font-semibold px-8 py-4 rounded-xl border border-gray-200 hover:border-[#0B1C3D]/30 hover:bg-gray-50 transition-all duration-200 active:scale-95"
              >
                <Phone size={18} />
                Appeler maintenant
              </a>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200"
            >
              {[
                { value: "5.0", label: "Note Google" },
                { value: "15+", label: "Années d'Expertise" },
                { value: "100%", label: "Confidentialité" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-[#0B1C3D] leading-none mb-1.5">{stat.value}</p>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[580px] w-full rounded-2xl overflow-hidden hidden lg:block"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#F8F9FB] via-transparent to-transparent z-10 w-1/5" />
            <Image
              src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop"
              alt="Lady Justice — Cabinet Lamouri"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 0px, 50vw"
            />
            {/* Floating accent card */}
            <div className="absolute bottom-8 left-8 z-20 bg-white rounded-xl px-5 py-4 shadow-xl border border-gray-100">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#C8A95E] mb-0.5">Cabinet basé à</p>
              <p className="text-[#0B1C3D] font-bold text-sm">Médéa, Algérie</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

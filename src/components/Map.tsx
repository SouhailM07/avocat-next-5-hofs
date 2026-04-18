"use client";

import { motion } from "framer-motion";

export default function Map() {
  return (
    <section className="relative w-full h-[500px] border-y border-gray-200 p-0 m-0">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="w-full h-full"
      >
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m3!1m2!1s0x128eb8309df50269%3A0xc3afbf684aedc019!2sM%C3%A9d%C3%A9a!5e0!3m2!1sfr!2sdz!4v1709214532551!5m2!1sfr!2sdz" 
          className="w-full h-full border-0 filter grayscale contrast-125 opacity-90"
          allowFullScreen={true}
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          title="Carte de localisation du cabinet"
        ></iframe>
      </motion.div>
      
      {/* Subtle overlay to fade edges or enforce styling */}
      <div className="absolute inset-0 pointer-events-none mix-blend-overlay bg-primary/5"></div>
    </section>
  );
}

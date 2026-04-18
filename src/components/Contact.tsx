"use client";

import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            {/* Info Side */}
            <div className="w-full lg:w-2/5 bg-navy p-12 lg:p-16 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-8 secondary-font">Contactez-nous</h2>
                <p className="text-gray-400 mb-12 text-lg">
                  Nous sommes à votre disposition pour toute consultation juridique. N'hésitez pas à nous contacter par téléphone ou via le formulaire.
                </p>

                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10">
                      <Phone size={24} className="text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-gray-400 uppercase text-xs tracking-widest font-bold mb-1">Téléphone</h3>
                      <p className="text-xl font-bold">+213 773 34 48 90</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10">
                      <Clock size={24} className="text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-gray-400 uppercase text-xs tracking-widest font-bold mb-1">Horaires</h3>
                      <p className="text-xl font-bold">08:30 – 17:00</p>
                      <p className="text-secondary text-sm italic">Sur rendez-vous uniquement</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10">
                      <MapPin size={24} className="text-secondary" />
                    </div>
                    <div>
                      <h3 className="text-gray-400 uppercase text-xs tracking-widest font-bold mb-1">Localisation</h3>
                      <p className="text-xl font-bold">Médéa, Algérie</p>
                    </div>
                  </div>
                </div>

                <div className="mt-16 flex gap-4">
                  <a href="https://wa.me/213773344890" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white/20 p-4 rounded-xl border border-white/10 transition-all flex items-center gap-3 font-bold group">
                    <MessageSquare size={20} className="text-secondary group-hover:scale-110 transition-transform" />
                    WhatsApp
                  </a>
                </div>
              </div>

              {/* Decorative background element */}
              <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />
            </div>

            {/* Form Side */}
            <div className="w-full lg:w-3/5 p-12 lg:p-16">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-navy mb-2 uppercase tracking-wider">Votre Nom</label>
                    <input 
                      type="text" 
                      className="w-full bg-gray-50 border-gray-200 border-2 rounded-xl p-4 focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                      placeholder="Nom complet"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-navy mb-2 uppercase tracking-wider">Téléphone</label>
                    <input 
                      type="tel" 
                      className="w-full bg-gray-50 border-gray-200 border-2 rounded-xl p-4 focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                      placeholder="+213..."
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-navy mb-2 uppercase tracking-wider">Sujet</label>
                  <select className="w-full bg-gray-50 border-gray-200 border-2 rounded-xl p-4 focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all">
                    <option>Consultation Juridique</option>
                    <option>Affaire Civile</option>
                    <option>Affaire Pénale</option>
                    <option>Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-navy mb-2 uppercase tracking-wider">Message</label>
                  <textarea 
                    rows={5}
                    className="w-full bg-gray-50 border-gray-200 border-2 rounded-xl p-4 focus:ring-2 focus:ring-gold focus:border-gold outline-none transition-all"
                    placeholder="Comment pouvons-nous vous aider ?"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full btn-primary py-5 text-xl flex items-center justify-center gap-3 bg-navy text-white hover:bg-gold transition-all shadow-xl shadow-navy/10"
                >
                  Envoyer une demande
                  <Send size={24} />
                </motion.button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

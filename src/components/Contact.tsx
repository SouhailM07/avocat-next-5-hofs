"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", phone: "", service: "", message: "" });
      alert("Votre demande a été envoyée avec succès. Nous vous contacterons très prochainement.");
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="bg-[#F8F9FB]">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:pr-8"
          >
            <h2 className="mb-6 tracking-tight">Contactez-nous</h2>
            <p className="mb-10 text-lg leading-relaxed text-text-secondary">
              Prenez rendez-vous pour une consultation. Notre équipe est à votre disposition pour examiner votre dossier en toute confidentialité.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-[var(--border-radius-base)] flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-xl mb-1">Téléphone</h4>
                  <p className="text-text-secondary mb-1">Consultation et urgences</p>
                  <a href="tel:+213773344890" className="text-secondary font-semibold hover:underline">+213 773 34 48 90</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-[var(--border-radius-base)] flex items-center justify-center text-primary shadow-sm shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-xl mb-1">Localisation</h4>
                  <p className="text-text-secondary">
                    Cité des 300 logements, Bâtiment A<br />
                    Médéa, 26000, Algérie
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-[var(--border-radius-base)] flex items-center justify-center text-primary shadow-sm shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary text-xl mb-1">Horaires</h4>
                  <p className="text-text-secondary">
                    Dimanche - Jeudi : 08h30 - 17h00<br />
                    Vendredi - Samedi : Fermé
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-minimal border border-gray-100 bg-white"
          >
            <h3 className="mb-6 font-bold text-2xl">Demande de consultation</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold text-primary block">Nom et Prénom *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FB] border border-gray-200 rounded-[var(--border-radius-base)] focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                  placeholder="Votre nom complet"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-semibold text-primary block">Numéro de téléphone *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FB] border border-gray-200 rounded-[var(--border-radius-base)] focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
                  placeholder="ex: 0770 00 00 00"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-semibold text-primary block">Service juridique concerné *</label>
                <select
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FB] border border-gray-200 rounded-[var(--border-radius-base)] focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all appearance-none"
                >
                  <option value="" disabled>Sélectionnez un service</option>
                  <option value="penal">Droit Pénal</option>
                  <option value="civil">Droit Civil & Famille</option>
                  <option value="affaires">Droit des Affaires</option>
                  <option value="immobilier">Droit Immobilier</option>
                  <option value="autre">Autre demande</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-primary block">Message (Optionnel)</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-[#F8F9FB] border border-gray-200 rounded-[var(--border-radius-base)] focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all resize-none"
                  placeholder="Décrivez brièvement votre situation..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full gap-2 flex items-center justify-center text-lg mt-2"
              >
                {isSubmitting ? (
                  "Envoi en cours..."
                ) : (
                  <>
                    <Send size={20} />
                    Envoyer une demande
                  </>
                )}
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

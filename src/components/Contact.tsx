"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormData({ name: "", phone: "", service: "", message: "" });
      alert("Votre demande a été envoyée avec succès. Nous vous contacterons très prochainement.");
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputCls =
    "w-full px-4 py-3.5 bg-[#F8F9FB] border border-gray-200 rounded-xl text-sm text-[#0B1C3D] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#C8A95E]/40 focus:border-[#C8A95E] transition-all";

  return (
    <section id="contact" className="bg-[#F8F9FB] py-24">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        {/* Section label */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-[#C8A95E] mb-3">Nous contacter</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#0B1C3D] tracking-tight">
            Planifiez votre consultation
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

          {/* Left: Info — 2/5 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <p className="text-slate-500 text-base leading-relaxed mb-2">
              Prenez rendez-vous pour une consultation. Notre équipe est à votre disposition pour examiner votre dossier en toute confidentialité.
            </p>

            {[
              {
                icon: Phone,
                title: "Téléphone",
                sub: "Consultation et urgences",
                content: (
                  <a href="tel:+213773344890" className="text-[#C8A95E] font-semibold hover:underline text-sm">
                    +213 773 34 48 90
                  </a>
                ),
              },
              {
                icon: MapPin,
                title: "Localisation",
                sub: null,
                content: (
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Cité des 300 logements, Bâtiment A<br />
                    Médéa, 26000, Algérie
                  </p>
                ),
              },
              {
                icon: Clock,
                title: "Horaires",
                sub: null,
                content: (
                  <p className="text-slate-500 text-sm leading-relaxed">
                    Dimanche – Jeudi : 08h30 – 17h00<br />
                    <span className="text-slate-400">Vendredi – Samedi : Fermé</span>
                  </p>
                ),
              },
            ].map(({ icon: Icon, title, sub, content }) => (
              <div key={title} className="flex items-start gap-4 bg-white border border-gray-100 rounded-2xl p-5">
                <div className="w-11 h-11 rounded-xl bg-[#F8F9FB] flex items-center justify-center text-[#0B1C3D] shrink-0">
                  <Icon size={20} />
                </div>
                <div>
                  <h4 className="font-bold text-[#0B1C3D] text-sm mb-0.5">{title}</h4>
                  {sub && <p className="text-slate-400 text-xs mb-1">{sub}</p>}
                  {content}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Right: Form — 3/5 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white border border-gray-100 rounded-2xl p-8 shadow-sm"
          >
            <h3 className="text-xl font-bold text-[#0B1C3D] mb-6">Demande de consultation</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold text-[#0B1C3D] uppercase tracking-wider mb-2">
                  Nom et Prénom *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={inputCls}
                  placeholder="Votre nom complet"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-semibold text-[#0B1C3D] uppercase tracking-wider mb-2">
                  Numéro de téléphone *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputCls}
                  placeholder="ex: 0770 00 00 00"
                />
              </div>

              <div>
                <label htmlFor="service" className="block text-xs font-semibold text-[#0B1C3D] uppercase tracking-wider mb-2">
                  Service juridique concerné *
                </label>
                <select
                  id="service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={handleChange}
                  className={inputCls + " appearance-none cursor-pointer"}
                >
                  <option value="" disabled>Sélectionnez un service</option>
                  <option value="penal">Droit Pénal</option>
                  <option value="civil">Droit Civil & Famille</option>
                  <option value="affaires">Droit des Affaires</option>
                  <option value="immobilier">Droit Immobilier</option>
                  <option value="autre">Autre demande</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-[#0B1C3D] uppercase tracking-wider mb-2">
                  Message <span className="text-slate-400 font-normal normal-case tracking-normal">(Optionnel)</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className={inputCls + " resize-none"}
                  placeholder="Décrivez brièvement votre situation..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2 bg-[#0B1C3D] hover:bg-[#0B1C3D]/90 text-white font-semibold px-6 py-4 rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-60 mt-2 shadow-lg shadow-[#0B1C3D]/10"
              >
                {isSubmitting ? (
                  "Envoi en cours..."
                ) : (
                  <>
                    <Send size={18} />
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

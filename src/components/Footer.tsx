import { Globe, MessageCircle, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="text-2xl font-bold secondary-font">LAMOURI</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-secondary">
                Imadeddine - Avocat
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Cabinet juridique reconnu avec une réputation 5 étoiles, offrant des services professionnels et confidentiels à Médéa.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h3 className="text-lg font-bold mb-6 secondary-font border-b border-gold pb-2 inline-block">Plan du Site</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-secondary transition-colors">Accueil</a></li>
              <li><a href="#services" className="hover:text-secondary transition-colors">Domaines d'expertise</a></li>
              <li><a href="#about" className="hover:text-secondary transition-colors">À propos</a></li>
              <li><a href="#contact" className="hover:text-secondary transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1">
            <h3 className="text-lg font-bold mb-6 secondary-font border-b border-gold pb-2 inline-block">Coordonnées</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-secondary" />
                <span>+213 773 34 48 90</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-secondary" />
                <span>contact@avocat-lamouri.dz</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-secondary" />
                <span>Médéa, Algérie</span>
              </li>
            </ul>
          </div>

          {/* Social Socials */}
          <div className="col-span-1">
            <h3 className="text-lg font-bold mb-6 secondary-font border-b border-gold pb-2 inline-block">Suivez-nous</h3>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all">
                <Globe size={18} />
              </a>
              <a href="https://wa.me/213773344890" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Cabinet Lamouri Imadeddine. Tous droits réservés.
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

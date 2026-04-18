export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { name: "Accueil", href: "#" },
    { name: "Expertise", href: "#services" },
    { name: "À Propos", href: "#about" },
    { name: "Avis Clients", href: "#" },
  ];

  const legalLinks = [
    { name: "Mentions Légales", href: "#" },
    { name: "Politique de Confidentialité", href: "#" },
    { name: "Honoraires", href: "#" },
  ];

  return (
    <footer className="bg-primary text-white py-16 border-t border-white/10">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Logo & Description */}
          <div className="lg:col-span-1">
            <a href="#" className="flex flex-col mb-6">
              <span className="text-2xl font-bold tracking-tight text-white mb-1">
                LAMOURI
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-secondary">
                Imadeddine • Avocat
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Expertise juridique et défense stratégique de vos intérêts à Médéa. Nous transformons les défis complexes en solutions concrètes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Liens Utiles</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-secondary transition-colors text-sm font-medium">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Contact</h4>
            <ul className="space-y-4 text-sm font-medium text-gray-400">
              <li>
                <span className="block text-white mb-1">Adresse</span>
                Cité des 300 logements, Bâtiment A<br />Médéa, 26000, Algérie
              </li>
              <li>
                <span className="block text-white mb-1">Téléphone</span>
                <a href="tel:+213773344890" className="hover:text-secondary transition-colors">+213 773 34 48 90</a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white">Légal</h4>
            <ul className="space-y-4">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-secondary transition-colors text-sm font-medium">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm font-medium text-center md:text-left">
            &copy; {currentYear} Cabinet d'Avocat Lamouri Imadeddine. Tous droits réservés.
          </p>
          <p className="text-gray-500 text-sm font-medium">
            Conçu avec <span className="text-secondary">&hearts;</span> en Algérie
          </p>
        </div>
      </div>
    </footer>
  );
}

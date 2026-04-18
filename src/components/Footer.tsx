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
    <footer className="bg-[#0B1C3D] text-white py-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex flex-col mb-6 group">
              <span className="text-2xl font-bold tracking-tight text-white leading-none">LAMOURI</span>
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#C8A95E] mt-1">
                Imadeddine • Avocat
              </span>
            </a>
            <p className="text-slate-400 text-sm leading-relaxed">
              Expertise juridique et défense stratégique de vos intérêts à Médéa. Nous transformons les défis complexes en solutions concrètes.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Liens Utiles</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-[#C8A95E] transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <span className="block text-white font-medium text-xs uppercase tracking-wider mb-1.5">Adresse</span>
                Cité des 300 logements, Bâtiment A<br />Médéa, 26000, Algérie
              </li>
              <li>
                <span className="block text-white font-medium text-xs uppercase tracking-wider mb-1.5">Téléphone</span>
                <a href="tel:+213773344890" className="hover:text-[#C8A95E] transition-colors">
                  +213 773 34 48 90
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-6">Légal</h4>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-[#C8A95E] transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-medium text-center md:text-left">
            &copy; {currentYear} Cabinet d&apos;Avocat Lamouri Imadeddine. Tous droits réservés.
          </p>
          <p className="text-slate-500 text-sm font-medium">
            Conçu avec <span className="text-[#C8A95E]">&hearts;</span> en Algérie
          </p>
        </div>

      </div>
    </footer>
  );
}

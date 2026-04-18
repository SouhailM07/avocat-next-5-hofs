export default function Map() {
  return (
    <section className="h-[450px] w-full bg-gray-200 relative">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102715.71966144574!2d2.6582506390190505!3d36.265780516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128f117cbf1072d7%3A0xe53ef82bc590501f!2zTcOpZMOpYQ!5e0!3m2!1sfr!2sdz!4v1713430000000!5m2!1sfr!2sdz"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Localisation Cabinet Lamouri Imadeddine"
        className="grayscale hover:grayscale-0 transition-all duration-700"
      ></iframe>
      
      <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border-l-4 border-gold hidden md:block max-w-[280px]">
        <h3 className="text-navy font-bold text-lg mb-2 secondary-font">Notre Cabinet</h3>
        <p className="text-gray-600 text-sm mb-4">Situé stratégiquement à Médéa pour vous servir avec proximité.</p>
        <a 
          href="https://maps.google.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-secondary font-bold text-xs uppercase tracking-widest hover:underline"
        >
          Ouvrir dans Google Maps
        </a>
      </div>
    </section>
  );
}

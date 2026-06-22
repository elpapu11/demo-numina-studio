"use client";

const quickLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Piercing", href: "#piercing" },
  { label: "Tattoo", href: "#tattoo" },
  { label: "Ubicación", href: "#ubicacion" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  const handleClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-soft-black border-t border-deep-brown">
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-12">
        <div className="grid md:grid-cols-[3fr_2fr_2fr] gap-10">
          <div>
            <p className="font-cinzel text-lg tracking-[0.35em] text-light-text">NÚMINA</p>
            <p className="font-manrope text-sm text-warm-gray mt-2">Piercing &amp; Tattoo Studio</p>
          </div>
          <div>
            <p className="font-manrope text-sm font-medium text-light-text mb-4">Enlaces</p>
            <div className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                  className="font-manrope text-sm text-warm-gray hover:text-light-text transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p className="font-manrope text-sm font-medium text-light-text mb-4">Contacto</p>
            <div className="flex flex-col gap-2">
              <a href="https://wa.me/51992393169" target="_blank" rel="noopener noreferrer" className="font-manrope text-sm text-warm-gray hover:text-light-text transition-colors duration-300">
                WhatsApp: +51 992 393 169
              </a>
              <a href="https://www.instagram.com/numina_collective_/" target="_blank" rel="noopener noreferrer" className="font-manrope text-sm text-warm-gray hover:text-light-text transition-colors duration-300">
                Instagram: @numina_collective_
              </a>
              <p className="font-manrope text-sm text-warm-gray">La Molina, Lima</p>
            </div>
          </div>
        </div>
        <div className="border-t border-deep-brown mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-manrope text-[11px] text-warm-gray/60 text-center md:text-left">
            Demo no oficial. Imágenes usadas solo como referencia visual para propuesta privada.
          </p>
          <p className="font-manrope text-[11px] text-warm-gray/60">&copy; 2025 NÚMINA</p>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const columns = [
  ["/images/piercing.numinaaa.png", "/images/numina_collective__1697308577_3213579725469464655_527444027.jpg"],
  ["/images/piercing.imagen.png", "/images/numina_collective__1721945257_3420247171025369422_527444027.jpg"],
  ["/images/piercing.imagen (1).png", "/images/numina_collective__1741227610_3581999270888412941_527444027.jpg"],
  ["/images/piercing.imagen (2).png", "/images/numina_collective__1764090856_3773790082646819414_527444027.jpg"],
  ["/images/piercing.numinatattoostudio_1771283939_3834129754102843079_76222700196.jpg", "/images/nivloktattoo_1764460432_3776890309074542040_2336635470.jpg"],
  ["/images/piercing.numinatattoostudio_1780337405_3910075179727773894_76222700196.jpg", "/images/numinatattoostudio_1767909844_3805826078209276098_76222700196.jpg"],
];

const easePrimary: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) return;
      setScrollProgress(Math.min(window.scrollY / (maxScroll * 0.3), 1));
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getColumnFlex = (colIndex: number) => {
    if (scrollProgress <= 0) return 1;
    const isEven = colIndex % 2 === 0;
    const phase = Math.floor(scrollProgress * 3) % 2;
    const shouldExpand = isEven ? phase === 0 : phase === 1;
    const transitionProgress = (scrollProgress * 3) % 1;
    const eased = 1 - Math.pow(1 - transitionProgress, 3);
    return shouldExpand ? 1 + eased * 1.5 : 1 - eased * 0.5;
  };

  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Image Columns */}
      <div className="absolute inset-0 flex gap-0.5 z-0" style={{ filter: "brightness(0.35)" }}>
        {columns.map((col, colIndex) => (
          <div
            key={colIndex}
            className="flex flex-col gap-0.5 h-full overflow-hidden transition-all"
            style={{
              flex: getColumnFlex(colIndex),
              transitionDuration: "800ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            {col.map((src, imgIndex) => (
              <div key={imgIndex} className="flex-1 min-h-0">
                <img src={src} alt="" className="w-full h-full object-cover" loading={colIndex < 3 ? "eager" : "lazy"} />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(to bottom, rgba(17,17,17,0.7) 0%, rgba(17,17,17,0.4) 100%)" }} />

      {/* Content */}
      <div className="relative z-[2] text-center px-6 max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easePrimary }}>
          <span className="font-cinzel text-2xl md:text-4xl tracking-[0.35em] text-light-text">NÚMINA</span>
        </motion.div>

        <motion.h1 className="heading-1 text-light-text mt-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easePrimary, delay: 0.15 }}>
          Piercing &amp; Tattoo Studio en La Molina
        </motion.h1>

        <motion.p className="font-manrope text-base md:text-lg text-warm-gray mt-4 max-w-[480px] mx-auto" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easePrimary, delay: 0.3 }}>
          Diseño corporal, estilo y atención personalizada en C.C. La Rotonda.
        </motion.p>

        <motion.div className="mt-10 flex flex-col items-center gap-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: easePrimary, delay: 0.45 }}>
          <a href="https://wa.me/51992393169" target="_blank" rel="noopener noreferrer" className="btn-primary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            Cotizar por WhatsApp
          </a>
          <div className="flex flex-col sm:flex-row gap-3 mt-2">
            <a href="#dos-caminos" className="btn-secondary-light !py-3 !px-7">Explorar servicios</a>
            <a href="#estilo" className="btn-secondary-light !py-3 !px-7">Ayúdame a definir mi estilo</a>
          </div>
        </motion.div>
      </div>

      <motion.div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[2] hidden md:block" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}>
        <div className="w-px h-10 bg-warm-gray/50 animate-pulse-line" />
      </motion.div>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const easePrimary: [number, number, number, number] = [0.22, 1, 0.36, 1];

const tattooImages = [
  { src: "/images/numina_collective__1697308577_3213579725469464655_527444027.jpg", alt: "Tattoo rostros femeninos estilizados" },
  { src: "/images/nivloktattoo_1764460432_3776890309074542040_2336635470.jpg", alt: "Tattoo rosa roja realista" },
  { src: "/images/numina_collective__1721945257_3420247171025369422_527444027.jpg", alt: "Tattoo casco espartano 3D" },
  { src: "/images/numina_collective__1741227610_3581999270888412941_527444027.jpg", alt: "Tattoo gato realista" },
  { src: "/images/numinatattoostudio_1767909844_3805826078209276098_76222700196.jpg", alt: "Tattoo arcángel" },
  { src: "/images/numina_collective__1764090856_3773790082646819414_527444027.jpg", alt: "Tattoo máscara kitsune" },
];

export default function TattooSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tattoo" className="bg-ivory" ref={ref}>
      <div className="max-w-[640px] mx-auto px-6 pt-20 md:pt-28 pb-12 text-center">
        <motion.p className="section-label text-warm-brown" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary }}>TATTOO</motion.p>
        <motion.h2 className="heading-1 text-body-text mt-4" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.12 }}>Arte en la piel</motion.h2>
        <motion.p className="font-manrope text-base md:text-[1.0625rem] text-body-text/75 leading-relaxed mt-6 max-w-[560px] mx-auto" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.24 }}>
          No necesitas tener todo decidido. Comparte tu idea, referencias o intención visual y te ayudamos a definir el camino. Cada pieza es única, diseñada específicamente para ti.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.36 }} className="mt-8">
          <a href="https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20quiero%20cotizar%20un%20tattoo.%20Mi%20idea%20es%3A" target="_blank" rel="noopener noreferrer" className="btn-primary">Cotizar tattoo</a>
        </motion.div>
      </div>

      <div className="px-4 md:px-6 pb-20 md:pb-28 max-w-[1200px] mx-auto">
        {/* Desktop: 3 columns */}
        <div className="hidden md:grid grid-cols-3 gap-4">
          <div className="flex flex-col gap-4">
            <motion.div className="overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.4 }}>
              <img src={tattooImages[0].src} alt={tattooImages[0].alt} className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-400" />
              <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
            </motion.div>
            <motion.div className="overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.52 }}>
              <img src={tattooImages[1].src} alt={tattooImages[1].alt} className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-400" />
              <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
            </motion.div>
          </div>
          <div className="flex flex-col gap-4">
            <motion.div className="overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.48 }}>
              <img src={tattooImages[2].src} alt={tattooImages[2].alt} className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-400" />
              <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
            </motion.div>
            <motion.div className="overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.6 }}>
              <img src={tattooImages[3].src} alt={tattooImages[3].alt} className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-400" />
              <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
            </motion.div>
          </div>
          <div className="flex flex-col gap-4">
            <motion.div className="overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.56 }}>
              <img src={tattooImages[4].src} alt={tattooImages[4].alt} className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-400" />
              <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
            </motion.div>
            <motion.div className="overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.64 }}>
              <img src={tattooImages[5].src} alt={tattooImages[5].alt} className="w-full h-auto object-cover group-hover:scale-[1.03] transition-transform duration-400" />
              <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
            </motion.div>
          </div>
        </div>

        {/* Mobile: 2 columns */}
        <div className="md:hidden grid grid-cols-2 gap-3">
          {tattooImages.map((img, i) => (
            <motion.div key={i} className="aspect-square overflow-hidden rounded-editorial" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.4 + i * 0.1 }}>
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

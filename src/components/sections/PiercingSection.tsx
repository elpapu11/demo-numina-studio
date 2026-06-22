"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const easePrimary: [number, number, number, number] = [0.22, 1, 0.36, 1];

const galleryImages = [
  { src: "/images/piercing.numinaaa.png", alt: "Joya serpiente sobre pirita" },
  { src: "/images/piercing.imagen.png", alt: "Piercing oreja con zirconia cuadrada" },
  { src: "/images/piercing.imagen (2).png", alt: "Múltiples piercings con estrella" },
  { src: "/images/piercing.numinatattoostudio_1771283939_3834129754102843079_76222700196.jpg", alt: "Helix con ópalos azules" },
  { src: "/images/piercing.numinatattoostudio_1780337405_3910075179727773894_76222700196.jpg", alt: "Septum con zirconias" },
];

export default function PiercingSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="piercing" className="bg-soft-black" ref={ref}>
      <div className="max-w-[640px] mx-auto px-6 pt-20 md:pt-28 pb-12 text-center">
        <motion.p className="section-label text-champagne" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary }}>PIERCING</motion.p>
        <motion.h2 className="heading-1 text-light-text mt-4" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.12 }}>La joya en su lugar</motion.h2>
        <motion.p className="font-manrope text-base md:text-[1.0625rem] text-warm-gray leading-relaxed mt-6 max-w-[560px] mx-auto" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.24 }}>
          Piercings pensados desde la estética, la proporción y el cuidado del detalle. Cada pieza se selecciona para complementar tu anatomía y tu estilo personal.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.36 }} className="mt-8">
          <a href="https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20quiero%20consultar%20por%20piercing." target="_blank" rel="noopener noreferrer" className="btn-secondary-light">Consultar piercing por WhatsApp</a>
        </motion.div>
      </div>

      <div className="px-4 md:px-6 pb-20 md:pb-28 max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {galleryImages.slice(0, 3).map((img, i) => (
            <motion.div key={i} className="aspect-square overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, scale: 0.97 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.4 + i * 0.1 }}>
              <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400" />
              <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <motion.div className="md:col-span-2 aspect-[2/1] overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, scale: 0.97 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.7 }}>
            <img src={galleryImages[3].src} alt={galleryImages[3].alt} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400" />
            <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
          </motion.div>
          <motion.div className="aspect-square overflow-hidden rounded-editorial group relative" initial={{ opacity: 0, scale: 0.97 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.8 }}>
            <img src={galleryImages[4].src} alt={galleryImages[4].alt} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400" />
            <div className="absolute inset-0 bg-champagne/0 group-hover:bg-champagne/[0.08] transition-colors duration-400" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

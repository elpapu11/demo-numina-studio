"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const easePrimary: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function DosCaminos() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="dos-caminos" className="bg-cream" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 py-20 md:py-28">
        <motion.p className="section-label text-warm-brown text-center" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary }}>ELIGE TU CAMINO</motion.p>

        <motion.h2 className="heading-1 text-body-text text-center mt-4" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.12 }}>Dos formas de expresión</motion.h2>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8 mt-12">
          {/* Piercing Card */}
          <motion.div className="bg-ivory border border-warm-brown/10 rounded-editorial p-8 md:p-10 flex flex-col items-center text-center group hover:-translate-y-1 hover:border-warm-brown/20 transition-all duration-300" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.2 }}>
            <p className="section-label text-warm-brown">PIERCING</p>
            <p className="font-cormorant text-2xl font-normal text-body-text mt-2">by KRAUZER</p>
            <p className="font-manrope text-base text-warm-gray mt-3 max-w-[280px]">Perforaciones, estilo y asesoría para elegir la pieza adecuada.</p>
            <div className="w-full max-w-[280px] aspect-square mt-6 overflow-hidden rounded-editorial">
              <img src="/images/piercing.imagen (1).png" alt="Piercing con cluster de zirconias" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400" />
            </div>
            <a href="https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20quiero%20consultar%20por%20piercing." target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">Consultar piercing</a>
          </motion.div>

          {/* Tattoo Card */}
          <motion.div className="bg-ivory border border-warm-brown/10 rounded-editorial p-8 md:p-10 flex flex-col items-center text-center group hover:-translate-y-1 hover:border-warm-brown/20 transition-all duration-300" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.4 }}>
            <p className="section-label text-warm-brown">TATTOO</p>
            <p className="font-cormorant text-2xl font-normal text-body-text mt-2">by NIVLOK</p>
            <p className="font-manrope text-base text-warm-gray mt-3 max-w-[280px]">Piezas personalizadas, referencias y orientación para definir tu idea.</p>
            <div className="w-full max-w-[280px] aspect-square mt-6 overflow-hidden rounded-editorial">
              <img src="/images/numina_collective__1721945257_3420247171025369422_527444027.jpg" alt="Tattoo casco espartano realista" className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400" />
            </div>
            <a href="https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20quiero%20cotizar%20un%20tattoo." target="_blank" rel="noopener noreferrer" className="btn-primary mt-6">Cotizar tattoo</a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

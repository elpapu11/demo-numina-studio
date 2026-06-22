"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const easePrimary: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function Ubicacion() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ubicacion" className="bg-ivory" ref={ref}>
      <div className="max-w-[1200px] mx-auto px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-5 gap-8 md:gap-12 items-center">
          <motion.div className="md:col-span-2 order-2 md:order-1" initial={{ opacity: 0, x: -20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary }}>
            <p className="section-label text-warm-brown">UBICACIÓN</p>
            <h2 className="heading-2 text-body-text mt-4">Encuéntranos en La Molina</h2>
            <p className="font-manrope text-base text-body-text/75 leading-relaxed mt-6">
              Estamos en C.C. La Rotonda 2, un espacio accesible y cómodo en La Molina. Ven con confianza.
            </p>
            <div className="flex items-start gap-3 mt-8">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A3326" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 shrink-0">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <div>
                <p className="font-manrope text-base font-medium text-body-text">C.C. La Rotonda 2</p>
                <p className="font-manrope text-base font-medium text-body-text">Estudio 2087</p>
                <p className="font-manrope text-base font-medium text-body-text">La Molina, Lima</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <a href="https://www.google.com/maps/search/?api=1&query=C.C.+La+Rotonda+2,+La+Molina,+Lima" target="_blank" rel="noopener noreferrer" className="btn-primary">Cómo llegar</a>
              <a href="https://wa.me/51992393169" target="_blank" rel="noopener noreferrer" className="btn-secondary-dark">Escribir antes de venir</a>
            </div>
          </motion.div>

          <motion.div className="md:col-span-3 order-1 md:order-2" initial={{ opacity: 0, x: 20 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.2 }}>
            <div className="w-full h-[280px] md:h-[400px] border border-warm-brown/10 rounded-editorial overflow-hidden bg-warm-gray/10">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.5!2d-76.95!3d-12.08!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDA0JzQ4LjAiUyA3NsKwNTcnMDAuMCJX!5e0!3m2!1ses!2spe!4v1"
                width="100%" height="100%" style={{ border: 0, filter: "grayscale(30%)" }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación NÚMINA - C.C. La Rotonda 2, La Molina"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

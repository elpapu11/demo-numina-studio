"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const easePrimary: [number, number, number, number] = [0.22, 1, 0.36, 1];
const steps = [
  { num: "1", title: "Elige", desc: "Piercing o tattoo." },
  { num: "2", title: "Envía", desc: "Tu idea o referencia por WhatsApp." },
  { num: "3", title: "Indica", desc: "La zona del cuerpo." },
  { num: "4", title: "Recibe", desc: "Orientación del equipo." },
  { num: "5", title: "Coordina", desc: "Tu cita en La Molina." },
];

export default function ComoCotizar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="cotizar" className="bg-soft-black" ref={ref}>
      <div className="max-w-[900px] mx-auto px-6 py-20 md:py-28 text-center">
        <motion.p className="section-label text-champagne" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary }}>PROCESO</motion.p>
        <motion.h2 className="heading-1 text-light-text mt-4" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.12 }}>Cómo cotizar o reservar</motion.h2>
        <motion.p className="font-manrope text-base md:text-[1.0625rem] text-warm-gray mt-4 max-w-[480px] mx-auto" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.24 }}>
          Mientras más clara sea tu idea, más fluida será la orientación.
        </motion.p>

        {/* Desktop Steps */}
        <div className="hidden md:flex items-start justify-between mt-14 relative">
          <div className="absolute top-5 left-[10%] right-[10%] h-px bg-champagne/20" />
          {steps.map((step, i) => (
            <motion.div key={i} className="flex flex-col items-center relative z-10 flex-1 px-2" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.36 + i * 0.1 }}>
              <div className="w-10 h-10 rounded-full border border-champagne flex items-center justify-center bg-soft-black">
                <span className="font-manrope text-sm font-medium text-champagne">{step.num}</span>
              </div>
              <p className="font-manrope text-base font-medium text-light-text mt-4">{step.title}</p>
              <p className="font-manrope text-sm text-warm-gray mt-2 max-w-[140px]">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Mobile Steps */}
        <div className="md:hidden flex flex-col items-start mt-10 pl-4">
          {steps.map((step, i) => (
            <motion.div key={i} className="flex items-start gap-4 relative" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.36 + i * 0.1 }}>
              {i < steps.length - 1 && <div className="absolute left-5 top-10 w-px h-6 bg-champagne/20" />}
              <div className="w-10 h-10 rounded-full border border-champagne flex items-center justify-center bg-soft-black shrink-0">
                <span className="font-manrope text-sm font-medium text-champagne">{step.num}</span>
              </div>
              <div className="pb-8">
                <p className="font-manrope text-base font-medium text-light-text">{step.title}</p>
                <p className="font-manrope text-sm text-warm-gray mt-1">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.8 }} className="mt-12">
          <a href="https://wa.me/51992393169" target="_blank" rel="noopener noreferrer" className="btn-primary">Escribir por WhatsApp</a>
        </motion.div>
      </div>
    </section>
  );
}

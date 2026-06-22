"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const easePrimary: [number, number, number, number] = [0.22, 1, 0.36, 1];

const options = [
  { title: "Quiero hacerme un piercing", desc: "Pero no sé cuál elegir todavía.", href: "https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20quiero%20hacerme%20un%20piercing%20pero%20no%20s%C3%A9%20cu%C3%A1l%20elegir.%20%C2%BFPueden%20orientarme%3F" },
  { title: "Quiero un tattoo", desc: "Necesito definir el estilo primero.", href: "https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20quiero%20un%20tattoo%20pero%20necesito%20ayuda%20para%20definir%20el%20estilo.%20%C2%BFPueden%20orientarme%3F" },
  { title: "Tengo una referencia", desc: "Quiero ver si se puede adaptar.", href: "https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20tengo%20una%20referencia%20y%20quiero%20saber%20si%20se%20puede%20adaptar.%20%C2%BFPueden%20orientarme%3F" },
  { title: "Quiero algo pequeño y delicado", desc: "Una pieza sutil pero con significado.", href: "https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20quiero%20algo%20peque%C3%B1o%20y%20delicado%2C%20una%20pieza%20sutil%20pero%20con%20significado.%20%C2%BFPueden%20orientarme%3F" },
  { title: "Quiero una pieza más elaborada", desc: "Algo que requiera planificación.", href: "https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20quiero%20una%20pieza%20m%C3%A1s%20elaborada%20que%20requiera%20planificaci%C3%B3n.%20%C2%BFPueden%20orientarme%3F" },
  { title: "Quiero saber si mi idea se puede adaptar", desc: "Necesito validar mi concepto.", href: "https://wa.me/51992393169?text=Hola%20N%C3%9AMINA%2C%20tengo%20una%20idea%20y%20quiero%20saber%20si%20se%20puede%20adaptar.%20%C2%BFPueden%20orientarme%3F" },
];

export default function AyudaEstilo() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="estilo" className="bg-cream" ref={ref}>
      <div className="max-w-[800px] mx-auto px-6 py-20 md:py-28 text-center">
        <motion.p className="section-label text-warm-brown" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary }}>ORIENTACIÓN PERSONALIZADA</motion.p>
        <motion.h2 className="heading-1 text-body-text mt-4" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.12 }}>¿No sabes por dónde empezar?</motion.h2>
        <motion.p className="font-manrope text-base md:text-[1.0625rem] text-body-text/70 mt-4 max-w-[480px] mx-auto" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.24 }}>
          Si no tienes todo claro, empieza por una idea. Te ayudamos a ordenarla.
        </motion.p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-12 max-w-[640px] mx-auto">
          {options.map((opt, i) => (
            <motion.a key={i} href={opt.href} target="_blank" rel="noopener noreferrer" className="group bg-ivory border border-warm-brown/[0.12] rounded-editorial p-6 text-left cursor-pointer transition-all duration-250 hover:bg-soft-black hover:text-light-text hover:border-warm-brown hover:scale-[1.01]" initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.36 + i * 0.08 }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-champagne group-hover:bg-warm-brown transition-colors" />
                <span className="font-manrope text-sm font-medium text-body-text group-hover:text-light-text transition-colors">{opt.title}</span>
              </div>
              <p className="font-manrope text-sm text-warm-gray group-hover:text-warm-gray/70 transition-colors ml-4">{opt.desc}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

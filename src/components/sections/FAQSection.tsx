"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const easePrimary: [number, number, number, number] = [0.22, 1, 0.36, 1];

const faqs = [
  { q: "¿Cómo cotizo un piercing?", a: "Escríbenos por WhatsApp indicando qué tipo de piercing te interesa y la zona del cuerpo. Te orientamos sobre piezas, colocación y siguiente pasos." },
  { q: "¿Cómo cotizo un tattoo?", a: "Envíanos tu idea, referencias o intención visual por WhatsApp. Cuéntanos la zona del cuerpo y el tamaño aproximado. Te ayudamos a definir el camino." },
  { q: "¿Puedo pedir orientación antes de decidir?", a: "Por supuesto. Muchos clientes llegan con una idea general y nosotros les ayudamos a concretarla. Escribe por WhatsApp y conversamos." },
  { q: "¿Dónde están ubicados?", a: "Estamos en C.C. La Rotonda 2, Estudio 2087, La Molina, Lima. Es un espacio accesible y cómodo." },
  { q: "¿Puedo enviar referencias por WhatsApp?", a: "Sí, es la mejor forma de empezar. Imágenes, descripciones, moodboards — todo nos ayuda a entender lo que buscas." },
  { q: "¿Quién realiza los piercings?", a: "Los piercings son realizados por el equipo de KRAUZER en NÚMINA." },
  { q: "¿Quién realiza los tattoos?", a: "Los tattoos son realizados por el equipo de NIVLOK en NÚMINA." },
  { q: "¿Cómo confirmo mi cita?", a: "Una vez que coordinemos fecha y hora por WhatsApp, te indicamos cómo confirmar tu reserva." },
];

function FAQItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-warm-brown/10">
      <button onClick={onToggle} className="w-full flex items-center justify-between py-6 text-left cursor-pointer group">
        <span className="font-manrope text-base font-medium text-body-text pr-4 group-hover:text-warm-brown transition-colors">{question}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4A3326" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div className="overflow-hidden" style={{ maxHeight: isOpen ? "300px" : "0px", opacity: isOpen ? 1 : 0, transition: `max-height 400ms ease, opacity 300ms ease ${isOpen ? "100ms" : "0ms"}` }}>
        <p className="font-manrope text-sm text-body-text/70 leading-relaxed pb-6">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-cream" ref={ref}>
      <div className="max-w-[720px] mx-auto px-6 py-20 md:py-28">
        <motion.p className="section-label text-warm-brown text-center" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary }}>PREGUNTAS FRECUENTES</motion.p>
        <motion.h2 className="heading-1 text-body-text text-center mt-4" initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, ease: easePrimary, delay: 0.12 }}>Resolvemos tus dudas</motion.h2>
        <div className="mt-12">
          {faqs.map((faq, i) => (
            <motion.div key={i} initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ duration: 0.4, ease: easePrimary, delay: 0.24 + i * 0.06 }}>
              <FAQItem question={faq.q} answer={faq.a} isOpen={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

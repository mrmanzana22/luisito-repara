"use client";

import AnimatedSection from "./AnimatedSection";
import { Smartphone, Award, BookOpen } from "lucide-react";

const cards = [
  {
    icon: Smartphone,
    title: "Piensas que reparar es genial pero no sabes por donde empezar?",
    description:
      "Este curso es perfecto para ti, con lecciones faciles de seguir que te permitiran adquirir conocimientos desde cero hasta nivel profesional.",
  },
  {
    icon: Award,
    title: "Necesitas dinero extra o un nuevo comienzo?",
    description:
      "Certificarte como Tecnico en Reparacion de Dispositivos podria ser la solucion que necesitas para generar ingresos reales.",
  },
  {
    icon: BookOpen,
    title: "Quieres agregar reparacion a las ofertas de tu tienda?",
    description:
      "Este curso te ayudara a empezar a lograrlo. Empieza a generar ingresos adicionales en tan solo unas semanas.",
  },
];

export default function WhySection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-black mb-4">
            Quien puede tomar{" "}
            <span className="gradient-text">estos cursos?</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            No importa tu nivel de experiencia. Tenemos un camino para ti.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="group relative h-full p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-green-primary/30 transition-all duration-500 hover:bg-white/[0.04]">
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-b from-green-primary/5 to-transparent" />

                <div className="relative z-10">
                  <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-green-primary/10 group-hover:bg-green-primary/20 transition-colors duration-300 mb-6">
                    <card.icon
                      size={28}
                      className="text-green-primary"
                    />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-green-primary transition-colors duration-300">
                    {card.title}
                  </h3>
                  <p className="text-gray-400 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

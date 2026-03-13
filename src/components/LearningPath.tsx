"use client";

import AnimatedSection from "./AnimatedSection";
import { Monitor, CheckCircle, Award } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Monitor,
    title: "Elige tu formacion",
    description:
      "Comienza por elegir entre entrenamiento virtual o presencial segun tu disponibilidad y nivel.",
  },
  {
    number: "02",
    icon: CheckCircle,
    title: "Toma las clases en linea",
    description:
      "Avanza a tu propio ritmo siguiendo los videos de reparacion con instrucciones paso a paso.",
  },
  {
    number: "03",
    icon: Award,
    title: "Obten tu certificacion",
    description:
      "Recibiras certificados enmarcables e insignias digitales para compartir en tus redes sociales.",
  },
];

export default function LearningPath() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-primary/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-green-primary text-sm font-bold tracking-widest uppercase">
            Como funciona
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4">
            Elige tu camino de{" "}
            <span className="gradient-text">formacion</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-px bg-gradient-to-r from-green-primary/20 via-green-primary/40 to-green-primary/20" />

          {steps.map((step, i) => (
            <AnimatedSection key={i} delay={i * 0.2} className="text-center">
              {/* Number circle */}
              <div className="relative inline-flex items-center justify-center w-32 h-32 mb-8">
                <div className="absolute inset-0 rounded-full border-2 border-green-primary/20" />
                <div className="absolute inset-2 rounded-full bg-green-primary/5" />
                <div className="relative flex flex-col items-center">
                  <step.icon size={28} className="text-green-primary mb-1" />
                  <span className="text-xs font-bold text-green-primary/60">
                    PASO {step.number}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-400 max-w-xs mx-auto">
                {step.description}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

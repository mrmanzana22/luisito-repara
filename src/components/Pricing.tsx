"use client";

import AnimatedSection from "./AnimatedSection";
import { Check, Zap, Crown, Star } from "lucide-react";

const plans = [
  {
    name: "Basico",
    price: "97",
    currency: "USD",
    description: "Ideal para comenzar tu camino en reparacion",
    icon: Zap,
    features: [
      "Acceso al curso de Pantallas iPhone",
      "23 lecciones en video HD",
      "Certificado digital",
      "Acceso de por vida",
      "Grupo de WhatsApp",
    ],
    cta: "Empezar Ahora",
    featured: false,
  },
  {
    name: "Profesional",
    price: "247",
    currency: "USD",
    description: "Para quienes quieren dominar la reparacion",
    icon: Crown,
    features: [
      "Todo lo del plan Basico",
      "Curso Presencial (2 dias)",
      "Kit de herramientas incluido",
      "Mentoria personalizada",
      "Certificacion profesional",
      "Soporte prioritario 6 meses",
    ],
    cta: "Elegir Profesional",
    featured: true,
  },
  {
    name: "Master",
    price: "497",
    currency: "USD",
    description: "Conviertete en un experto certificado",
    icon: Star,
    features: [
      "Todo lo del plan Profesional",
      "Microsoldadura avanzada",
      "Acceso a todos los cursos futuros",
      "Mentoria 1-a-1 con Luis",
      "Certificacion internacional",
      "Soporte de por vida",
      "Red de tecnicos profesionales",
    ],
    cta: "Ser Master",
    featured: false,
  },
];

export default function Pricing() {
  return (
    <section id="precios" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-primary/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-green-primary text-sm font-bold tracking-widest uppercase">
            Precios
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4">
            Invierte en tu <span className="gradient-text">futuro</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Elige el plan que mejor se adapte a tus metas profesionales.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {plans.map((plan, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div
                className={`relative h-full rounded-2xl p-8 transition-all duration-500 ${
                  plan.featured
                    ? "bg-gradient-to-b from-green-primary/10 to-green-primary/[0.02] border-2 border-green-primary/30 scale-[1.02] glow-green"
                    : "bg-white/[0.02] border border-white/5 hover:border-white/10"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-green-primary text-white text-xs font-bold rounded-full">
                    MAS POPULAR
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      plan.featured
                        ? "bg-green-primary/20"
                        : "bg-white/5"
                    }`}
                  >
                    <plan.icon
                      size={20}
                      className={
                        plan.featured ? "text-green-primary" : "text-gray-400"
                      }
                    />
                  </div>
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                </div>

                <p className="text-sm text-gray-400 mb-6">
                  {plan.description}
                </p>

                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-sm text-gray-500">$</span>
                  <span className="text-5xl font-black">{plan.price}</span>
                  <span className="text-sm text-gray-500 ml-1">
                    {plan.currency}
                  </span>
                </div>

                <button
                  className={`w-full py-4 rounded-xl font-bold text-sm transition-all duration-300 mb-8 ${
                    plan.featured
                      ? "bg-green-primary hover:bg-green-dark text-white hover:shadow-[0_0_30px_rgba(53,165,51,0.5)]"
                      : "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-green-primary/30"
                  }`}
                >
                  {plan.cta}
                </button>

                <ul className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <Check
                        size={16}
                        className={`mt-0.5 shrink-0 ${
                          plan.featured
                            ? "text-green-primary"
                            : "text-gray-500"
                        }`}
                      />
                      <span className="text-sm text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

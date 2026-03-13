"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="relative rounded-3xl p-12 sm:p-16 text-center overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-green-primary/20 via-green-primary/10 to-transparent rounded-3xl" />
            <div className="absolute inset-0 border border-green-primary/20 rounded-3xl" />

            {/* Floating particles */}
            <motion.div
              animate={{ y: [-10, 10, -10], x: [-5, 5, -5] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute top-8 left-12 w-2 h-2 bg-green-primary/40 rounded-full"
            />
            <motion.div
              animate={{ y: [10, -10, 10], x: [5, -5, 5] }}
              transition={{ duration: 8, repeat: Infinity }}
              className="absolute bottom-12 right-16 w-3 h-3 bg-green-light/30 rounded-full"
            />
            <motion.div
              animate={{ y: [-15, 15, -15] }}
              transition={{ duration: 7, repeat: Infinity }}
              className="absolute top-1/2 right-8 w-1.5 h-1.5 bg-green-primary/50 rounded-full"
            />

            <div className="relative z-10">
              <h2 className="text-3xl sm:text-5xl font-black mb-6">
                Vamos a ayudarte a emprender{" "}
                <span className="gradient-text">tu nuevo camino hoy!</span>
              </h2>
              <p className="text-lg text-gray-400 max-w-xl mx-auto mb-10">
                Registrate y obten acceso inmediato a cursos de capacitacion en
                linea. Tu futuro como tecnico profesional comienza aqui.
              </p>

              <a
                href="#precios"
                className="group inline-flex items-center gap-3 px-10 py-5 bg-green-primary hover:bg-green-dark text-white font-bold text-lg rounded-xl transition-all duration-300 hover:shadow-[0_0_40px_rgba(53,165,51,0.5)] hover:scale-105"
              >
                Inscribirse Ahora
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

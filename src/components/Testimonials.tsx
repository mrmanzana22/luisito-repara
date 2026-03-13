"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Carlos M.",
    role: "Tecnico Certificado",
    text: "Gracias a Luisito Repara pude abrir mi propio taller de reparacion. Las lecciones son claras y el contenido es de primera calidad.",
    rating: 5,
  },
  {
    name: "Maria G.",
    role: "Estudiante",
    text: "Nunca pense que podria reparar un iPhone yo misma. Despues de 3 semanas ya estaba haciendo cambios de pantalla como una profesional.",
    rating: 5,
  },
  {
    name: "Andres R.",
    role: "Dueno de Tienda",
    text: "Agregue reparacion de dispositivos a mi negocio gracias a este curso. Los ingresos extras han sido increibles.",
    rating: 5,
  },
  {
    name: "Laura P.",
    role: "Emprendedora",
    text: "La calidad de ensenanza de Luis es incomparable. Su experiencia internacional se nota en cada leccion.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonios" className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-green-primary text-sm font-bold tracking-widest uppercase">
            Testimonios
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4">
            Lo que dicen nuestros{" "}
            <span className="gradient-text">estudiantes</span>
          </h2>
        </AnimatedSection>

        {/* Carousel */}
        <div className="relative max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="relative p-8 sm:p-12 rounded-2xl bg-white/[0.02] border border-white/5"
            >
              {/* Quote icon */}
              <Quote
                size={48}
                className="absolute top-6 right-6 text-green-primary/10"
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map(
                  (_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="text-yellow-400 fill-yellow-400"
                    />
                  )
                )}
              </div>

              {/* Text */}
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-8 italic">
                &ldquo;{testimonials[current].text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-green-primary/20 flex items-center justify-center">
                  <span className="text-green-primary font-bold">
                    {testimonials[current].name[0]}
                  </span>
                </div>
                <div>
                  <div className="font-bold">{testimonials[current].name}</div>
                  <div className="text-sm text-gray-500">
                    {testimonials[current].role}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full border border-white/10 hover:border-green-primary/50 hover:bg-green-primary/5 transition-all duration-300"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    i === current
                      ? "bg-green-primary w-8"
                      : "bg-white/20 hover:bg-white/40"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-full border border-white/10 hover:border-green-primary/50 hover:bg-green-primary/5 transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

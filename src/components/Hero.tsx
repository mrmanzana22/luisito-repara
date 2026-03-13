"use client";

import { motion } from "framer-motion";
import { ChevronDown, Play } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a1a0a] to-black" />

      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(53,165,51,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(53,165,51,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Floating green orbs */}
      <motion.div
        animate={{ y: [-20, 20, -20], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-primary/10 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{ y: [20, -20, 20], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-green-light/10 rounded-full blur-[100px]"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-primary/30 bg-green-primary/5 mb-8"
        >
          <span className="w-2 h-2 bg-green-primary rounded-full animate-pulse" />
          <span className="text-sm text-green-primary font-medium">
            Subcampeon Mundial en China
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.1] mb-6"
        >
          Conviertete en un{" "}
          <span className="gradient-text">profesional experto</span> en
          reparacion de dispositivos
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10"
        >
          Cursos de capacitacion virtuales y presenciales, disenados para iniciar
          tu negocio en la reparacion de dispositivos moviles.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#precios"
            className="group px-8 py-4 bg-green-primary hover:bg-green-dark text-white font-bold text-lg rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(53,165,51,0.5)] hover:scale-105"
          >
            Comenzar Ahora
          </a>
          <a
            href="#cursos"
            className="group flex items-center gap-3 px-8 py-4 border border-white/10 hover:border-green-primary/50 text-white font-medium text-lg rounded-xl transition-all duration-300 hover:bg-white/5"
          >
            <span className="w-10 h-10 flex items-center justify-center rounded-full bg-green-primary/20 group-hover:bg-green-primary/30 transition-colors">
              <Play size={16} className="text-green-primary ml-0.5" />
            </span>
            Ver Cursos
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex items-center justify-center gap-8 sm:gap-16 mt-16 pt-8 border-t border-white/5"
        >
          {[
            { number: "500+", label: "Estudiantes" },
            { number: "23", label: "Lecciones" },
            { number: "98%", label: "Satisfaccion" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-green-primary">
                {stat.number}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown size={24} className="text-green-primary/50" />
      </motion.div>
    </section>
  );
}

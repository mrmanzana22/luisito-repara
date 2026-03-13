"use client";

import AnimatedSection from "./AnimatedSection";
import { Trophy, Globe, Users, Wrench } from "lucide-react";

const achievements = [
  { icon: Trophy, label: "Subcampeon Mundial", detail: "Representando a Colombia en China" },
  { icon: Globe, label: "Reconocimiento Internacional", detail: "Experiencia global" },
  { icon: Users, label: "500+ Estudiantes", detail: "Comunidad en crecimiento" },
  { icon: Wrench, label: "Anos de Experiencia", detail: "Tecnico certificado" },
];

export default function About() {
  return (
    <section id="sobre-mi" className="relative py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <AnimatedSection direction="left">
            <div className="relative">
              {/* Main image placeholder */}
              <div className="relative w-full aspect-[3/4] max-w-md mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 border border-white/5">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto rounded-full bg-green-primary/10 flex items-center justify-center mb-4">
                      <span className="text-5xl font-black text-green-primary">LT</span>
                    </div>
                    <p className="text-gray-500 text-sm">Luis Torres</p>
                  </div>
                </div>

                {/* Green accent border */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-primary to-green-light" />
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 lg:right-8 bg-black border border-green-primary/30 rounded-xl p-4 glow-green">
                <div className="flex items-center gap-3">
                  <Trophy size={24} className="text-green-primary" />
                  <div>
                    <div className="text-sm font-bold">Subcampeon</div>
                    <div className="text-xs text-gray-400">Mundial - China</div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Text side */}
          <AnimatedSection direction="right">
            <span className="text-green-primary text-sm font-bold tracking-widest uppercase">
              Conoce al Instructor
            </span>
            <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-6">
              Luis <span className="gradient-text">Torres</span>
            </h2>

            <div className="space-y-4 text-gray-400 leading-relaxed mb-8">
              <p>
                Habia una vez un joven campesino que crecio entre montanas y
                cafetales, con las manos llenas de suenos y el corazon lleno de
                determinacion.
              </p>
              <p>
                Con pasion y dedicacion, Luis represento a Colombia en China y
                logro alcanzar el titulo de subcampeon mundial en reparacion de
                dispositivos moviles.
              </p>
              <p>
                Hoy, Luis no solo es un tecnico experto, sino un mentor que
                comparte su conocimiento con una comunidad creciente de futuros
                profesionales en reparacion.
              </p>
            </div>

            {/* Achievement grid */}
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-green-primary/20 transition-colors duration-300"
                >
                  <item.icon size={20} className="text-green-primary mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-white">{item.label}</div>
                    <div className="text-xs text-gray-500">{item.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

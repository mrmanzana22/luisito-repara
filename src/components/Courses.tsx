"use client";

import AnimatedSection from "./AnimatedSection";
import { Clock, BookOpen, Monitor, Users } from "lucide-react";

const courses = [
  {
    tag: "VIRTUAL",
    title: "Reparacion de Pantalla iPhone",
    lessons: "23 Lecciones",
    level: "Todos los niveles",
    icon: Monitor,
    featured: true,
  },
  {
    tag: "PRESENCIAL",
    title: "Curso de Pantallas",
    lessons: "2 Dias Intensivos",
    level: "Intermedio",
    icon: Users,
    location: "Medellin",
    featured: false,
  },
  {
    tag: "PROXIMAMENTE",
    title: "Microsoldadura Avanzada",
    lessons: "Contenido en desarrollo",
    level: "Avanzado",
    icon: BookOpen,
    featured: false,
  },
];

export default function Courses() {
  return (
    <section id="cursos" className="relative py-24">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-primary/[0.02] to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-16">
          <span className="text-green-primary text-sm font-bold tracking-widest uppercase">
            Academia Online
          </span>
          <h2 className="text-4xl sm:text-5xl font-black mt-3 mb-4">
            Nuestros <span className="gradient-text">Cursos</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Desde reparaciones basicas hasta tecnicas avanzadas de
            microsoldadura. Aprende a tu ritmo.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div
                className={`group relative h-full rounded-2xl overflow-hidden transition-all duration-500 hover:scale-[1.02] ${
                  course.featured
                    ? "bg-gradient-to-b from-green-primary/10 to-green-primary/[0.02] border border-green-primary/20"
                    : "bg-white/[0.02] border border-white/5 hover:border-white/10"
                }`}
              >
                {/* Course image placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <course.icon
                    size={48}
                    className="text-green-primary/30 group-hover:text-green-primary/50 transition-colors duration-500"
                  />

                  {/* Tag */}
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 text-xs font-bold rounded-full ${
                      course.tag === "VIRTUAL"
                        ? "bg-green-primary text-white"
                        : course.tag === "PRESENCIAL"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-700 text-gray-300"
                    }`}
                  >
                    {course.tag}
                  </span>

                  {course.featured && (
                    <span className="absolute top-4 right-4 px-3 py-1 text-xs font-bold rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                      POPULAR
                    </span>
                  )}
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-green-primary transition-colors">
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={14} />
                      {course.lessons}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} />
                      {course.level}
                    </span>
                  </div>

                  {course.location && (
                    <span className="inline-block text-xs text-green-primary bg-green-primary/10 px-3 py-1 rounded-full mb-4">
                      {course.location}
                    </span>
                  )}

                  <button
                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 ${
                      course.featured
                        ? "bg-green-primary hover:bg-green-dark text-white hover:shadow-[0_0_20px_rgba(53,165,51,0.4)]"
                        : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                    }`}
                  >
                    {course.tag === "PROXIMAMENTE" ? "Notificarme" : "Unirse"}
                  </button>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

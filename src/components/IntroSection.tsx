"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const repairSteps = [
  { label: "DIAGNOSTICO", detail: "Identificar la falla en el circuito" },
  { label: "MICROSOLDADURA", detail: "Precision a nivel componente" },
  { label: "REBALLING", detail: "Reemplazar conexiones BGA" },
  { label: "RESTAURACION", detail: "Dispositivo funcionando como nuevo" },
];

export default function IntroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scroll-driven animations
  const questionOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const questionScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);
  const questionY = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

  const zoomScale = useTransform(scrollYProgress, [0.1, 0.4], [1, 8]);
  const zoomOpacity = useTransform(scrollYProgress, [0.1, 0.2, 0.35, 0.45], [0, 1, 1, 0]);

  const stepsOpacity = useTransform(scrollYProgress, [0.35, 0.42, 0.62, 0.68], [0, 1, 1, 0]);
  const stepsY = useTransform(scrollYProgress, [0.35, 0.42], [60, 0]);

  const step1Opacity = useTransform(scrollYProgress, [0.38, 0.43], [0, 1]);
  const step2Opacity = useTransform(scrollYProgress, [0.43, 0.48], [0, 1]);
  const step3Opacity = useTransform(scrollYProgress, [0.48, 0.53], [0, 1]);
  const step4Opacity = useTransform(scrollYProgress, [0.53, 0.58], [0, 1]);
  const stepOpacities = [step1Opacity, step2Opacity, step3Opacity, step4Opacity];

  const finalOpacity = useTransform(scrollYProgress, [0.72, 0.82], [0, 1]);
  const finalScale = useTransform(scrollYProgress, [0.72, 0.85], [0.9, 1]);

  return (
    <div ref={containerRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        {/* Layer 1: The Question */}
        <motion.div
          style={{ opacity: questionOpacity, scale: questionScale, y: questionY }}
          className="absolute inset-0 flex flex-col items-center justify-center z-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-center"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black leading-[1.05] mb-6">
              <span className="text-white">Quieres aprender</span>
              <br />
              <span className="gradient-text">a reparar?</span>
            </h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex items-center justify-center gap-2 text-gray-500 mt-8"
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M19 12l-7 7-7-7" />
                </svg>
              </motion.div>
              <span className="text-sm">Descubre como</span>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Layer 2: Zoom into motherboard */}
        <motion.div
          style={{ opacity: zoomOpacity, scale: zoomScale }}
          className="absolute inset-0 flex items-center justify-center z-10"
        >
          {/* Motherboard schematic SVG */}
          <svg
            viewBox="0 0 400 400"
            className="w-[500px] h-[500px]"
            style={{ filter: "drop-shadow(0 0 20px rgba(53,165,51,0.3))" }}
          >
            {/* IC Chip outline */}
            <rect x="150" y="150" width="100" height="100" rx="2"
              fill="rgba(53,165,51,0.05)" stroke="rgba(53,165,51,0.4)" strokeWidth="0.8" />
            <text x="200" y="205" textAnchor="middle" fill="rgba(53,165,51,0.4)"
              fontSize="8" fontFamily="monospace">A17 PRO</text>

            {/* BGA pads inside chip */}
            {Array.from({ length: 8 }).map((_, r) =>
              Array.from({ length: 8 }).map((_, c) => (
                <circle key={`${r}-${c}`}
                  cx={160 + c * 11.5} cy={160 + r * 11.5} r="2"
                  fill="rgba(53,165,51,0.2)" />
              ))
            )}

            {/* Pin 1 marker */}
            <circle cx="156" cy="156" r="3" fill="rgba(53,165,51,0.5)" />

            {/* Traces coming out of chip */}
            {/* Top traces */}
            <line x1="170" y1="150" x2="170" y2="100" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />
            <line x1="185" y1="150" x2="185" y2="90" stroke="rgba(53,165,51,0.25)" strokeWidth="0.6" />
            <line x1="200" y1="150" x2="200" y2="80" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />
            <line x1="215" y1="150" x2="215" y2="95" stroke="rgba(53,165,51,0.25)" strokeWidth="0.6" />
            <line x1="230" y1="150" x2="230" y2="105" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />

            {/* Bottom traces */}
            <line x1="170" y1="250" x2="170" y2="300" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />
            <line x1="190" y1="250" x2="190" y2="320" stroke="rgba(53,165,51,0.25)" strokeWidth="0.6" />
            <line x1="210" y1="250" x2="210" y2="310" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />
            <line x1="230" y1="250" x2="230" y2="295" stroke="rgba(53,165,51,0.25)" strokeWidth="0.6" />

            {/* Left traces with bends */}
            <polyline points="150,170 110,170 110,130 70,130"
              fill="none" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />
            <polyline points="150,190 100,190 100,220 60,220"
              fill="none" stroke="rgba(53,165,51,0.25)" strokeWidth="0.6" />
            <polyline points="150,210 90,210 90,280 50,280"
              fill="none" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />

            {/* Right traces with bends */}
            <polyline points="250,170 290,170 290,120 340,120"
              fill="none" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />
            <polyline points="250,200 300,200 300,160 350,160"
              fill="none" stroke="rgba(53,165,51,0.25)" strokeWidth="0.6" />
            <polyline points="250,230 310,230 310,300 360,300"
              fill="none" stroke="rgba(53,165,51,0.3)" strokeWidth="0.6" />

            {/* SMD components */}
            <rect x="55" y="125" width="12" height="6" rx="1"
              fill="rgba(53,165,51,0.1)" stroke="rgba(53,165,51,0.3)" strokeWidth="0.4" />
            <rect x="45" y="215" width="10" height="5" rx="1"
              fill="rgba(53,165,51,0.1)" stroke="rgba(53,165,51,0.3)" strokeWidth="0.4" />
            <rect x="335" y="115" width="12" height="6" rx="1"
              fill="rgba(53,165,51,0.1)" stroke="rgba(53,165,51,0.3)" strokeWidth="0.4" />
            <rect x="345" y="155" width="10" height="5" rx="1"
              fill="rgba(53,165,51,0.1)" stroke="rgba(53,165,51,0.3)" strokeWidth="0.4" />

            {/* Vias */}
            {[
              [110, 130], [100, 220], [90, 280], [290, 120], [300, 160], [310, 300],
              [170, 100], [200, 80], [230, 105], [170, 300], [210, 310],
              [80, 170], [320, 250], [130, 300], [270, 90],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="3.5" fill="none"
                  stroke="rgba(53,165,51,0.35)" strokeWidth="0.6" />
                <circle cx={cx} cy={cy} r="1.5" fill="rgba(53,165,51,0.15)" />
              </g>
            ))}

            {/* Smaller secondary chip */}
            <rect x="40" y="270" width="30" height="20" rx="1"
              fill="rgba(53,165,51,0.04)" stroke="rgba(53,165,51,0.25)" strokeWidth="0.5" />
            <text x="55" y="282" textAnchor="middle" fill="rgba(53,165,51,0.25)"
              fontSize="5" fontFamily="monospace">NAND</text>

            <rect x="340" y="290" width="30" height="20" rx="1"
              fill="rgba(53,165,51,0.04)" stroke="rgba(53,165,51,0.25)" strokeWidth="0.5" />
            <text x="355" y="302" textAnchor="middle" fill="rgba(53,165,51,0.25)"
              fontSize="5" fontFamily="monospace">PMU</text>

            {/* Animated data pulse lines */}
            <line x1="200" y1="80" x2="200" y2="150" stroke="rgba(14,214,167,0.5)" strokeWidth="1.2"
              strokeDasharray="4 8" strokeDashoffset="0">
              <animate attributeName="stroke-dashoffset" values="0;-12" dur="1.5s" repeatCount="indefinite" />
            </line>
            <line x1="250" y1="200" x2="350" y2="160" stroke="rgba(14,214,167,0.4)" strokeWidth="1"
              strokeDasharray="3 6" strokeDashoffset="0">
              <animate attributeName="stroke-dashoffset" values="0;-9" dur="2s" repeatCount="indefinite" />
            </line>
            <line x1="150" y1="190" x2="60" y2="220" stroke="rgba(14,214,167,0.4)" strokeWidth="1"
              strokeDasharray="3 6" strokeDashoffset="0">
              <animate attributeName="stroke-dashoffset" values="0;-9" dur="1.8s" repeatCount="indefinite" />
            </line>
          </svg>
        </motion.div>

        {/* Layer 3: Repair process steps */}
        <motion.div
          style={{ opacity: stepsOpacity, y: stepsY }}
          className="absolute inset-0 flex items-center justify-center z-15"
        >
          <div className="max-w-4xl mx-auto px-4">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {repairSteps.map((step, i) => (
                <motion.div
                  key={i}
                  style={{ opacity: stepOpacities[i] }}
                  className="text-center p-6 rounded-2xl border border-green-primary/20 bg-black/60 backdrop-blur-sm"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-green-primary/30 flex items-center justify-center">
                    <span className="text-2xl font-black text-green-primary">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-green-primary tracking-widest mb-2">
                    {step.label}
                  </h3>
                  <p className="text-xs text-gray-400">{step.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Layer 4: Transition text */}
        <motion.div
          style={{ opacity: finalOpacity, scale: finalScale }}
          className="absolute inset-0 flex items-center justify-center z-20"
        >
          <div className="text-center">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6">
              <span className="text-white">Nosotros te</span>
              <br />
              <span className="gradient-text">ensenamos.</span>
            </h2>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-green-primary/50 mt-4"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mx-auto">
                <path d="M12 5v14M19 12l-7 7-7-7" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

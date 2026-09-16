"use client";

import { motion } from "framer-motion";
import { MapPin, Rocket, Wrench, Globe } from "lucide-react";

const values = [
  {
    icon: Rocket,
    label: "3 SaaS en producción",
    description: "No hacemos demos: operamos productos reales con usuarios.",
  },
  {
    icon: Globe,
    label: "Cloud Native",
    description: "Infraestructura moderna, escalable desde el día uno.",
  },
  {
    icon: Wrench,
    label: "Metodologías Ágiles",
    description: "Iteramos rápido, entregamos valor constante.",
  },
  {
    icon: MapPin,
    label: "Buenos Aires",
    description: "Base en Argentina, trabajo sin fronteras.",
  },
];

export function About() {
  return (
    <section id="nosotros" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-medium text-accent tracking-widest uppercase">
              Nosotros
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-ink mt-3 tracking-tight">
              Software que nace
              <br />
              de problemas reales
            </h2>
            <div className="mt-6 space-y-4 text-ink-secondary leading-relaxed">
              <p>
                Somos <strong className="text-ink font-medium">Desarrollo sin Fronteras</strong>,
                una Software Factory con base en Buenos Aires.
                No nos limitamos a un solo tipo de proyecto — construimos
                lo que haga falta para resolver el problema.
              </p>
              <p>
                Nuestro enfoque es simple: entender el problema de verdad,
                elegir la tecnología correcta (no la de moda), y entregar
                software que funcione en producción, no solo en demos.
              </p>
              <p>
                La mejor prueba de lo que podemos hacer por vos son nuestros
                propios productos: <strong className="text-ink font-medium">LegalIA</strong>,{" "}
                <strong className="text-ink font-medium">ConsorcioTrust</strong> y{" "}
                <strong className="text-ink font-medium">POSTGAME</strong> están
                online, con usuarios reales. Con esa misma ingeniería creamos
                páginas web llave en mano y desarrollos a medida para quienes
                necesitan un equipo técnico que se la juega.
              </p>
            </div>
          </motion.div>

          {/* Right: values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.label}
                  className="bg-surface-raised border border-edge rounded-xl p-5 hover:border-edge-strong hover:shadow-[0_2px_20px_rgba(212,160,40,0.06)] transition-all duration-300"
                >
                  <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold text-ink mb-1">
                    {val.label}
                  </h3>
                  <p className="text-xs text-ink-tertiary leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

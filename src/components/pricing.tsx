"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const WA_NUMBER = "5491132749508";

const plans = [
  {
    name: "Landing Page",
    price: "150.000",
    tagline: "Una página de alto impacto para lanzar o convertir.",
    features: [
      "Diseño a medida (1 página)",
      "Optimizada para celular",
      "Formulario de contacto",
      "SEO básico + carga rápida",
      "Dominio y hosting configurados",
      "Entrega en 1-2 semanas",
    ],
    featured: false,
  },
  {
    name: "Sitio Institucional",
    price: "350.000",
    tagline: "La cara digital completa de tu empresa o estudio.",
    features: [
      "Hasta 6 secciones/páginas",
      "Diseño a medida de tu marca",
      "Blog o sección de novedades",
      "Integraciones (WhatsApp, mapas, redes)",
      "SEO + Analytics",
      "Dominio, hosting y email profesional",
    ],
    featured: true,
  },
  {
    name: "E-commerce",
    price: "700.000",
    tagline: "Tienda online completa, lista para vender.",
    features: [
      "Catálogo de productos",
      "Carrito y checkout",
      "Pagos (Mercado Pago / Stripe)",
      "Panel de administración",
      "Gestión de stock y pedidos",
      "Capacitación de uso incluida",
    ],
    featured: false,
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export function Pricing() {
  return (
    <section id="precios" className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="mb-16 text-center max-w-2xl mx-auto">
          <span className="text-xs font-medium text-accent tracking-widest uppercase">
            Precios
          </span>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-bold text-ink mt-3 tracking-tight">
            Planes de Desarrollo Web
          </h2>
          <p className="text-ink-secondary mt-4 leading-relaxed">
            Precios de referencia, llave en mano. Cada proyecto es único: te
            pasamos un presupuesto cerrado y sin sorpresas después de una
            charla de 15 minutos.
          </p>
        </div>

        {/* Plans grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-6 lg:grid-cols-3 items-start"
        >
          {plans.map((plan) => {
            const waLink = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
              `Hola! Me interesa el plan ${plan.name} de Desarrollo Sin Fronteras.`
            )}`;
            return (
              <motion.div
                key={plan.name}
                variants={itemVariants}
                className={`relative flex flex-col rounded-xl p-6 sm:p-8 transition-all duration-300 ${
                  plan.featured
                    ? "bg-surface-raised border-2 border-accent/40 shadow-[0_2px_30px_rgba(212,160,40,0.1)] lg:-mt-4"
                    : "bg-surface-raised border border-edge hover:border-edge-strong"
                }`}
              >
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-[#0a0a0f] text-xs font-semibold px-3 py-1 rounded-full">
                    Más elegido
                  </div>
                )}

                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-ink">
                  {plan.name}
                </h3>
                <p className="text-sm text-ink-tertiary mt-1 mb-5 min-h-[2.5rem]">
                  {plan.tagline}
                </p>

                <div className="mb-6">
                  <span className="text-xs text-ink-tertiary">desde</span>
                  <div className="flex items-baseline gap-1">
                    <span className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold text-ink">
                      ${plan.price}
                    </span>
                    <span className="text-sm text-ink-tertiary">ARS</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink-secondary">
                      <Check size={16} className="text-accent shrink-0 mt-0.5" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center gap-2 font-semibold text-sm px-6 py-3 rounded-lg transition-colors duration-200 group ${
                    plan.featured
                      ? "bg-accent text-[#0a0a0f] hover:bg-accent-hover"
                      : "border border-edge-strong text-ink hover:bg-surface-inset hover:border-accent/30"
                  }`}
                >
                  Pedir presupuesto
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-0.5 transition-transform duration-200"
                  />
                </a>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="text-center text-sm text-ink-tertiary mt-10">
          ¿Necesitás algo distinto? También hacemos desarrollo a medida y
          productos SaaS.{" "}
          <a href="#contacto" className="text-accent hover:text-accent-hover transition-colors">
            Contanos tu idea
          </a>
          .
        </p>
      </div>
    </section>
  );
}

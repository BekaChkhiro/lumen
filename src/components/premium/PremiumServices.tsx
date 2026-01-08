"use client";

import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

const services = [
  {
    title: "Séance individuelle",
    description:
      "Un espace dédié pour explorer vos questions, clarifier vos objectifs et avancer avec confiance.",
    duration: "60 min",
  },
  {
    title: "Accompagnement approfondi",
    description:
      "Un parcours structuré sur plusieurs séances pour un travail en profondeur et des résultats durables.",
    duration: "Programme",
  },
  {
    title: "Séance découverte",
    description:
      "Une première rencontre pour faire connaissance, comprendre vos besoins et voir si nous pouvons avancer ensemble.",
    duration: "30 min",
  },
];

export function PremiumServices() {
  return (
    <section id="services" className="py-32 md:py-40 bg-[#171614]">
      <Container>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          {/* Decorative Line */}
          <div className="w-12 h-px bg-[#B8956E] mx-auto mb-8" />

          {/* Section Label */}
          <p className="text-xs tracking-[0.2em] uppercase text-[#B8956E] mb-6 font-[family-name:var(--font-inter)]">
            Services
          </p>

          <h2 className="text-[#FAF9F7]">
            Ce que nous <span className="italic text-[#B8956E]">proposons</span>
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="bg-[#2C2A27] p-8 md:p-10 h-full border border-[#3D3A36] hover:border-[#B8956E]/50 transition-colors">
                {/* Duration Tag */}
                <p className="text-[10px] tracking-[0.15em] uppercase text-[#B8956E] mb-6 font-[family-name:var(--font-inter)]">
                  {service.duration}
                </p>

                {/* Title */}
                <h3 className="mb-4 text-[#FAF9F7]">{service.title}</h3>

                {/* Description */}
                <p className="text-[#8B8580] font-[family-name:var(--font-inter)] font-light leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}

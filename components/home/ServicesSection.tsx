'use client';

import { motion } from 'framer-motion';

const SERVICES = [
  {
    title: 'Venta y financiamiento',
    desc: 'Asesoría personalizada en la elección de tu Porsche, planes de financiación y opciones de leasing.',
  },
  {
    title: 'Servicio técnico oficial',
    desc: 'Taller con equipamiento de fábrica, técnicos certificados y repuestos originales Porsche.',
  },
  {
    title: 'Porsche Approved',
    desc: 'Programa de vehículos seminuevos certificados con garantía y chequeo multipunto.',
  },
];

export default function ServicesSection() {
  return (
    <section id="servicios" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Servicios del centro
        </h2>
        <p className="text-sm text-neutral-300">
          Mucho más que venta de vehículos: acompañamos todo el ciclo de tu Porsche.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {SERVICES.map((service) => (
          <motion.div
            key={service.title}
            className="rounded-2xl border border-neutral-800 bg-black/40 p-4 shadow-lg shadow-black/40 backdrop-blur-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-sm font-semibold">{service.title}</h3>
            <p className="mt-2 text-xs text-neutral-300">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

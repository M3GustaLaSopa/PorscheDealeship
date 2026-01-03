'use client';

import { motion } from 'framer-motion';

export default function ExperienceSection() {
  return (
    <section id="experiencia" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Experiencia Porsche
        </h2>
        <p className="text-sm text-neutral-300">
          Cada visita al centro está pensada como una experiencia, no solo una compra.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1.4fr,1fr] md:items-start">
        <motion.ul
          className="space-y-3 text-sm text-neutral-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <li>• Lounge exclusivo con café de cortesía y área de trabajo.</li>
          <li>• Entrega personalizada del vehículo con explicación completa de equipamiento.</li>
          <li>• Eventos privados de lanzamiento de modelos y track days seleccionados.</li>
          <li>• Asesoría para personalización, accesorios y Porsche Tequipment.</li>
        </motion.ul>

        <motion.div
          className="space-y-3 rounded-3xl border border-neutral-800 bg-black/40 p-4 text-xs text-neutral-300 shadow-lg shadow-black/50"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-[11px] uppercase tracking-[0.25em] text-neutral-500">
            Testimonios
          </p>
          <p className="text-sm text-neutral-100">
            “La entrega del 911 fue una experiencia única. Desde la configuración hasta el
            primer encendido del motor, el equipo estuvo en cada detalle.”
          </p>
          <p className="text-[11px] text-neutral-400">
            Cliente Porsche 911 Carrera S
          </p>
        </motion.div>
      </div>
    </section>
  );
}

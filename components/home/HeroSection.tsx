'use client';

import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section
      id="inicio"
      className="grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-center"
    >
      <div className="space-y-6">
        <motion.p
          className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Porsche Asunción
        </motion.p>

        <motion.h1
          className="text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Rendimiento, precisión y lujo en cada detalle.
        </motion.h1>

        <motion.p
          className="max-w-xl text-sm text-neutral-300 sm:text-base"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Descubrí la gama completa de modelos Porsche, desde el clásico 911
          hasta el innovador Taycan eléctrico. Configurá tu próximo deportivo
          y coordiná una prueba de manejo exclusiva.
        </motion.p>

        <motion.div
          className="flex flex-wrap gap-3"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <a
            href="#modelos"
            className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-semibold uppercase tracking-wide text-black shadow-md hover:bg-neutral-100"
          >
            Ver modelos disponibles
          </a>
          <a
            href="#contacto"
            className="inline-flex items-center justify-center rounded-full border border-neutral-600 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-neutral-100 hover:border-neutral-300"
          >
            Agendar visita
          </a>
        </motion.div>

        <motion.div
          className="mt-4 flex flex-wrap gap-4 text-xs text-neutral-400"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
        >
          <div>
            <p className="text-sm font-semibold text-white">+20</p>
            <p>Modelos configurables</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Servicio</p>
            <p>Técnicos certificados Porsche</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Experiencias</p>
            <p>Eventos y test drives exclusivos</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="relative h-72 overflow-hidden rounded-3xl border border-neutral-800 bg-gradient-to-br from-neutral-900 via-neutral-950 to-black p-4 shadow-[0_0_80px_rgba(0,0,0,0.6)]"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        <div className="flex h-full flex-col justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">
              Centro Oficial
            </p>
            <p className="mt-2 text-lg font-semibold">
              Porsche Performance Hub
            </p>
            <p className="mt-1 text-xs text-neutral-400">
              Asunción, Paraguay · Atención personalizada, lounge exclusivo y
              actividades para entusiastas.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-2xl bg-black/60 p-3">
              <div>
                <p className="text-xs text-neutral-400">Servicio oficial</p>
                <p className="text-sm font-semibold">Mantenimiento & Classic</p>
              </div>
              <span className="rounded-full bg-green-500/10 px-3 py-1 text-[11px] font-semibold text-green-400">
                Turnos disponibles
              </span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-black/60 p-3">
              <div>
                <p className="text-xs text-neutral-400">Experiencia Taycan</p>
                <p className="text-sm font-semibold">Test drive eléctrico</p>
              </div>
              <span className="text-xs text-neutral-300">Cupos limitados</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

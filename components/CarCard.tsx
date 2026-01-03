'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Car } from '@/data/cars';

type CarCardProps = Car;

export default function CarCard({ nombre, descripcion, url, img }: CarCardProps) {
  const [abierto, setAbierto] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={() => setAbierto((prev) => !prev)}
      className="group relative flex w-full flex-col overflow-hidden rounded-3xl border border-neutral-800/80 bg-neutral-950/80 p-3 text-left shadow-lg shadow-black/40 backdrop-blur-md transition-colors hover:border-neutral-600"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <div className="relative h-52 overflow-hidden rounded-2xl">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.02 }}
          whileHover={{ scale: 1.07 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          <Image
            src={img}
            alt={nombre}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 520px, 100vw"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/10" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
          <div>
            <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
              {nombre}
            </h2>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-neutral-300">
              Porsche Exclusive
            </p>
          </div>
          <motion.div
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-neutral-100"
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
          >
            Ver
          </motion.div>
        </div>
      </div>

      <p className="mt-3 line-clamp-3 text-sm text-neutral-300">
        {descripcion}
      </p>

      <motion.div
        initial={false}
        animate={{ height: abierto ? 'auto' : 0, opacity: abierto ? 1 : 0 }}
        className="overflow-hidden"
      >
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-3">
          <Link
            href={url}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white shadow-md shadow-red-900/40 transition-colors hover:bg-red-500"
          >
            Ir al configurador
            <span className="text-[10px]">↗</span>
          </Link>
          <span className="text-[11px] text-neutral-400">
            Toca de nuevo para contraer
          </span>
        </div>
      </motion.div>
    </motion.button>
  );
}

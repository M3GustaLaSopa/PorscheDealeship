'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Modelos', href: '#modelos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Experiencia', href: '#experiencia' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Navbar() {
  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-black/70 backdrop-blur-xl"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-red-600 text-sm font-semibold">
            P
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">
              Centro Oficial
            </p>
            <p className="text-sm font-semibold tracking-tight">
              Porsche Asunción
            </p>
          </div>
        </div>

        <nav className="hidden items-center gap-6 text-xs font-medium text-neutral-200 sm:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Link
          href="#contacto"
          className="hidden rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-black shadow-sm hover:bg-neutral-100 sm:inline-flex"
        >
          Agendar prueba
        </Link>
      </div>
    </motion.header>
  );
}

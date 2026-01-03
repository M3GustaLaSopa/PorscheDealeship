export default function Footer() {
  return (
    <footer className="border-t border-neutral-900 pt-6 text-[11px] text-neutral-500">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 pb-4">
        <p>© {new Date().getFullYear()} Porsche Asunción · Sitio demostrativo.</p>
        <div className="flex gap-4">
          <a href="#inicio" className="hover:text-neutral-300">
            Volver arriba
          </a>
          <a href="#" className="hover:text-neutral-300">
            Aviso legal
          </a>
        </div>
      </div>
    </footer>
  );
}

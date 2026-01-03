import MapEmbed from '@/components/MapEmbed';

export default function ContactSection() {
  return (
    <section id="contacto" className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          Contacto y ubicación
        </h2>
        <p className="text-sm text-neutral-300">
          Coordiná una visita al showroom o una prueba de manejo con nuestro equipo.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-[1.2fr,1fr]">
        <form className="space-y-4 rounded-3xl border border-neutral-800 bg-black/40 p-5 shadow-lg shadow-black/50">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs text-neutral-300">Nombre completo</label>
              <input
                type="text"
                className="mt-1 w-full rounded-xl border border-neutral-700 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-neutral-300"
                placeholder="Ej. Juan Pérez"
              />
            </div>
            <div>
              <label className="text-xs text-neutral-300">Correo electrónico</label>
              <input
                type="email"
                className="mt-1 w-full rounded-xl border border-neutral-700 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-neutral-300"
                placeholder="tuemail@ejemplo.com"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-xs text-neutral-300">Teléfono</label>
              <input
                type="tel"
                className="mt-1 w-full rounded-xl border border-neutral-700 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-neutral-300"
                placeholder="+595 ..."
              />
            </div>
            <div>
              <label className="text-xs text-neutral-300">Modelo de interés</label>
              <select className="mt-1 w-full rounded-xl border border-neutral-700 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-neutral-300">
                <option value="">Seleccionar modelo</option>
                <option value="911">911</option>
                <option value="cayenne">Cayenne</option>
                <option value="macan">Macan</option>
                <option value="panamera">Panamera</option>
                <option value="taycan">Taycan</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs text-neutral-300">Mensaje</label>
            <textarea
              rows={4}
              className="mt-1 w-full rounded-xl border border-neutral-700 bg-black/40 px-3 py-2 text-sm text-white outline-none focus:border-neutral-300"
              placeholder="Comentanos qué estás buscando o cuándo te gustaría visitar el showroom."
            />
          </div>

          <button
            type="button"
            className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-6 py-2 text-xs font-semibold uppercase tracking-wide text-black shadow-md hover:bg-neutral-100"
          >
            Enviar consulta
          </button>

          <p className="text-[11px] text-neutral-500">
            Este formulario es demostrativo. Para una implementación real, conectalo a un
            backend o servicio de formularios.
          </p>
        </form>

        <div className="space-y-4 text-sm text-neutral-200">
          <div className="rounded-3xl border border-neutral-800 bg-black/40 p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
              Showroom
            </p>
            <p className="mt-2 font-semibold">Porsche Center Asunción</p>
            <p className="text-xs text-neutral-300">
              Av. Dr. Eusebio Ayala km 4.5 · Asunción, Paraguay
            </p>
            <p className="mt-2 text-xs text-neutral-300">
              Horarios: Lun a Vie 09:00–18:00 · Sáb 09:00–13:00
            </p>
            <p className="mt-2 text-xs text-neutral-300">
              Teléfono: +595 (962) 264 151 · Email: info@porsche-asuncion.com
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">
              Cómo llegar
            </p>
            <MapEmbed />
            <a
              href="https://www.google.com/maps?q=Porsche+Center+Asuncion,+Av.+Dr.+Eusebio+Ayala+km+4.5,+Asuncion,+Paraguay"
              target="_blank"
              rel="noreferrer"
              className="block text-[11px] text-neutral-400 hover:text-neutral-200"
            >
              Abrir en Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

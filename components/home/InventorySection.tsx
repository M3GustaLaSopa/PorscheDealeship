import CarList from '@/components/CarList';
import { cars } from '@/data/cars';

export default function InventorySection() {
  return (
    <section id="modelos" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
            Inventario destacado
          </h2>
          <p className="text-sm text-neutral-300">
            Una selección curada de modelos emblemáticos listos para configurar.
          </p>
        </div>
        <p className="text-xs text-neutral-400">
          Catálogo demostrativo · Precios y disponibilidad a confirmar en sala.
        </p>
      </div>

      <CarList cars={cars} />
    </section>
  );
}

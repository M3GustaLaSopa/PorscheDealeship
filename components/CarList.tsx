import CarCard from './CarCard';
import type { Car } from '@/data/cars';

type CarListProps = {
  cars: Car[];
};

export default function CarList({ cars }: CarListProps) {
  return (
    <section className="mt-4">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <CarCard key={car.id} {...car} />
        ))}
      </div>
    </section>
  );
}

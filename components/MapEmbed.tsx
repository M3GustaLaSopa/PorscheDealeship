const MAPS_URL =
  'https://www.google.com/maps?q=Porsche+Center+Asuncion,+Av.+Dr.+Eusebio+Ayala+km+4.5,+Asuncion,+Paraguay&output=embed';

export default function MapEmbed() {
  return (
    <div className="relative h-64 w-full overflow-hidden rounded-3xl border border-neutral-800 bg-black/40">
      <iframe
        src={MAPS_URL}
        style={{ border: 0 }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full"
      />
    </div>
  );
}

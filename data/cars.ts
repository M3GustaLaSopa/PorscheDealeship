export type Car = {
  id: string;
  nombre: string;
  descripcion: string;
  url: string;
  img: string;
};

export const cars: Car[] = [
  {
    id: '911',
    nombre: 'Porsche 911',
    descripcion:
      'El icono deportivo de Porsche con un equilibrio perfecto entre rendimiento y confort.',
    url: 'https://configurator.porsche.com/es-ES/mode/model/9921B2',
    img: '/assets/images/porsche/911.jpg',
  },
  {
    id: 'cayenne',
    nombre: 'Porsche Cayenne',
    descripcion:
      'SUV de altas prestaciones que combina lujo y deportividad.',
    url: 'https://configurator.porsche.com/es-ES/model/cayenne',
    img: '/assets/images/porsche/cayenne.jpg',
  },
  {
    id: 'macan',
    nombre: 'Porsche Macan',
    descripcion:
      'SUV compacto con ADN 100% deportivo.',
    url: 'https://configurator.porsche.com/es-ES/model/macan',
    img: '/assets/images/porsche/macan.jpg',
  },
  {
    id: 'panamera',
    nombre: 'Porsche Panamera',
    descripcion:
      'Berlina deportiva para uso diario con gran confort.',
    url: 'https://configurator.porsche.com/es-ES/model/panamera',
    img: '/assets/images/porsche/panamera.jpg',
  },
  {
    id: 'taycan',
    nombre: 'Porsche Taycan',
    descripcion:
      'El primer deportivo 100% eléctrico de Porsche.',
    url: 'https://configurator.porsche.com/es-ES/model/taycan',
    img: '/assets/images/porsche/taycan.jpg',
  },
];

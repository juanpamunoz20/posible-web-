import type { Testimonial, Faq } from './types';

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Lucía Restrepo',
    role: 'Fundadora',
    company: 'Savía Botanicals',
    quote:
      'Juan Pablo entendió la esencia de Savía antes que nosotras. El sistema de marca nos abrió puertas que antes se cerraban solas.',
  },
  {
    id: '2',
    name: 'Andrés Felipe Gómez',
    role: 'Director',
    company: 'Taller Norte',
    quote:
      'Pasó de la idea al prototipo con una precisión que rara vez vemos. La línea modular hoy sostiene el negocio.',
  },
  {
    id: '3',
    name: 'Mariana Vélez',
    role: 'Product Lead',
    company: 'Cimbra',
    quote:
      'El rediseño no fue cosmético: cambió cómo nuestros usuarios trabajan cada día. Métricas arriba, fricción abajo.',
  },
];

export const faqs: Faq[] = [
  {
    question: '¿Trabajas proyectos solo de diseño o también desarrollo?',
    answer:
      'Hago el puente. Diseño la identidad, el producto o la interfaz, y cuando hace falta desarrollo front-end lo entrego funcional, no solo en imagen.',
  },
  {
    question: '¿Cómo cotizas un proyecto?',
    answer:
      'Por alcance y etapas. Definimos entregables y un cronograma, y cotizo en función de eso — nunca por horas escondidas.',
  },
  {
    question: '¿Puedes trabajar con mi equipo interno?',
    answer:
      'Sí. Muchos proyectos los hago como acompañamiento: dejo sistema y manual para que tu equipo continúe sin fricción.',
  },
  {
    question: '¿Qué necesitas para arrancar?',
    answer:
      'Una conversación honesta sobre el objetivo, el público y las restricciones. Lo técnico lo resolvemos en la primera propuesta.',
  },
];

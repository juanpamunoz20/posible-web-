import type { CaseStudy } from './types';

export const caseStudies: CaseStudy[] = [
  {
    slug: 'savia-cosmetica-natural',
    title: 'Savía — Cosmética natural',
    client: 'Savía Botanicals',
    year: 2025,
    category: 'Branding & Packaging',
    excerpt:
      'Un sistema de marca y packaging para una línea de cosmética botánica que honra lo artesanal sin perder escala.',
    cover: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1200&auto=format&fit=crop',
    ],
    challenge:
      'Savía llegaba a estanterías de retail premium con un empaque que no comunicaba su promesa de pureza botánica ni soportaba producción a escala.',
    approach:
      'Diseñé un sistema modulable de etiquetas con una paleta de tierras y un lenguaje tipográfico serif que evoca el apunte de laboratorio. La estructura de envase se estandarizó para tres familias de producto.',
    outcome:
      'La marca ganó presencia en 40 puntos de venta y redujo costos de impresión un 22% mediante un dieline compartido.',
    phases: [
      { title: 'Inmersión', body: 'Taller de marca con fundadoras y auditoría de 18 referentes de categoría.' },
      { title: 'Sistema', body: 'Retícula de etiquetas, paleta de tierras y dos familias tipográficas.' },
      { title: 'Estructura', body: 'Dieline único adaptable a frascos, tubos y sobres.' },
      { title: 'Lanzamiento', body: 'Manual de aplicación y acompañamiento en la primera tirada.' },
    ],
    services: ['Identidad de marca', 'Packaging', 'Estrategia de marca'],
    metrics: [
      { label: 'Puntos de venta', value: '40' },
      { label: 'Reducción de costo', value: '22%' },
      { label: 'Tiendas ganadas', value: '3 meses' },
    ],
    featured: true,
  },
  {
    slug: 'taller-norte-mobiliario',
    title: 'Taller Norte — Mobiliario',
    client: 'Taller Norte',
    year: 2024,
    category: 'Diseño industrial',
    excerpt:
      'Línea de mobiliario modular en madera certificada, pensada para espacios pequeños de ciudad.',
    cover: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1200&auto=format&fit=crop',
    ],
    challenge:
      'El taller necesitaba una línea que fuera fabricable con su maquinaria actual y atractiva para un público urbano joven.',
    approach:
      'Desarrollé tres muebles modulares con uniones sin tornillería aparente y un manual de ensamble en menos de 15 minutos.',
    outcome:
      'La línea representa hoy el 35% de sus ventas y se exporta a dos mercados.',
    phases: [
      { title: 'Capacidad', body: 'Mapeo de maquinaria y restricciones de corte.' },
      { title: 'Concepto', body: 'Tres módulos con lenguaje común de juntas.' },
      { title: 'Prototipo', body: 'Ensamble validado con usuarios reales.' },
      { title: 'Producción', body: 'Ficha técnica y plan de corte optimizado.' },
    ],
    services: ['Diseño industrial', 'Señalética'],
    metrics: [
      { label: 'Ventas de línea', value: '35%' },
      { label: 'Mercados', value: '2' },
      { label: 'Ensamble', value: '15 min' },
    ],
    featured: true,
  },
  {
    slug: 'cimbra-plataforma',
    title: 'Cimbra — Plataforma digital',
    client: 'Cimbra',
    year: 2025,
    category: 'UI/UX & Web',
    excerpt:
      'Rediseño de producto de una plataforma de gestión de proyectos creativos.',
    cover: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1600&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop',
    ],
    challenge:
      'La plataforma había crecido sin sistema y sus usuarios abandonaban tareas clave por fricción de interfaz.',
    approach:
      'Investigación con 12 estudios, rediseño de flujos críticos y un design system de 80 componentes.',
    outcome:
      'Retención a 30 días subió 18 puntos y el tiempo de onboarding se redujo a la mitad.',
    phases: [
      { title: 'Research', body: 'Entrevistas y mapa de fricción.' },
      { title: 'Flujos', body: 'Rediseño de los tres recorridos críticos.' },
      { title: 'Sistema', body: '80 componentes documentados.' },
      { title: 'Handoff', body: 'Prototipo interactivo y specs de desarrollo.' },
    ],
    services: ['UI/UX de producto', 'Diseño web'],
    metrics: [
      { label: 'Retención', value: '+18 pts' },
      { label: 'Onboarding', value: '−50%' },
      { label: 'Componentes', value: '80' },
    ],
    featured: false,
  },
];

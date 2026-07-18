import type { Service } from './types';

export const services: Service[] = [
  {
    slug: 'identidad-de-marca',
    title: 'Identidad de marca',
    tagline: 'Sistemas visuales con alma y rigor',
    description:
      'Construyo identidades completas: logotipo, paleta, tipografía, voz y manual de marca. No solo un isologo, sino un sistema que respira coherencia en cada punto de contacto.',
    deliverables: ['Logo y variaciones', 'Paleta y tipografías', 'Manual de marca', 'Papelería base'],
    category: 'branding',
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?q=80&w=1200&auto=format&fit=crop',
    order: 1,
  },
  {
    slug: 'diseno-industrial',
    title: 'Diseño industrial',
    tagline: 'Producto pensado para fabricarse',
    description:
      'Del boceto a la ingeniería de producto. Modelado 3D, prototipado, selección de materiales y preparación para fabricación seriada o artesanal.',
    deliverables: ['Bocetos y concepto', 'Modelado 3D', 'Prototipo físico', 'Ficha técnica'],
    category: 'industrial',
    image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1200&auto=format&fit=crop',
    order: 2,
  },
  {
    slug: 'packaging',
    title: 'Packaging',
    tagline: 'El producto empieza en su envoltura',
    description:
      'Diseño de envases y empaques que protegen, comunican y seducen. Estructura, materiales sostenibles y gráfica de estantería.',
    deliverables: ['Estructura y dieline', 'Gráfica de envase', 'Mockups 3D', 'Especificaciones de impresión'],
    category: 'branding',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?q=80&w=1200&auto=format&fit=crop',
    order: 3,
  },
  {
    slug: 'senaletica',
    title: 'Señalética y espacio',
    tagline: 'Guía al cuerpo y a la mirada',
    description:
      'Sistemas de wayfinding y comunicación visual para espacios físicos. Del plano de flujos a la pieza instalada.',
    deliverables: ['Mapa de flujos', 'Sistema de iconos', 'Especificaciones de instalación', 'Manual de aplicación'],
    category: 'industrial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    order: 4,
  },
  {
    slug: 'diseno-web',
    title: 'Diseño web',
    tagline: 'Sitios que convierten sin gritar',
    description:
      'Sitios web a medida, rápidos y accesibles. Diseño de interfaz, prototipado y desarrollo front-end con foco en la experiencia.',
    deliverables: ['UX y wireframes', 'UI design', 'Desarrollo front-end', 'Optimización SEO base'],
    category: 'digital',
    image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop',
    order: 5,
  },
  {
    slug: 'ui-ux-producto',
    title: 'UI/UX de producto',
    tagline: 'Interfases que se sienten evidentes',
    description:
      'Diseño de productos digitales: apps y plataformas. Investigación, flujos, prototipos interactivos y sistema de diseño escalable.',
    deliverables: ['Research', 'Flujos y wireframes', 'Prototipo interactivo', 'Design system'],
    category: 'digital',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1200&auto=format&fit=crop',
    order: 6,
  },
  {
    slug: 'editorial',
    title: 'Diseño editorial',
    tagline: 'Páginas que se leen con gusto',
    description:
      'Catálogos, revistas, libros y memorias. Maquetación, retícula tipográfica y dirección de arte para impresos memorables.',
    deliverables: ['Retícula y estilo', 'Maquetación', 'Preprensa', 'Archivos de impresión'],
    category: 'branding',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?q=80&w=1200&auto=format&fit=crop',
    order: 7,
  },
  {
    slug: 'estrategia-de-marca',
    title: 'Estrategia de marca',
    tagline: 'Antes del color, la dirección',
    description:
      'Posicionamiento, arquitectura de marca, investigación y plataforma de marca. El norte que alinea diseño y negocio.',
    deliverables: ['Análisis competitivo', 'Posicionamiento', 'Plataforma de marca', 'Tono y voz'],
    category: 'estrategia',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=1200&auto=format&fit=crop',
    order: 8,
  },
];

export const serviceCategories: { id: Service['category']; label: string }[] = [
  { id: 'branding', label: 'Branding' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'digital', label: 'Digital' },
  { id: 'estrategia', label: 'Estrategia' },
];

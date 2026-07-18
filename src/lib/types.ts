export type Service = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  category: 'branding' | 'industrial' | 'digital' | 'estrategia';
  image: string;
  order: number;
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  year: number;
  category: string;
  excerpt: string;
  cover: string;
  gallery: string[];
  challenge: string;
  approach: string;
  outcome: string;
  phases: { title: string; body: string }[];
  services: string[];
  metrics: { label: string; value: string }[];
  featured: boolean;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: number;
  category: string;
  cover: string;
  author: string;
  content: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type ProjectRequest = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service: string;
  budget?: string;
  timeline?: string;
  message: string;
  files?: string[];
  status: 'nueva' | 'en_revision' | 'aprobada' | 'en_produccion' | 'completada' | 'archivada';
  createdAt: string;
};

export type Localized = { es: string; en: string };
export type CategoryKey = "inicial" | "campanas" | "editorial" | "sistemas";

export interface Product {
  id: number;
  slug: string;
  category: CategoryKey | "custom";
  title: Localized;
  description: Localized;
  features: { es: string[]; en: string[] };
  shortText?: Localized;
  price: number;
  image: string;
  sku: string;
  related: number[];
  custom?: boolean;
}

export const CUSTOM_PRODUCT_ID = 99;
export const MAX_CUSTOM_AMOUNT = 9999999.99;

export function isValidCustomAmount(value: number): boolean {
  return (
    Number.isFinite(value) &&
    value > 1 &&
    value <= MAX_CUSTOM_AMOUNT &&
    Math.abs(value * 100 - Math.round(value * 100)) < 1e-6
  );
}

export const categoryLabels: Record<CategoryKey, Localized> = {
  inicial: { es: "Esenciales", en: "Essentials" },
  campanas: { es: "Campañas", en: "Campaigns" },
  editorial: { es: "Editorial", en: "Editorial" },
  sistemas: { es: "Sistemas", en: "Systems" },
};

/**
 * Los títulos y las descripciones de las fichas de producto se conservan
 * tal como aparecen en el sitio original. El resto del contenido de la
 * réplica está parafraseado.
 */
export const products: Product[] = [
  {
    id: 1,
    slug: "concepto-visual-inteligente-para-emprendedores",
    category: "inicial",
    title: {
      es: "Concepto Visual Inteligente para Emprendedores",
      en: "Smart Visual Concept for Entrepreneurs",
    },
    description: {
      es: "Servicio orientado a pequeños negocios que desean definir una dirección visual antes de desarrollar su identidad gráfica. Mediante inteligencia artificial se generan propuestas conceptuales basadas en el sector, personalidad de la marca y público objetivo, facilitando la toma de decisiones desde las primeras etapas del proyecto.",
      en: "A service for small businesses that want to define a visual direction before developing their graphic identity. AI generates conceptual proposals based on the sector, brand personality, and target audience, making decisions easier from the earliest stages of the project.",
    },
    features: {
      es: [
        "Análisis básico de la actividad comercial.",
        "Definición del estilo visual.",
        "Tres conceptos creativos.",
        "Recomendaciones de aplicación.",
      ],
      en: [
        "Basic business activity analysis.",
        "Visual style definition.",
        "Three creative concepts.",
        "Application recommendations.",
      ],
    },
    price: 120,
    image: "/svc-01.jpg",
    sku: "mnx-01",
    related: [2, 3],
  },
  {
    id: 2,
    slug: "creacion-de-paleta-cromatica-profesional",
    category: "inicial",
    title: {
      es: "Creación de Paleta Cromática Profesional",
      en: "Professional Color Palette Creation",
    },
    description: {
      es: "Desarrollo de una combinación de colores diseñada para transmitir los valores de la marca y fortalecer su reconocimiento visual. Se consideran principios de psicología del color, tendencias del sector y armonía gráfica.",
      en: "A color combination designed to convey the brand's values and strengthen visual recognition, based on color psychology, sector trends, and graphic harmony.",
    },
    features: {
      es: [
        "Cinco colores principales.",
        "Códigos HEX, RGB y CMYK.",
        "Recomendaciones de uso.",
        "Justificación de cada color.",
      ],
      en: [
        "Five primary colors.",
        "HEX, RGB, and CMYK codes.",
        "Usage recommendations.",
        "Rationale for each color.",
      ],
    },
    price: 245,
    image: "/svc-02.jpg",
    sku: "mnx-02",
    related: [1, 3],
  },
  {
    id: 3,
    slug: "diseno-inteligente-de-portada-para-redes-sociales",
    category: "inicial",
    title: {
      es: "Diseño Inteligente de Portada para Redes Sociales",
      en: "Smart Social Media Cover Design",
    },
    description: {
      es: "Diseño de una portada personalizada para Facebook, LinkedIn, X o YouTube utilizando herramientas de inteligencia artificial que permiten crear composiciones atractivas y alineadas con la identidad del negocio.",
      en: "A custom cover for Facebook, LinkedIn, X, or YouTube, built with AI tools that create attractive compositions aligned with the business identity.",
    },
    features: {
      es: [
        "Diseño personalizado.",
        "Adaptación al tamaño de la plataforma.",
        "Integración del logotipo.",
        "Exportación en alta resolución.",
      ],
      en: [
        "Custom design.",
        "Adapted to the platform size.",
        "Logo integration.",
        "High-resolution export.",
      ],
    },
    price: 430,
    image: "/svc-03.jpg",
    sku: "mnx-03",
    related: [2, 1],
  },
  {
    id: 4,
    slug: "desarrollo-de-creativos-publicitarios-estaticos",
    category: "campanas",
    title: {
      es: "Desarrollo de Creativos Publicitarios Estáticos",
      en: "Static Ad Creative Development",
    },
    description: {
      es: "Creación de piezas gráficas destinadas a campañas promocionales, enfocadas en captar la atención del público mediante composiciones modernas, mensajes claros y elementos visuales optimizados para publicidad digital.",
      en: "Graphic pieces for promotional campaigns, designed to capture attention through modern compositions, clear messages, and visuals optimized for digital advertising.",
    },
    features: {
      es: [
        "Cuatro diseños exclusivos.",
        "Adaptación para redes sociales.",
        "Versiones para historias y publicaciones.",
        "Archivos finales.",
      ],
      en: [
        "Four exclusive designs.",
        "Adapted for social media.",
        "Story and post versions.",
        "Final files.",
      ],
    },
    price: 780,
    image: "/svc-04.jpg",
    sku: "mnx-04",
    related: [6, 5],
  },
  {
    id: 5,
    slug: "produccion-de-carruseles-informativos",
    category: "campanas",
    title: {
      es: "Producción de Carruseles Informativos",
      en: "Informative Carousel Production",
    },
    description: {
      es: "Diseño de secuencias gráficas para redes sociales que permiten explicar productos, servicios o procesos de forma visual y atractiva, incrementando la interacción del público.",
      en: "Graphic sequences for social media that explain products, services, or processes in a visual and engaging way, increasing audience interaction.",
    },
    features: {
      es: [
        "Hasta 8 diapositivas.",
        "Diseño uniforme.",
        "Redacción del contenido.",
        "Optimización para Instagram y LinkedIn.",
      ],
      en: [
        "Up to 8 slides.",
        "Consistent design.",
        "Content writing.",
        "Optimized for Instagram and LinkedIn.",
      ],
    },
    price: 1260,
    image: "/svc-05.jpg",
    sku: "mnx-05",
    related: [4, 6],
  },
  {
    id: 6,
    slug: "kit-de-contenido-visual-para-lanzamientos",
    category: "campanas",
    title: {
      es: "Kit de Contenido Visual para Lanzamientos",
      en: "Visual Content Kit for Launches",
    },
    description: {
      es: "Desarrollo de un conjunto de materiales gráficos destinados a promocionar nuevos productos, servicios o eventos comerciales mediante contenido visual coherente y adaptado a campañas digitales.",
      en: "A set of graphic materials to promote new products, services, or commercial events through coherent visual content adapted to digital campaigns.",
    },
    features: {
      es: [
        "Banner principal.",
        "Tres publicaciones.",
        "Dos historias.",
        "Imagen promocional.",
        "Adaptaciones para distintos formatos.",
      ],
      en: [
        "Main banner.",
        "Three posts.",
        "Two stories.",
        "Promotional image.",
        "Adaptations for different formats.",
      ],
    },
    price: 2140,
    image: "/svc-06.jpg",
    sku: "mnx-06",
    related: [4, 5],
  },
  {
    id: 7,
    slug: "diseno-editorial-asistido-por-inteligencia-artificial",
    category: "editorial",
    title: {
      es: "Diseño Editorial Asistido por Inteligencia Artificial",
      en: "AI-Assisted Editorial Design",
    },
    description: {
      es: "Creación de documentos corporativos con una estructura visual profesional, integrando gráficos, iconografía, diagramación y elementos que favorecen una comunicación clara y elegante.",
      en: "Corporate documents with a professional visual structure, integrating graphics, iconography, layout, and elements that support clear, elegant communication.",
    },
    features: {
      es: [
        "Diseño de hasta 20 páginas.",
        "Diagramación profesional.",
        "Portada personalizada.",
        "Recursos gráficos.",
        "Archivo listo para impresión y formato digital.",
      ],
      en: [
        "Up to 20 pages.",
        "Professional layout.",
        "Custom cover.",
        "Graphic resources.",
        "Print-ready and digital file.",
      ],
    },
    price: 3980,
    image: "/svc-07.jpg",
    sku: "mnx-07",
    related: [8],
  },
  {
    id: 8,
    slug: "produccion-de-e-book-corporativo",
    category: "editorial",
    title: {
      es: "Producción de E-book Corporativo",
      en: "Corporate E-book Production",
    },
    description: {
      es: "Desarrollo completo de un libro digital orientado a posicionar empresas como referentes en su industria mediante contenido estratégico, diseño atractivo y estructura editorial profesional.",
      en: "Complete development of a digital book that positions companies as industry references through strategic content, attractive design, and professional editorial structure.",
    },
    features: {
      es: [
        "Investigación temática.",
        "Redacción asistida por IA.",
        "Diseño editorial.",
        "Ilustraciones generadas con IA.",
        "Formato PDF interactivo.",
      ],
      en: [
        "Topic research.",
        "AI-assisted writing.",
        "Editorial design.",
        "AI-generated illustrations.",
        "Interactive PDF format.",
      ],
    },
    price: 6750,
    image: "/svc-08.jpg",
    sku: "mnx-08",
    related: [7],
  },
  {
    id: 9,
    slug: "biblioteca-de-contenido-visual-para-marcas",
    category: "sistemas",
    title: {
      es: "Biblioteca de Contenido Visual para Marcas",
      en: "Visual Content Library for Brands",
    },
    description: {
      es: "Creación de un banco exclusivo de recursos gráficos destinados a mantener una identidad consistente en campañas de comunicación durante varios meses.",
      en: "An exclusive library of graphic resources designed to keep a consistent identity across communication campaigns for several months.",
    },
    features: {
      es: [
        "Más de 80 recursos gráficos.",
        "Plantillas editables.",
        "Iconografía personalizada.",
        "Fondos exclusivos.",
        "Elementos para redes sociales.",
      ],
      en: [
        "Over 80 graphic resources.",
        "Editable templates.",
        "Custom iconography.",
        "Exclusive backgrounds.",
        "Social media elements.",
      ],
    },
    price: 11950,
    image: "/svc-09.jpg",
    sku: "mnx-09",
    related: [10, 11, 12],
  },
  {
    id: 10,
    slug: "produccion-integral-de-material-comercial",
    category: "sistemas",
    title: {
      es: "Producción Integral de Material Comercial",
      en: "Full Commercial Material Production",
    },
    description: {
      es: "Desarrollo de una colección completa de piezas visuales para empresas que requieren una imagen sólida y uniforme en medios impresos y digitales.",
      en: "A complete collection of visual pieces for companies that need a solid, uniform image across print and digital media.",
    },
    features: {
      es: [
        "Catálogo corporativo.",
        "Folletos.",
        "Banners.",
        "Presentaciones ejecutivas.",
        "Plantillas para redes sociales.",
        "Recursos para campañas.",
      ],
      en: [
        "Corporate catalog.",
        "Brochures.",
        "Banners.",
        "Executive presentations.",
        "Social media templates.",
        "Campaign resources.",
      ],
    },
    price: 19850,
    image: "/svc-10.jpg",
    sku: "mnx-10",
    related: [9, 11, 12],
  },
  {
    id: 11,
    slug: "sistema-creativo-para-gestion-de-marca",
    category: "sistemas",
    title: {
      es: "Sistema Creativo para Gestión de Marca",
      en: "Creative Brand Management System",
    },
    description: {
      es: "Servicio diseñado para organizaciones que buscan establecer una identidad visual consistente en todos sus canales de comunicación mediante procesos creativos respaldados por inteligencia artificial.",
      en: "A service for organizations that want a consistent visual identity across every communication channel, supported by AI-assisted creative processes.",
    },
    features: {
      es: [
        "Manual completo de identidad.",
        "Biblioteca gráfica.",
        "Plantillas corporativas.",
        "Guía de comunicación visual.",
        "Recursos para campañas nacionales.",
        "Capacitación para el equipo de marketing.",
      ],
      en: [
        "Complete identity manual.",
        "Graphic library.",
        "Corporate templates.",
        "Visual communication guide.",
        "Resources for national campaigns.",
        "Training for the marketing team.",
      ],
    },
    price: 33600,
    image: "/svc-11.jpg",
    sku: "mnx-11",
    related: [9, 10, 12],
  },
  {
    id: 12,
    slug: "laboratorio-de-diseno-inteligente-empresarial",
    category: "sistemas",
    title: {
      es: "Laboratorio de Diseño Inteligente Empresarial",
      en: "Enterprise Smart Design Lab",
    },
    description: {
      es: "Implementación de un entorno creativo especializado que combina inteligencia artificial con procesos de diseño estratégico para producir materiales gráficos de alta calidad de forma continua. Este servicio está orientado a empresas que generan campañas frecuentes y requieren mantener una identidad visual consistente sin depender de procesos manuales.",
      en: "Implementation of a specialized creative environment that combines artificial intelligence with strategic design processes to produce high-quality graphic materials continuously. This service is aimed at companies that run frequent campaigns and need a consistent visual identity without relying on manual processes.",
    },
    features: { es: [], en: [] },
    shortText: {
      es: "Implementación de un entorno creativo especializado que combina inteligencia artificial con procesos de diseño estratégico para producir materiales gráficos de alta calidad de forma continua. Este servicio está…",
      en: "Implementation of a specialized creative environment that combines artificial intelligence with strategic design processes to produce high-quality graphic materials continuously. This service is…",
    },
    price: 52480,
    image: "/svc-12.jpg",
    sku: "mnx-12",
    related: [10, 11, 9],
  },
  {
    id: CUSTOM_PRODUCT_ID,
    slug: "personalizado",
    category: "custom",
    title: { es: "Personalizado", en: "Custom" },
    description: { es: "", en: "" },
    features: { es: [], en: [] },
    price: 0,
    image: "/svc-12.jpg",
    sku: "mnx-custom",
    related: [],
    custom: true,
  },
];

export const catalogProducts = products.filter((p) => !p.custom);

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function formatPrice(value: number, lang: "es" | "en" = "es", withCents = false): string {
  return new Intl.NumberFormat(lang === "es" ? "es-MX" : "en-US", {
    style: "currency",
    currency: "MXN",
    minimumFractionDigits: withCents ? 2 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

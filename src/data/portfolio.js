export const personalInfo = {
  name: "Sebastian Salvatierra",
  title: "Desarrollador Full Stack",
  subtitle: "React · Node.js · Angular · Flutter",
  email: "scisneros0102@gmail.com",
  phone: "923 489 514",
  linkedin: "https://www.linkedin.com/in/sebastian-salvatierra-cisneros",
  github: "https://github.com/scisneros0102",
  location: "Huancayo, Perú",
  bio: "Egresado de Diseño y Desarrollo de Software con experiencia en desarrollo de aplicaciones web y móviles. He participado en la creación e integración de APIs REST, gestión de bases de datos y desarrollo de soluciones tecnológicas orientadas a mejorar procesos y experiencia de usuario.",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      { name: "React", level: 90 },
      { name: "Angular", level: 80 },
      { name: "TypeScript", level: 75 },
      { name: "JavaScript", level: 90 },
    ],
  },
  {
    category: "Mobile",
    items: [
      { name: "Flutter", level: 75 },
      { name: "React Native", level: 65 },
      { name: "Android Studio", level: 60 },
      { name: "Kotlin", level: 55 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: 75 },
      { name: "Django", level: 60 },
      { name: "Java / Spring Boot", level: 65 },
      { name: "PHP / Laravel", level: 60 },
    ],
  },
  {
    category: "Bases de Datos",
    items: [
      { name: "MySQL", level: 80 },
      { name: "SQL Server", level: 70 },
    ],
  },
];

export const techIcons = [
  { name: "React", icon: "⚛️" },
  { name: "Angular", icon: "🔺" },
  { name: "Node.js", icon: "🟢" },
  { name: "Flutter", icon: "💙" },
  { name: "TypeScript", icon: "🔷" },
  { name: "JavaScript", icon: "🟡" },
  { name: "Python", icon: "🐍" },
  { name: "MySQL", icon: "🗄️" },
  { name: "Git", icon: "🔀" },
  { name: "Figma", icon: "🎨" },
  { name: "Postman", icon: "📮" },
  { name: "Django", icon: "🌿" },
];

export const experience = [
  {
    company: "Proyecto Freelance",
    role: "Desarrollador Full Stack — Sistema CRM Multiempresa",
    period: "Mayo 2026 – Presente",
    type: "Freelance · En progreso",
    color: "from-violet-500 to-fuchsia-600",
    description:
      "Diseño y desarrollo de un Sistema CRM multiempresa (arquitectura multitenant) con dos módulos independientes: gestión de leads, deals y vendedores con scraping de SUNAT; y flujo de aprobación con formularios digitales, panel back office y exportación a Excel.",
    tags: ["Angular", "Node.js", "MySQL", "Multitenant", "SUNAT API", "Dashboard", "Roles & Auth"],
  },
  {
    company: "ONPE – ODPE Huancayo",
    role: "Operador de Centro de Cómputo",
    period: "Abril 2026",
    type: "Gobierno",
    color: "from-blue-500 to-cyan-500",
    description:
      "Soporte técnico y operación de sistemas informáticos durante el proceso de Elecciones Generales 2026. Procesamiento y verificación de información electoral en sistemas oficiales.",
    tags: ["Soporte TI", "Sistemas Informáticos", "Alta presión"],
  },
  {
    company: "AGYM Inversiones",
    role: "Desarrollador Junior de Software",
    period: "Jun 2025 – Ene 2026",
    type: "Empresa privada",
    color: "from-violet-500 to-purple-600",
    description:
      "Desarrollo y mantenimiento de aplicaciones web con React y JavaScript. Integración y consumo de APIs REST, optimización de bases de datos y automatización de procesos internos.",
    tags: ["React", "Angular", "JavaScript", "APIs REST", "MySQL"],
  },
  {
    company: "MK Corporación",
    role: "Diseñador y Desarrollador de Software",
    period: "Feb 2025 – May 2025",
    type: "Empresa privada",
    color: "from-emerald-500 to-teal-500",
    description:
      "Desarrollo completo de landing page corporativa con secciones institucionales, formulario de contacto e integración de geolocalización mediante mapas interactivos.",
    tags: ["Landing Page", "Geolocalización", "UI/UX"],
  },
  {
    company: "Constructora & Multiservicios CAQUI E.I.R.L.",
    role: "Desarrollador Fullstack",
    period: "Ago 2024 – Feb 2025",
    type: "Prácticas profesionales",
    color: "from-orange-500 to-amber-500",
    description:
      "Implementación del módulo de productos en plataforma de facturación: APIs de productos/categorías, modales de registro, carrito de compras e integración con API de SUNAT.",
    tags: ["Java", "Spring Boot", "Angular", "MySQL", "SUNAT API"],
  },
];

export const projects = [
  {
    title: "Sistema CRM Multiempresa",
    description:
      "CRM empresarial con arquitectura multitenant que soporta dos empresas independientes. Incluye scraping de RUC/SUNAT, gestión de leads y deals, seguimiento de vendedores, flujo de aprobación con back office, formularios digitales y exportación de reportes a Excel.",
    tech: ["Angular", "Node.js", "MySQL", "JWT"],
    type: "Freelance · 80% completado",
    color: "from-violet-500 to-fuchsia-600",
    featured: true,
    highlights: [
      "Arquitectura multitenant",
      "Scraper SUNAT/RUC",
      "Panel back office",
      "Roles por empresa",
      "Exportación Excel",
    ],
  },
  {
    title: "Plataforma de Encomiendas",
    description:
      "Plataforma web y móvil para conectar empresas de transporte con clientes que envían encomiendas en todo el Perú. Proyecto de tesis profesional.",
    tech: ["Angular", "Node.js", "MySQL"],
    type: "Tesis",
    color: "from-violet-600 to-purple-700",
    highlights: ["Web + Móvil", "API REST", "Base de datos relacional"],
  },
  {
    title: "Tec Security",
    description:
      "Plataforma web y móvil con notificaciones instantáneas orientadas a la seguridad estudiantil. Permite alertas en tiempo real para la comunidad educativa.",
    tech: ["React", "Android Studio", "MySQL"],
    type: "Proyecto académico",
    color: "from-cyan-600 to-blue-700",
    highlights: ["Tiempo real", "Push notifications", "Android nativo"],
  },
  {
    title: "Sistema de Facturación CAQUI",
    description:
      "Módulo completo de productos para plataforma de facturación empresarial, incluyendo carrito de ventas e integración con SUNAT para validación de comprobantes electrónicos.",
    tech: ["Angular", "React", "Java", "Spring Boot", "PHP", "MySQL"],
    type: "Prácticas profesionales",
    color: "from-emerald-600 to-teal-700",
    highlights: ["SUNAT API", "Carrito de compras", "CRUD completo"],
  },
  {
    title: "Refugio de Patitas",
    description:
      "Aplicación web para gestión de adopción de mascotas. Permite registrar animales, gestionar solicitudes de adopción y administrar el refugio de forma eficiente.",
    tech: ["Laravel", "PHP", "MySQL"],
    type: "Proyecto académico",
    color: "from-rose-600 to-pink-700",
    highlights: ["CRUD", "Gestión de solicitudes", "Panel admin"],
  },
];

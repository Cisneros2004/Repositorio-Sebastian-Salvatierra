export const personalInfo = {
  name: "Sebastian Salvatierra",
  title: "Desarrollador Full Stack",
  subtitle: "Angular · React · Node.js",
  email: "scisneros0102@gmail.com",
  phone: "923 489 514",
  linkedin: "https://www.linkedin.com/in/sebastian-salvatierra-cisneros",
  github: "https://github.com/scisneros0102",
  location: "Huancayo, Perú",
  bio: "Desarrollador Fullstack egresado de Diseño y Desarrollo de Software (TECSUP), con experiencia construyendo aplicaciones web empresariales con Angular, React, Node.js, Spring Boot y MySQL. He desarrollado un CRM comercial con roles, dashboards e integraciones con SUNAT/RENIEC, y módulos de facturación electrónica conectados a la API de SUNAT. Además, brindo soporte técnico y capacitación a usuarios. Trabajo con Scrum, aprendo rápido y busco seguir creciendo dentro de un equipo de desarrollo.",
};

// Stack que más uso en proyectos reales
export const mainStack = ["Angular", "React", "Node.js", "Express", "MySQL", "TypeScript"];

export const skills = [
  {
    category: "Frontend",
    icon: "monitor",
    description: "Interfaces web responsivas y aplicaciones SPA",
    items: ["Angular", "React", "TypeScript", "JavaScript"],
  },
  {
    category: "Backend",
    icon: "server",
    description: "APIs REST, lógica de negocio y autenticación",
    items: ["Node.js", "Express", "Spring Boot", "Django", "Laravel"],
  },
  {
    category: "Bases de datos",
    icon: "database",
    description: "Modelado, normalización y consultas optimizadas",
    items: ["MySQL", "SQL Server"],
  },
  {
    category: "Móvil",
    icon: "smartphone",
    description: "Aplicaciones móviles multiplataforma y nativas",
    items: ["Flutter", "Android Studio"],
  },
  {
    category: "Lenguajes",
    icon: "code",
    description: "Lenguajes con los que he trabajado",
    items: ["Java", "Python", "C#", "C++", "Kotlin", "Dart", "PHP"],
  },
  {
    category: "Herramientas y metodologías",
    icon: "wrench",
    description: "Flujo de trabajo y colaboración en equipo",
    items: ["Git", "GitHub", "Postman", "VS Code", "Figma", "IA", "Scrum", "APIs REST"],
  },
];

export const experience = [
  {
    company: "MK Corporación",
    role: "Desarrollador Fullstack de Software",
    period: "Jun 2026 – Nov 2026",
    type: "Empresa privada",
    color: "from-violet-500 to-fuchsia-600",
    description:
      "Desarrollo e implementación del CRM para la gestión comercial de Entel y Culqi. Diseño de API REST y lógica de negocio con cálculo automático de ARPU, cargo fijo y reglas comerciales; autenticación con roles (Administrador, Supervisor, Ejecutivo y Back Office); dashboards, reportes y exportación; consulta automática de DNI/RUC integrada con SUNAT/RENIEC; despliegue en la nube y capacitación a usuarios finales bajo Scrum.",
    tags: ["Angular", "Node.js", "Express", "MySQL", "SUNAT/RENIEC", "Dashboards", "Roles & Auth", "Scrum"],
  },
  {
    company: "ONPE – ODPE Huancayo",
    role: "Operador de Centro de Cómputo",
    period: "Abr 2026",
    type: "Sector público",
    color: "from-blue-500 to-cyan-500",
    description:
      "Operación y soporte de sistemas informáticos durante las Elecciones Generales 2026. Procesamiento, verificación y registro de información electoral en sistemas oficiales; monitoreo de equipos y resolución de incidencias técnicas cumpliendo protocolos de seguridad y confidencialidad.",
    tags: ["Soporte TI", "Sistemas Informáticos", "Seguridad de la información"],
  },
  {
    company: "AGYM Inversiones",
    role: "Desarrollador Junior de Software",
    period: "Jun 2025 – Ene 2026",
    type: "Empresa privada",
    color: "from-violet-500 to-purple-600",
    description:
      "Desarrollo y mantenimiento de aplicaciones web con React y JavaScript: nuevas funcionalidades y mejoras de rendimiento. Integración y consumo de APIs REST para visualización de información en tiempo real, optimización de bases de datos, automatización de procesos internos, pruebas funcionales, despliegues y soporte a usuarios internos.",
    tags: ["React", "JavaScript", "APIs REST", "MySQL"],
  },
  {
    company: "MK Corporación",
    role: "Diseñador y Desarrollador de Software",
    period: "Feb 2025 – May 2025",
    type: "Empresa privada",
    color: "from-emerald-500 to-teal-500",
    description:
      "Landing page corporativa con secciones institucionales, servicios, formulario de contacto y mapa interactivo de oficinas.",
    tags: ["Landing Page", "Mapas interactivos", "UI/UX"],
  },
  {
    company: "Caqui Systems & Hns",
    role: "Practicante Desarrollador Fullstack",
    period: "Ago 2024 – Feb 2025",
    type: "Prácticas profesionales",
    color: "from-orange-500 to-amber-500",
    description:
      "Módulo de productos de una plataforma de facturación electrónica: creación y consumo de APIs de productos y categorías, modales de registro y edición, flujo de ventas con carrito de compras e integración con la API de SUNAT para comprobantes electrónicos.",
    tags: ["Java", "Spring Boot", "Angular", "MySQL", "SUNAT API"],
  },
];

export const projects = [
  {
    title: "CRM Comercial Entel & Culqi",
    description:
      "CRM para la gestión comercial de Entel y Culqi desarrollado en MK Corporación. Roles y permisos (Administrador, Supervisor, Ejecutivo y Back Office), cálculo automático de ARPU y cargo fijo, consulta automática de DNI/RUC con SUNAT/RENIEC, dashboards, reportes y exportación de información. Desplegado en la nube.",
    tech: ["Angular", "Node.js", "Express", "MySQL"],
    type: "MK Corporación · En producción",
    color: "from-violet-500 to-fuchsia-600",
    featured: true,
    highlights: [
      "Roles y permisos",
      "Integración SUNAT/RENIEC",
      "Cálculo de ARPU",
      "Dashboards y reportes",
      "Despliegue en la nube",
    ],
  },
  {
    title: "Marketplace de Encomiendas",
    description:
      "Plataforma web y móvil que conecta empresas de transporte con clientes que envían encomiendas en todo el Perú. Proyecto de tesis.",
    tech: ["Angular", "Node.js"],
    type: "Tesis",
    color: "from-violet-600 to-purple-700",
    highlights: ["Web + Móvil", "API REST", "Marketplace"],
  },
  {
    title: "Base de Datos Avanzada",
    description:
      "Diseño, normalización y consultas optimizadas en MySQL, integradas a aplicaciones web.",
    tech: ["MySQL", "React"],
    type: "Proyecto académico · 2023-II",
    color: "from-amber-600 to-orange-700",
    highlights: ["Normalización", "Consultas optimizadas", "Integración web"],
  },
  {
    title: "Tec Security",
    description:
      "Plataforma web y móvil con notificaciones instantáneas orientadas a la seguridad estudiantil. Permite alertas en tiempo real para la comunidad educativa.",
    tech: ["React", "Android Studio", "MySQL"],
    type: "Proyecto académico · 2023-I",
    color: "from-cyan-600 to-blue-700",
    highlights: ["Tiempo real", "Push notifications", "Android nativo"],
  },
  {
    title: "Facturación Electrónica — Caqui Systems",
    description:
      "Módulo de productos para una plataforma de facturación electrónica: APIs de productos y categorías, modales de registro y edición, flujo de ventas con carrito de compras e integración con la API de SUNAT para comprobantes electrónicos.",
    tech: ["Java", "Spring Boot", "Angular", "MySQL"],
    type: "Prácticas profesionales",
    color: "from-emerald-600 to-teal-700",
    highlights: ["SUNAT API", "Carrito de compras", "CRUD completo"],
  },
  {
    title: "Refugio de Patitas",
    description:
      "Aplicación web para gestión de adopción de mascotas. Permite registrar animales, gestionar solicitudes de adopción y administrar el refugio de forma eficiente.",
    tech: ["Laravel", "PHP", "MySQL"],
    type: "Proyecto académico · 2022-I",
    color: "from-rose-600 to-pink-700",
    highlights: ["CRUD", "Gestión de solicitudes", "Panel admin"],
  },
];

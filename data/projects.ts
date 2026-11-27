export type ProjectRoleFeatures = {
  role: string;
  features: string[];
};

export type CaseStudyGalleryItem = {
  id: string;
  label: string;
  caption: string;
  imageSrc?: string;
};

export type ProjectItem = {
  id: string;
  title: string;
  shortTitle: string;
  featured: boolean;
  badgeText: string;
  summary: string;
  thumbnailSrc?: string;
  technologies: string[];
  context: {
    location: string;
    previousProcess: string;
    painPoints: string[];
  };
  objective: string;
  solution: string;
  rolesAndFeatures: ProjectRoleFeatures[];
  authSummary: string;
  teamContext: string;
  individualContributions: string[];
  learningsAndResults: string[];
  gallery: CaseStudyGalleryItem[];
};

export const projects: ProjectItem[] = [
  {
    id: "spa-deseo",
    title: "Sistema Integral de Gestión y Agendamiento para Spa Deseo",
    shortTitle: "Spa Deseo",
    featured: true,
    badgeText: "Proyecto destacado",
    summary:
      "Aplicación web desarrollada en equipo para centralizar el agendamiento, clientes, manicuristas, inventario, contabilidad y operaciones de un spa de uñas en Bello, Antioquia.",
    technologies: [
      "Python",
      "Django",
      "Tailwind CSS",
      "SQLite",
      "HTML",
      "CSS",
      "JavaScript",
      "Google OAuth 2.0",
    ],
    context: {
      location: "Bello, Antioquia",
      previousProcess:
        "Antes de implementar el sistema, la administración de las citas se realizaba manualmente.",
      painPoints: [
        "Cruces de horarios.",
        "Desorganización de las citas.",
        "Mensajes perdidos.",
        "Dificultades para consultar la agenda.",
        "Estrés para la administradora y las clientas.",
      ],
    },
    objective:
      "Centralizar y ordenar la gestión diaria y el agendamiento de citas de Spa Deseo mediante una aplicación web con roles diferenciados para clientas, manicuristas y administración.",
    solution:
      "Se desarrolló en equipo una aplicación web para centralizar la gestión del spa. El sistema permite administrar citas, clientes, manicuristas, servicios y otras operaciones del negocio con autenticación y control de acceso mediante los mecanismos de Django y perfiles personalizados para los diferentes roles.",
    rolesAndFeatures: [
      {
        role: "Cliente",
        features: [
          "Registro e inicio de sesión.",
          "Inicio de sesión con Google.",
          "Agendamiento de citas.",
          "Consulta de sus citas mediante calendario.",
          "Visualización del portafolio de manicuristas.",
          "Publicación de reseñas.",
          "Consulta y descarga de facturas PDF.",
          "Edición de perfil.",
        ],
      },
      {
        role: "Manicurista",
        features: [
          "Consulta de calendario y citas.",
          "Visualización de clientes.",
          "Creación y administración de su portafolio.",
          "Edición de perfil.",
        ],
      },
      {
        role: "Administradora",
        features: [
          "Gestión de operaciones.",
          "Administración de inventario.",
          "Gestión contable.",
          "Administración general del sistema.",
        ],
      },
    ],
    authSummary:
      "El sistema utiliza autenticación y control de acceso mediante los mecanismos de Django y perfiles personalizados para los diferentes roles.",
    teamContext:
      "Este proyecto fue desarrollado en equipo. Los puntos a continuación corresponden específicamente a mi contribución individual dentro del desarrollo.",
    individualContributions: [
      "Desarrollo de vistas.",
      "Implementación de rutas.",
      "Construcción y organización de plantillas.",
      "Diseño final de la interfaz.",
      "Conexión de la interfaz con los flujos de la aplicación.",
      "Ajustes visuales y funcionales.",
    ],
    learningsAndResults: [
      "Reemplazo del manejo manual por WhatsApp con un flujo centralizado para citas, agendas, servicios y roles del negocio.",
      "Mayor claridad operativa al separar permisos y vistas según el perfil de cliente, manicurista y administradora.",
      "Aprendizaje práctico en trabajo colaborativo, integración de Google OAuth 2.0 y conexión entre interfaz, rutas y lógica en Django.",
    ],
    gallery: [
      {
        id: "agendamiento-calendario",
        label: "Captura 01 · Agendamiento y calendario",
        caption:
          "Espacio reservado para la captura real del flujo de reserva y consulta de citas.",
      },
      {
        id: "portafolio-roles",
        label: "Captura 02 · Portafolios y perfiles",
        caption:
          "Espacio reservado para la captura real de perfiles y portafolios de manicuristas.",
      },
      {
        id: "panel-administracion",
        label: "Captura 03 · Gestión administrativa",
        caption:
          "Espacio reservado para la captura real de operaciones, inventario o facturas.",
      },
    ],
  },
];
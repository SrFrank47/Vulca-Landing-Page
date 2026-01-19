export type ServiceItem = {
  id: string;
  name: string;
  description: string;
  icon?: string; // path under /public/icons
};

export const site = {
  name: "VulcaExpress",
  tagline: "Vulcanización Móvil 24/7",
  city: "Talca",
  countryCode: "+56",
  phoneNumber: "912345678", // sin espacios, para tel:
  whatsappNumber: "56912345678", // con código país sin +, para wa.me
  whatsappMessage:
    "Hola, necesito asistencia con una rueda pinchada. ¿Pueden ayudarme?",
  addressShort: "Talca, Chile",
  webUrl: "https://vulcaexpress.cl",
  logoPath: "/file.svg",
  heroImage:
    "https://res.cloudinary.com/dwqfvkoq7/image/upload/v1768783968/Doble_garant%C3%ADa_unidad_m%C3%B3vil_taller_f%C3%ADsico_ad4fv0.png",
  mapImage:
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80",
  ogImage: "/next.svg",
  services: <ServiceItem[]>[
    {
      id: "vulcanizacion",
      name: "Vulcanización",
      description:
        "Reparación de pinchazos en sitio, sellado profesional para volver a la ruta.",
      icon: "/icons/patch.svg",
    },
    {
      id: "cambio-rueda",
      name: "Cambio de Rueda",
      description:
        "Instalación de rueda de repuesto o reemplazo de neumáticos a domicilio.",
      icon: "/icons/wheel.svg",
    },
    {
      id: "puente-bateria",
      name: "Puente de Batería",
      description:
        "Arranque de batería en ruta, técnicos certificados y equipos seguros.",
      icon: "/icons/battery.svg",
    },
    {
      id: "taller-fisico",
      name: "Taller Físico",
      description:
        "Reparaciones mayores y cambios de neumáticos con balanceo y alineación.",
      icon: "/icons/workshop.svg",
    },
  ],
} as const;

export type SiteConfig = typeof site;

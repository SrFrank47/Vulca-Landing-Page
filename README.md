# VulcaExpress - Landing Page

Landing page profesional para servicio de vulcanización móvil 24/7 en Talca, Chile.

## Descripción

Sitio web moderno y responsivo desarrollado con Next.js 16 para VulcaExpress, un servicio de asistencia vehicular en ruta que ofrece vulcanización, cambio de neumáticos y puente de batería con respaldo de taller físico.

## Características

### Tecnologías Principales

- **Framework**: Next.js 16.1.3 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS v4
- **Animaciones**: GSAP 3.14.2 + ScrollTrigger
- **Mapas**: Leaflet + React-Leaflet (OpenStreetMap)
- **Tipografías**: Inter (body) + Space Grotesk (display) via next/font
- **Iconos**: Lucide React

### Funcionalidades

- Landing page completa con 9 secciones optimizadas
- Animaciones suaves de entrada y scroll-triggered
- Mapa interactivo de cobertura con OpenStreetMap
- Integración WhatsApp y llamada directa
- Botón flotante de contacto con scroll-to-top
- Carrusel infinito de testimonios estilo Google Reviews
- SEO optimizado con JSON-LD para LocalBusiness
- Modo oscuro nativo con tema personalizado
- Páginas legales (Términos y Privacidad)
- Completamente responsivo (mobile-first)

## Estructura del Proyecto

```
vulca-landing/
├── src/
│   ├── app/
│   │   ├── layout.tsx           # Layout raíz con SEO y JSON-LD
│   │   ├── page.tsx             # Página principal
│   │   ├── globals.css          # Estilos globales
│   │   ├── privacidad/          # Página de privacidad
│   │   ├── terminos/            # Página de términos
│   │   ├── robots.ts            # Robots.txt
│   │   └── sitemap.ts           # Sitemap XML
│   ├── components/
│   │   ├── common/              # Componentes reutilizables
│   │   │   ├── CallButton.tsx
│   │   │   ├── WhatsAppButton.tsx
│   │   │   └── FloatingActions.tsx
│   │   ├── layout/              # Header y Footer
│   │   ├── sections/            # Secciones del landing
│   │   │   ├── Hero.tsx
│   │   │   ├── Safety.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Workshop.tsx
│   │   │   ├── HowItWorks.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   ├── Coverage.tsx
│   │   │   ├── CoverageMap.tsx
│   │   │   └── CTA.tsx
│   │   └── ui/                  # Componentes UI base
│   ├── config/
│   │   ├── site.ts              # Configuración del sitio
│   │   └── seo.ts               # Metadata SEO
│   └── lib/
│       └── utils.ts             # Utilidades y helpers
├── public/
│   ├── icons/                   # Iconos SVG y PNG
│   └── images/                  # Imágenes del sitio
└── package.json
```

## Instalación

### Requisitos Previos

- Node.js 18.x o superior
- npm o yarn

### Pasos de Instalación

1. Clonar el repositorio:
```bash
git clone https://github.com/SrFrank47/Vulca-Landing-Page.git
cd Vulca-Landing-Page
```

2. Instalar dependencias:
```bash
npm install
```

3. Iniciar servidor de desarrollo:
```bash
npm run dev
```

4. Abrir en el navegador:
```
http://localhost:3000
```

## Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo (Turbopack)
npm run build    # Build de producción
npm run start    # Servidor de producción
npm run lint     # Ejecutar ESLint
```

## Configuración

### Configuración del Sitio

Editar `src/config/site.ts` para personalizar:

- Nombre y tagline del negocio
- Ciudad y dirección
- Números de teléfono y WhatsApp
- Servicios ofrecidos
- URLs de imágenes

### Configuración SEO

Editar `src/config/seo.ts` para:

- Metadatos Open Graph
- Twitter Cards
- Descripción del sitio
- Palabras clave

### Coordenadas del Mapa

Actualizar coordenadas en `src/components/sections/Coverage.tsx`:

```typescript
const TALCA_CENTER: [number, number] = [-35.4264, -71.6554];
const COVERAGE_RADIUS = 5000; // metros
```

## Despliegue

### Vercel (Recomendado)

1. Conectar repositorio en Vercel
2. Configurar variables de entorno si es necesario
3. Deploy automático con cada push a main

### Otros Proveedores

El proyecto es compatible con cualquier plataforma que soporte Next.js:

- Netlify
- AWS Amplify
- Azure Static Web Apps
- Railway
- Render

Comando de build:
```bash
npm run build
```

Directorio de salida: `.next`

## Variables de Entorno

Crear `.env.local` para variables sensibles:

```env
# Ejemplo (opcional)
NEXT_PUBLIC_ANALYTICS_ID=tu_id_analytics
```

## Optimizaciones

- Imágenes optimizadas con next/image
- Código splitting automático
- Prefetch de enlaces
- Compresión de assets
- Font optimization
- CSS minificado
- Tree shaking

## Navegadores Soportados

- Chrome (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Edge (últimas 2 versiones)
- Mobile Safari iOS 12+
- Chrome Android

## Licencia

Este proyecto es privado y propietario de VulcaExpress.

## Contacto

Para consultas sobre el desarrollo o mantenimiento del sitio:

- Repositorio: https://github.com/SrFrank47/Vulca-Landing-Page
- Desarrollador: SrFrank47

## Créditos

### Bibliotecas de Terceros

- Next.js - Framework React
- Tailwind CSS - Framework de estilos
- GSAP - Librería de animaciones
- Leaflet - Mapas interactivos
- Lucide React - Iconos

### Imágenes

Las imágenes del sitio son proporcionadas por el cliente o bajo licencia apropiada.

---

Desarrollado con Next.js 16 y TypeScript

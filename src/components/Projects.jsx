import { motion as Motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import greenHill from "../assets/green-hill.webp";
import tourhiLogo from "../assets/tourhiapp/logo.webp";
import museoFranciscoVilla from "../assets/tourhiapp/museo-francisco-villa.webp";
import palacioAlvarado from "../assets/tourhiapp/palacio-alvarado.webp";
import sanJose from "../assets/tourhiapp/san-jose.webp";
import teatroHidalgo from "../assets/tourhiapp/teatro-hidalgo.webp";
import mercadoHidalgo from "../assets/tourhiapp/mercado-hidalgo.webp";
import minaLaPrieta from "../assets/tourhiapp/mina-la-prieta.webp";
import digitReportsScreenshot from "../assets/screenshots/digitreports.webp";
import sgcvScreenshot from "../assets/screenshots/sgcv.webp";
import sneMapsScreenshot from "../assets/screenshots/snemaps.webp";
import sonicRScreenshot from "../assets/screenshots/sonic-r-64.webp";
import sgcvHome from "../assets/screenshots/sgcv-inicio.webp";
import sgcvVentilation from "../assets/screenshots/sgcv-ventilacion.webp";
import sneMapsHome from "../assets/screenshots/snemaps-inicio.webp";
import sneMapsList from "../assets/screenshots/snemaps-lista.webp";
import digitReportsSales from "../assets/screenshots/digitreports-ventas.webp";
import radicalCity from "../assets/screenshots/radical-city.webp";
import regalRuin from "../assets/screenshots/regal-ruin.webp";
import reactiveFactory from "../assets/screenshots/reactive-factory.webp";
import radiantEmerald from "../assets/screenshots/radiant-emerald.webp";

const projects = [
  {
    title: "SGCV · Invernadero inteligente",
    description:
      "Prototipo de monitoreo y ventilación con acceso desde redes locales y externas. El ESP32 envía lecturas por WebSocket a Node.js para guardarlas en PostgreSQL y mostrarlas en Angular. La demo usa sensores simulados.",
    tech: "Angular • Node.js • PostgreSQL • ESP32 • WebSocket",
    screenshots: [
      { src: sgcvScreenshot, caption: "Panel de temperaturas de los tres sensores simulados" },
      { src: sgcvVentilation, caption: "Controles de ventilación simulados" },
      { src: sgcvHome, caption: "Pantalla de bienvenida de la demo" },
    ],
    demo: "https://elihuontiveros.github.io/SGCV-Demo/",
    repo: "https://github.com/ElihuOntiveros/SGCV-Demo",
    repoLabel: "Código de la demo",
  },
  {
    title: "SNEMAPS",
    description:
      "Portal de vacantes desarrollado para el Servicio Nacional del Empleo. La demo permite filtrar vacantes ficticias en un mapa o una tabla y publicar ejemplos que se guardan en el navegador.",
    tech: "PHP • MySQL • JavaScript • Leaflet",
    screenshots: [
      { src: sneMapsScreenshot, caption: "Mapa de Hidalgo del Parral con vacantes de ejemplo" },
      { src: sneMapsList, caption: "Lista de vacantes con filtros de búsqueda" },
      { src: sneMapsHome, caption: "Pantalla de inicio del portal" },
    ],
    demo: "https://elihuontiveros.github.io/snemaps-demo/",
    repo: "https://github.com/ElihuOntiveros/snemaps-demo",
    repoLabel: "Código de la demo",
  },
  {
    title: "Sonic R 64",
    description:
      "Port no oficial para Nintendo 64. El prototipo tiene cinco circuitos jugables, Grand Prix y Time Attack. La versión pública v0.1.0-docs reúne capturas, mediciones y un analizador de rendimiento.",
    tech: "C++ • Pyrite64 • libdragon • Tiny3D • Python",
    screenshots: [
      { src: sonicRScreenshot, caption: "Parrilla de salida de Resort Island" },
      { src: radicalCity, caption: "Salida de Radical City frente al túnel iluminado" },
      { src: regalRuin, caption: "Salida de Regal Ruin con las rampas y las pirámides al fondo" },
      { src: reactiveFactory, caption: "Parrilla de salida de Reactive Factory" },
      { src: radiantEmerald, caption: "Salida de Radiant Emerald sobre la pista multicolor" },
    ],
    repo: "https://github.com/ElihuOntiveros/sonic-r-64",
    repoLabel: "Documentación",
    release: "https://github.com/ElihuOntiveros/sonic-r-64/releases/tag/v0.1.0-docs",
  },
  {
    title: "Sonic Mania 64",
    description:
      "Port nativo parcial para Nintendo 64 con Green Hill Zone Act 1 jugable y vistas previas de otros mapas. Incluye conversores de RSDKv5 y pruebas reproducibles. Requiere Expansion Pak y una copia del juego para PC para compilar.",
    tech: "C++ • Pyrite64 • libdragon • RSDKv5",
    image: {
      src: greenHill,
      alt: "Green Hill Zone en Sonic Mania",
      credit: "Captura del juego original · © SEGA",
      source: "https://store.steampowered.com/app/584400/Sonic_Mania/",
    },
    repo: "https://github.com/ElihuOntiveros/SonicMania64",
  },
  {
    title: "DigitReports",
    description:
      "Aplicación web de reportes que consulta datos de establecimientos en Firebird y permite filtrar por fecha y generar reportes de ventas.",
    tech: "React • TypeScript • Quarkus • Firebird",
    screenshots: [
      { src: digitReportsScreenshot, caption: "Inicio con acceso a Tablas, Ventas, Clientes y Bancos" },
      { src: digitReportsSales, caption: "Vista de reportes de ventas con los filtros de fecha" },
    ],
  },
  {
    title: "TourhiApp",
    description:
      "Aplicación móvil de realidad aumentada que muestra modelos 3D de monumentos históricos de Parral, Chihuahua.",
    tech: "Kotlin • Java • Unity",
    galleryCover: tourhiLogo,
    galleryLabel: "atracciones",
    screenshots: [
      { src: minaLaPrieta, caption: "Mina La Prieta" },
      { src: museoFranciscoVilla, caption: "Museo Francisco Villa" },
      { src: palacioAlvarado, caption: "Palacio Alvarado" },
      { src: sanJose, caption: "Templo de San José" },
      { src: teatroHidalgo, caption: "Teatro Hidalgo" },
      { src: mercadoHidalgo, caption: "Mercado Hidalgo" },
    ],
  },
];

export default function Projects() {
  return (
    <Motion.section
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      className="bg-white/30 backdrop-blur-none md:backdrop-blur-sm p-4 sm:p-8 rounded-[40px]"
    >
      <h2 className="text-3xl font-bold mb-8 text-center text-slate-700">Proyectos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Motion.section>
  );
}

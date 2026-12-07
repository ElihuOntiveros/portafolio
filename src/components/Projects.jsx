import { motion as Motion } from "framer-motion";
import { FaGamepad, FaVideo } from "react-icons/fa";
import ProjectCard from "./ProjectCard";
import tourhiArtwork from "../assets/project3.svg";
import digitReportsScreenshot from "../assets/screenshots/digitreports.webp";
import sgcvScreenshot from "../assets/screenshots/sgcv.webp";
import sneMapsScreenshot from "../assets/screenshots/snemaps.webp";
import sonicRScreenshot from "../assets/screenshots/sonic-r-64.webp";

const projects = [
  {
    title: "SGCV · Invernadero inteligente",
    description:
      "Sistema de monitoreo de temperatura y control manual de ventilación con ESP32. La demo simula tres sensores y permite consultar gráficas, configurar el catálogo y accionar los ventiladores.",
    tech: "Angular • Node.js • PostgreSQL • ESP32",
    screenshot: sgcvScreenshot,
    screenshotAlt: "Panel con las lecturas de temperatura de los tres sensores simulados",
    demo: "https://elihuontiveros.github.io/SGCV-Demo/",
    repo: "https://github.com/ElihuOntiveros/SGCV-Demo",
    repoLabel: "Código de la demo",
  },
  {
    title: "SNEMAPS",
    description:
      "Portal de vacantes desarrollado para el Servicio Nacional del Empleo. La demo permite filtrar vacantes ficticias en un mapa o una tabla y publicar ejemplos que se guardan en el navegador.",
    tech: "PHP • MySQL • JavaScript • Leaflet",
    screenshot: sneMapsScreenshot,
    screenshotAlt: "Mapa de Hidalgo del Parral con tres vacantes de ejemplo y filtros de búsqueda",
    demo: "https://elihuontiveros.github.io/snemaps-demo/",
    repo: "https://github.com/ElihuOntiveros/snemaps-demo",
    repoLabel: "Código de la demo",
  },
  {
    title: "Sonic R 64",
    description:
      "Port no oficial para Nintendo 64. El prototipo tiene cinco circuitos jugables, Grand Prix y Time Attack. La versión pública v0.1.0-docs reúne capturas, mediciones y un analizador de rendimiento.",
    tech: "Pyrite64 • libdragon • Tiny3D • Python",
    screenshot: sonicRScreenshot,
    screenshotAlt: "Corredores en la parrilla de salida de Resort Island durante una repetición",
    repo: "https://github.com/ElihuOntiveros/sonic-r-64",
    repoLabel: "Documentación",
    release: "https://github.com/ElihuOntiveros/sonic-r-64/releases/tag/v0.1.0-docs",
  },
  {
    title: "Sonic Mania 64",
    description:
      "Port nativo parcial para Nintendo 64 con Green Hill Zone Act 1 jugable y vistas previas de otros mapas. Incluye conversores de RSDKv5 y pruebas reproducibles. Requiere Expansion Pak y una copia del juego para PC para compilar.",
    tech: "C++ • Pyrite64 • libdragon • RSDKv5",
    icon: FaGamepad,
    repo: "https://github.com/ElihuOntiveros/SonicMania64",
  },
  {
    title: "DigitReports",
    description:
      "Aplicación web de reportes que consulta datos de establecimientos en Firebird y permite filtrar por fecha y generar reportes de ventas.",
    tech: "React • TypeScript • Quarkus • Firebird",
    screenshot: digitReportsScreenshot,
    screenshotAlt: "Pantalla de inicio con los módulos Tablas, Ventas, Clientes y Bancos",
  },
  {
    title: "Strike",
    description:
      "Prototipo de visión por computadora que detecta una pelota con una cámara, estima su velocidad y guarda las mediciones en un archivo CSV.",
    tech: "Python • OpenCV • NumPy",
    icon: FaVideo,
    repo: "https://github.com/ElihuOntiveros/Strike",
  },
  {
    title: "TourhiApp",
    description:
      "Aplicación móvil de realidad aumentada que muestra modelos 3D de monumentos históricos de Parral, Chihuahua.",
    tech: "Kotlin • Java • Unity",
    image: tourhiArtwork,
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

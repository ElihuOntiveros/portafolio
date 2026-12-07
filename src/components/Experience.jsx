import { motion as Motion } from "framer-motion";

const jobs = [
  {
    title: "Técnico independiente en soporte y diagnóstico electrónico",
    company: "Por cuenta propia · Hidalgo del Parral, Chihuahua",
    date: "Dic 2025 – Actualidad",
    functions: [
      "Diagnóstico y reparación a nivel componente en placas PCB con multímetro y microsoldadura. Integración de RP2040 y ESP32, reemplazo de circuitos integrados y puertos, y reconstrucción de pistas.",
      "Mantenimiento preventivo y correctivo de computadoras, actualización de firmware y resolución de fallas de hardware y software.",
      "Atención a clientes, gestión de garantías y seguimiento posventa de equipo tecnológico en Mercado Libre.",
    ],
  },
  {
    title: "Desarrollador Frontend Jr. (prácticas profesionales)",
    company: "SICWS · Sistema de Reportes Empresariales",
    date: "Dic 2024 – Abr 2025",
    desc: "Desarrollo de interfaces en React para reportes empresariales, integración de datos del backend y corrección de incidencias durante pruebas e implementación.",
  },
  {
    title: "Soporte técnico y desarrollador web",
    company: "Servicio Nacional del Empleo",
    date: "Abr 2023 – Sep 2023",
    functions: [
      "Soporte a usuarios, mantenimiento de equipos y apoyo en la configuración básica de la red interna.",
      "Mantenimiento de sitios institucionales, apoyo en gestión de hosting y consultas en MySQL para resolver incidencias.",
    ],
  },
];

export default function Experience() {
  return (
    <Motion.section
      id="experience"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h2 className="text-3xl font-bold mb-8 text-slate-800 text-center">Experiencia</h2>
      <div className="space-y-6">
        {jobs.map((job, i) => (
          <div key={i} className="glass p-6 rounded-3xl bg-white/70 hover:bg-white/90 transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-800 mb-1">{job.title}</h3>
              <div className="inline-block px-3 py-1 bg-white rounded-lg shadow-sm border border-slate-100 mb-2">
                <p className="font-bold text-sm bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent">{job.company}</p>
              </div>
              {job.functions ? (
                <ul className="list-disc pl-7 pr-3 py-3 space-y-2 text-slate-600 leading-relaxed font-medium bg-white/40 rounded-xl border border-white/50">
                  {job.functions.map((item) => <li key={item}>{item}</li>)}
                </ul>
              ) : <p className="text-slate-600 leading-relaxed font-medium bg-white/40 p-3 rounded-xl border border-white/50">
                {job.desc}
              </p>}
            </div>
            <div className="sm:text-right">
              <span className="inline-block px-4 py-2 text-white rounded-full text-sm font-bold shadow-md bg-gradient-to-r from-purple-600 to-cyan-500">
                {job.date}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Motion.section>
  );
}

import { motion as Motion } from "framer-motion";

const studies = [
  {
    title: "Ingeniería en Tecnologías de la Información · Redes Inteligentes y Ciberseguridad",
    school: "Universidad Tecnológica de Parral",
    date: "2020 – 2025",
    credential: "Titulado con cédula profesional",
  },
  {
    title: "Profesional Técnico Bachiller en Informática",
    school: "CONALEP 156",
    date: "2017 – 2020",
  },
];

export default function Education() {
  return (
    <Motion.section
      id="education"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h2 className="text-3xl font-bold mb-8 text-slate-800 text-center">Educación</h2>
      <div className="space-y-6">
        {studies.map((s, i) => (
          <div key={i} className="glass p-6 rounded-3xl bg-white/70 hover:bg-white/90 transition-colors flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-slate-800 mb-2">{s.title}</h3>
              <div className="inline-block px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100 mb-2">
                <p className="font-bold text-sm bg-gradient-to-r from-purple-600 to-cyan-500 bg-clip-text text-transparent">{s.school}</p>
              </div>
              {s.credential && <p className="text-sm font-medium text-slate-600">{s.credential}</p>}
            </div>
            <div className="sm:text-right">
              <span className="inline-block px-4 py-2 text-white rounded-full text-sm font-bold shadow-md bg-gradient-to-r from-purple-600 to-cyan-500">
                {s.date}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="glass mt-6 rounded-3xl bg-white/70 p-6">
        <h3 className="mb-3 text-xl font-bold">Certificaciones y cursos</h3>
        <ul className="list-disc space-y-2 pl-5 text-slate-700">
          <li><strong>Cisco</strong> · Networking Essentials y NDG Linux Unhatched</li>
          <li><strong>Google</strong> · Aspectos básicos de la asistencia técnica y Fundamentos de la ciberseguridad</li>
          <li><strong>Microsoft</strong> · Azure AI Fundamentals (AI-900)</li>
        </ul>
      </div>
    </Motion.section>
  );
}

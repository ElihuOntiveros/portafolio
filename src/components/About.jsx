import { motion as Motion } from "framer-motion";

const skills = [
  { title: "Redes y cableado", details: "TCP/IP, IP estática, DHCP, NAT, reenvío de puertos, diagnóstico LAN y Wi-Fi, conectores RJ45 con T568B y fundamentos de ciberseguridad." },
  { title: "Electrónica y hardware", details: "Medición de voltaje y continuidad con multímetro, diagnóstico de placas PCB, microsoldadura, reemplazo de componentes y reconstrucción de pistas." },
  { title: "Soporte y sistemas", details: "Soporte presencial y remoto, mantenimiento de equipos, actualización de firmware, Windows y Linux (Ubuntu y Kali)." },
  { title: "Desarrollo y datos", details: "SQL (MySQL y Firebird), Python, C++, JavaScript, TypeScript, PHP, React, Angular, Git, GitHub y VirtualBox." },
  { title: "Idiomas", details: "Español nativo e inglés B2 (EnglishScore), con lectura de documentación y manuales técnicos." },
];

export default function About() {
  return (
    <Motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className=""
    >
      <h2 className="text-3xl font-bold mb-8 text-slate-800 text-center">Sobre mí</h2>
      <div className="glass p-4 sm:p-8 rounded-[40px] bg-white/60 backdrop-blur-xl shadow-sm border border-white/60">
        <div className="bg-white/50 p-4 sm:p-6 rounded-3xl border border-white/60 mb-6 shadow-sm">
          <p className="text-slate-700 leading-relaxed text-lg font-medium">
            Soy ingeniero en Tecnologías de la Información, especializado en Redes Inteligentes y Ciberseguridad. Mi trabajo se centra en identificar la causa de fallas de conectividad, infraestructura y hardware y comprobar el funcionamiento después de resolverlas, Trabajo por cuenta propia en mantenimiento de computadoras, reparación de celulares y microsoldadura. En desarrollo, he creado aplicaciones web para consultar bases de datos y un prototipo que integra un ESP32 con un servidor y un panel de monitoreo.
          </p>
        </div>
        <h3 className="mb-3 text-lg font-bold">Habilidades técnicas</h3>
        <dl className="grid gap-3 sm:grid-cols-2">
          {skills.map(({ title, details }) => (
            <div key={title} className="rounded-2xl border border-slate-100 bg-white p-4">
              <dt className="font-semibold text-slate-800">{title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-slate-600">{details}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Motion.section>
  );
}

import { motion as Motion } from "framer-motion";
import { FaReact, FaAngular, FaDatabase, FaMicrochip, FaNodeJs } from "react-icons/fa";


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
            Trabajo por cuenta propia en mantenimiento de computadoras, reparación de celulares y microsoldadura. En desarrollo, he creado aplicaciones web para consultar bases de datos y un prototipo que integra un ESP32 con un servidor y un panel de monitoreo.
          </p>
        </div>
        <div className="flex gap-4 flex-wrap justify-center">
          <span className="px-5 py-2 bg-white text-slate-700 text-sm font-bold rounded-full shadow-sm flex items-center gap-2 border border-slate-100"><FaReact className="text-[#61DAFB] text-lg" /> React</span>
          <span className="px-5 py-2 bg-white text-slate-700 text-sm font-bold rounded-full shadow-sm flex items-center gap-2 border border-slate-100"><FaAngular className="text-[#DD0031] text-lg" /> Angular</span>
          <span className="px-5 py-2 bg-white text-slate-700 text-sm font-bold rounded-full shadow-sm flex items-center gap-2 border border-slate-100"><FaNodeJs className="text-slate-500 text-lg" /> Node.js</span>
          <span className="px-5 py-2 bg-white text-slate-700 text-sm font-bold rounded-full shadow-sm flex items-center gap-2 border border-slate-100"><FaDatabase className="text-slate-500 text-lg" /> PostgreSQL y MySQL</span>
          <span className="px-5 py-2 bg-white text-slate-700 text-sm font-bold rounded-full shadow-sm flex items-center gap-2 border border-slate-100"><FaMicrochip className="text-slate-500 text-lg" /> ESP32</span>
        </div>
      </div>
    </Motion.section>
  );
}

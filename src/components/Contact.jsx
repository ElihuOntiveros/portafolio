import { motion as Motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <Motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="text-center"
    >
      <h2 className="text-3xl font-bold mb-6 text-slate-800">Contacto</h2>
      <div className="flex flex-wrap justify-center gap-4">
        <a
          href="mailto:martinelihuontiveros@gmail.com"
          className="glass px-6 py-3 rounded-full text-slate-600 font-bold bg-white hover:text-purple-800 transition flex items-center gap-2 shadow-md border border-white/50 hover:border-purple-400"
        >
          <FaEnvelope aria-hidden="true" /> <span className="text-sm">Correo</span>
        </a>
        <a
          href="https://github.com/elihuontiveros"
          target="_blank"
          rel="noopener noreferrer"
          className="glass px-6 py-3 rounded-full text-slate-600 font-bold bg-white hover:text-white transition flex items-center gap-2 group shadow-md border border-white/50 hover:border-cyan-400"
          style={{ transition: 'all 0.3s' }}
          onMouseEnter={(e) => e.currentTarget.style.background = "linear-gradient(135deg, #0ae6fa 0%, #b604f7 100%)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "white"}
        >
          <FaGithub className="group-hover:scale-110 transition-transform" /> <span className="text-sm">GitHub</span>
        </a>
        <a
          href="https://www.linkedin.com/in/martin-elihu-ontiveros-escarcega/"
          target="_blank"
          rel="noopener noreferrer"
          className="glass px-6 py-3 rounded-full text-slate-600 font-bold bg-white hover:text-white transition flex items-center gap-2 group shadow-md border border-white/50 hover:border-purple-400"
          style={{ transition: 'all 0.3s' }}
          onMouseEnter={(e) => e.currentTarget.style.background = "linear-gradient(135deg, #b604f7 0%, #0ae6fa 100%)"}
          onMouseLeave={(e) => e.currentTarget.style.background = "white"}
        >
          <FaLinkedin className="group-hover:scale-110 transition-transform" /> <span className="text-sm">LinkedIn</span>
        </a>
      </div>
    </Motion.section>
  );
}

import { motion as Motion } from "framer-motion";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

export default function ProjectCard({
  title,
  description,
  tech,
  image,
  screenshot,
  screenshotAlt,
  icon,
  demo,
  repo,
  repoLabel = "Ver código",
  release,
}) {
  const Icon = icon;

  return (
    <Motion.article
      className="glass rounded-[35px] overflow-hidden flex flex-col min-w-0 h-full bg-white relative"
      whileHover={{ y: -4 }}
    >
      {/* Glossy overlay handled by .glass class */}

      <div className="relative h-48 bg-white flex items-center justify-center overflow-hidden border-b-4 border-gray-100">
        {screenshot ? (
          <a
            href={screenshot}
            target="_blank"
            rel="noreferrer"
            aria-label={`Ampliar captura de ${title}`}
            className="block w-full h-full bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-purple-700"
          >
            <img
              src={screenshot}
              alt={screenshotAlt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain"
            />
          </a>
        ) : image ? (
          <img
            src={image}
            alt=""
            className="w-full h-full p-4 object-contain drop-shadow-md"
          />
        ) : (
          <div className="w-24 h-24 bg-purple-50 rounded-full flex items-center justify-center text-purple-700">
            {Icon && <Icon size={40} aria-hidden="true" />}
          </div>
        )}
      </div>

      <div className="p-5 flex-grow flex flex-col justify-between bg-gradient-to-b from-white to-gray-50">
        <div>
          <h3 className="text-xl font-extrabold text-slate-700 mb-2 text-center">{title}</h3>
          <div className="bg-slate-50/80 p-3 rounded-xl border border-white/60 shadow-inner">
            <p className="text-slate-600 text-sm text-center leading-relaxed font-medium">
              {description}
            </p>
          </div>
          <ul aria-label={`Tecnologías de ${title}`} className="mt-4 flex flex-wrap justify-center gap-2">
            {tech.split(" • ").map((technology) => (
              <li key={technology} className="px-3 py-1 rounded-full bg-purple-50 text-purple-800 text-sm font-semibold">{technology}</li>
            ))}
          </ul>
        </div>

        {(demo || repo || release) && <div className="mt-4 flex flex-wrap justify-center gap-3">
          {demo && (
            <a href={demo} target="_blank" rel="noreferrer" className="px-4 py-2 flex items-center gap-2 text-white bg-purple-700 rounded-full hover:bg-purple-800 transition-colors shadow-md">
              <FaExternalLinkAlt size={14} aria-hidden="true" /> Ver demo
            </a>
          )}
          {repo && (
            <a href={repo} target="_blank" rel="noreferrer" className="px-4 py-2 flex items-center gap-2 bg-gray-200 text-slate-700 rounded-full hover:bg-slate-300 transition-colors shadow-md">
              <FaGithub size={16} aria-hidden="true" /> {repoLabel}
            </a>
          )}
          {release && (
            <a href={release} target="_blank" rel="noreferrer" className="px-4 py-2 flex items-center gap-2 bg-gray-200 text-slate-700 rounded-full hover:bg-slate-300 transition-colors shadow-md">
              <FaExternalLinkAlt size={14} aria-hidden="true" /> Ver versión publicada
            </a>
          )}
        </div>}
      </div>

      {/* Gradient accent bar at bottom */}
      <div className="h-1 w-full absolute bottom-0" style={{ background: "linear-gradient(90deg, #b604f7 0%, #0ae6fa 100%)" }}></div>
    </Motion.article>
  );
}

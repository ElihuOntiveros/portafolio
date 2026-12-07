import { useId, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaImages, FaTimes } from "react-icons/fa";

export default function ProjectGallery({ title, screenshots, cover = screenshots[0].src, label = "capturas" }) {
  const dialogRef = useRef(null);
  const headingId = useId();
  const [index, setIndex] = useState(0);
  const current = screenshots[index];

  function move(direction) {
    setIndex((previous) => (previous + direction + screenshots.length) % screenshots.length);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Ver ${label} de ${title}`}
        onClick={() => {
          setIndex(0);
          dialogRef.current.showModal();
        }}
        className="relative block h-full w-full bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-purple-700"
      >
        <img src={cover} alt="" loading="lazy" decoding="async" className="h-full w-full object-contain" />
        <span className="absolute bottom-2 right-2 inline-flex items-center gap-2 rounded-full bg-slate-900 px-3 py-1 text-sm font-semibold text-white">
          <FaImages aria-hidden="true" /> {screenshots.length} {label}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        onKeyDown={handleKeyDown}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current.close();
        }}
        className="m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-4xl rounded-2xl bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/75"
      >
        <div className="p-3 sm:p-5">
          <header className="mb-3 flex items-center justify-between gap-3">
            <h3 id={headingId} className="text-lg font-bold sm:text-xl">{title}</h3>
            <button
              type="button"
              aria-label="Cerrar galería"
              onClick={() => dialogRef.current.close()}
              className="rounded-full bg-slate-100 p-3 hover:bg-slate-200"
            >
              <FaTimes aria-hidden="true" />
            </button>
          </header>

          <figure>
            <img
              src={current.src}
              alt={current.caption}
              className="h-[44dvh] w-full rounded-xl bg-slate-950 object-contain sm:h-[52dvh]"
            />
            <figcaption className="my-2 text-center text-sm" aria-live="polite">
              {index + 1} de {screenshots.length} · {current.caption}
            </figcaption>
          </figure>

          <div className="flex items-center justify-between gap-2">
            <button type="button" aria-label="Captura anterior" onClick={() => move(-1)} className="shrink-0 rounded-full bg-slate-100 p-3 hover:bg-slate-200">
              <FaChevronLeft aria-hidden="true" />
            </button>
            <div className="flex flex-wrap justify-center gap-1.5">
              {screenshots.map(({ src, caption }, position) => (
                <button
                  key={src}
                  type="button"
                  aria-label={caption}
                  aria-current={position === index ? "true" : undefined}
                  onClick={() => setIndex(position)}
                  className="overflow-hidden rounded-md border-2 border-transparent p-0.5 hover:border-purple-400 aria-[current=true]:border-purple-700"
                >
                  <img src={src} alt="" loading="lazy" className="h-8 w-10 rounded bg-slate-100 object-contain sm:h-10 sm:w-16" />
                </button>
              ))}
            </div>
            <button type="button" aria-label="Captura siguiente" onClick={() => move(1)} className="shrink-0 rounded-full bg-slate-100 p-3 hover:bg-slate-200">
              <FaChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

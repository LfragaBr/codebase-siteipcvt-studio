import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { ProvisionalBadge } from "./ProvisionalBadge";
import { useHorizontalScroll } from "@/site/hooks/useHorizontalScroll";

const PAGE_SIZE = 15;

// Galeria com prévia horizontal e modal completo preparado para listas extensas de fotos.
export const Gallery = ({ fotos = [], strip = false, comBadge = false, completa = false }) => {
  const [ativa, setAtiva] = useState(null);
  const [galeriaAberta, setGaleriaAberta] = useState(false);
  const [visiveis, setVisiveis] = useState(PAGE_SIZE);
  const [fotoAmpliada, setFotoAmpliada] = useState(null);
  const { ref } = useHorizontalScroll(strip);

  useEffect(() => {
    if (ativa === null) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setAtiva(null);
      if (e.key === "ArrowRight") setAtiva((i) => (i + 1) % fotos.length);
      if (e.key === "ArrowLeft") setAtiva((i) => (i - 1 + fotos.length) % fotos.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [ativa, fotos.length]);

  useEffect(() => {
    if (!galeriaAberta) return undefined;
    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") {
        if (fotoAmpliada !== null) setFotoAmpliada(null);
        else setGaleriaAberta(false);
      }
      if (fotoAmpliada !== null && e.key === "ArrowRight") {
        setFotoAmpliada((i) => (i + 1) % fotos.length);
      }
      if (fotoAmpliada !== null && e.key === "ArrowLeft") {
        setFotoAmpliada((i) => (i - 1 + fotos.length) % fotos.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflowAnterior;
    };
  }, [galeriaAberta, fotoAmpliada, fotos.length]);

  const abrirGaleria = () => {
    setVisiveis(PAGE_SIZE);
    setFotoAmpliada(null);
    setGaleriaAberta(true);
  };

  const abrir = (i) => setAtiva(i);
  const visiveisFotos = fotos.slice(0, visiveis);

  return (
    <>
      {comBadge && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <ProvisionalBadge>fotos temporárias de referência</ProvisionalBadge>
          {completa && (
            <button
              type="button"
              data-testid="gallery-open-full"
              onClick={abrirGaleria}
              className="inline-flex items-center gap-2 border border-gold/40 bg-noite/70 px-4 py-2 font-mono text-xs uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-noite"
            >
              Acessar galeria <Expand size={13} aria-hidden="true" />
            </button>
          )}
        </div>
      )}
      <div
        ref={ref}
        role={strip ? "region" : undefined}
        aria-label={strip ? "Fotos da nossa comunidade" : undefined}
        className={
          strip
            ? "scrollbar-hide flex w-full snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:snap-none max-md:gap-2"
            : "columns-2 gap-4 md:columns-3"
        }
        data-testid={strip ? "gallery-strip" : "gallery-grid"}
      >
        {fotos.map((f, i) => (
          <button
            key={f.id || f.url || i}
            type="button"
            data-testid={`gallery-item-${i}`}
            onClick={() => abrir(i)}
            aria-label={`Ampliar foto: ${f.alt}`}
            className={`group relative overflow-hidden border border-line bg-surface ${
              strip ? "h-64 w-72 shrink-0 snap-center sm:h-72 sm:w-96 max-md:h-44 max-md:w-[68vw]" : "mb-4 block w-full"
            }`}
          >
            <img
              src={f.url}
              alt={f.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <span className="pointer-events-none absolute inset-0 flex items-end justify-end p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true">
              <span className="flex h-8 w-8 items-center justify-center bg-gold text-noite">
                <Expand size={14} />
              </span>
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {ativa !== null && (
          <motion.div
            data-testid="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-noite/95 p-4 sm:p-10 max-md:p-2"
            onClick={() => setAtiva(null)}
          >
            <motion.figure
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-full max-w-5xl"
            >
              <img src={fotos[ativa].url} alt={fotos[ativa].alt} className="max-h-[78vh] w-full border border-clara/20 object-contain" />
              <figcaption className="mt-3 flex items-center justify-between gap-4 font-sans text-xs text-clara/70">
                <span className="italic">{fotos[ativa].alt}</span>
                <span className="font-mono">{ativa + 1} / {fotos.length}</span>
              </figcaption>
            </motion.figure>
            <button type="button" data-testid="lightbox-close" aria-label="Fechar visualização" onClick={() => setAtiva(null)} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-clara/30 text-clara transition-colors hover:border-gold hover:text-gold">
              <X size={18} />
            </button>
            <button type="button" data-testid="lightbox-prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); setAtiva((i) => (i - 1 + fotos.length) % fotos.length); }} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-clara/30 text-clara transition-colors hover:border-gold hover:text-gold sm:left-6">
              <ChevronLeft size={18} />
            </button>
            <button type="button" data-testid="lightbox-next" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); setAtiva((i) => (i + 1) % fotos.length); }} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-clara/30 text-clara transition-colors hover:border-gold hover:text-gold sm:right-6">
              <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {galeriaAberta && (
          <motion.div
            data-testid="community-gallery-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-noite/90 p-3 backdrop-blur-sm sm:p-6"
            onClick={() => setGaleriaAberta(false)}
          >
            <motion.section
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.22 }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="community-gallery-title"
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-6xl flex-col border border-line bg-elevated p-4 shadow-2xl sm:p-7"
            >
              <header className="mb-5 flex shrink-0 items-start justify-between gap-4 border-b border-line pb-4 sm:mb-6 sm:pb-5">
                <div>
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-gold">Nossa comunidade</p>
                  <h2 id="community-gallery-title" className="font-display text-2xl font-semibold text-ink sm:text-3xl">Galeria de Fotos</h2>
                  <p className="mt-1 font-sans text-xs text-inkmid sm:text-sm">{fotos.length} {fotos.length === 1 ? "foto disponível" : "fotos disponíveis"}</p>
                </div>
                <button type="button" data-testid="community-gallery-close" aria-label="Fechar galeria" onClick={() => setGaleriaAberta(false)} className="flex h-10 w-10 shrink-0 items-center justify-center border border-line text-inkmid transition-colors hover:border-gold hover:text-gold">
                  <X size={19} />
                </button>
              </header>

              <div className="min-h-0 max-h-[82vh] overflow-y-auto overscroll-contain pr-1">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
                  {visiveisFotos.map((foto, i) => (
                    <button
                      key={foto.id || foto.url || i}
                      type="button"
                      data-testid={`community-gallery-photo-${i}`}
                      onClick={() => setFotoAmpliada(i)}
                      aria-label={`Ampliar foto: ${foto.alt}`}
                      className="group relative aspect-square overflow-hidden rounded-lg border border-line bg-surface"
                    >
                      <img src={foto.url} alt={foto.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <span className="absolute inset-0 flex items-end justify-end p-2 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true">
                        <span className="flex h-8 w-8 items-center justify-center bg-gold text-noite"><Expand size={14} /></span>
                      </span>
                    </button>
                  ))}
                </div>

                {visiveis < fotos.length && (
                  <div className="flex justify-center py-7">
                    <button
                      type="button"
                      data-testid="community-gallery-load-more"
                      onClick={() => setVisiveis((prev) => prev + PAGE_SIZE)}
                      className="inline-flex items-center gap-2 border border-gold/40 bg-noite/70 px-5 py-3 font-mono text-xs uppercase tracking-wider text-gold transition-colors hover:bg-gold hover:text-noite"
                    >
                      Ver mais (+{Math.min(PAGE_SIZE, fotos.length - visiveis)} fotos)
                    </button>
                  </div>
                )}
                {fotos.length === 0 && <p className="py-12 text-center text-sm text-inkmid">Nenhuma foto disponível no momento.</p>}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {galeriaAberta && fotoAmpliada !== null && (
          <motion.div
            data-testid="community-gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-noite/95 p-4 sm:p-10"
            onClick={() => setFotoAmpliada(null)}
          >
            <figure className="max-h-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img src={fotos[fotoAmpliada].url} alt={fotos[fotoAmpliada].alt} className="max-h-[78vh] w-full object-contain" />
              <figcaption className="mt-3 flex items-center justify-between gap-4 text-xs text-clara/70">
                <span>{fotos[fotoAmpliada].alt}</span>
                <span className="shrink-0 font-mono">{fotoAmpliada + 1} / {fotos.length}</span>
              </figcaption>
            </figure>
            <button type="button" aria-label="Voltar para a grade" onClick={() => setFotoAmpliada(null)} className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center border border-clara/30 text-clara hover:border-gold hover:text-gold">
              <X size={18} />
            </button>
            <button type="button" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); setFotoAmpliada((i) => (i - 1 + fotos.length) % fotos.length); }} className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-clara/30 text-clara hover:border-gold hover:text-gold sm:left-6">
              <ChevronLeft size={18} />
            </button>
            <button type="button" aria-label="Próxima foto" onClick={(e) => { e.stopPropagation(); setFotoAmpliada((i) => (i + 1) % fotos.length); }} className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-clara/30 text-clara hover:border-gold hover:text-gold sm:right-6">
              <ChevronRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

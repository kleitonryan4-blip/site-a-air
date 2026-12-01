"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageOff, Maximize2, X } from "lucide-react";
import { galeria } from "@/config/catalog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ProductImage } from "@/components/ui/ProductImage";

export function Galeria() {
  const [aberta, setAberta] = useState<number | null>(null);
  const reduzir = useReducedMotion();

  const fechar = useCallback(() => setAberta(null), []);
  const proxima = useCallback(
    () => setAberta((i) => (i === null ? null : (i + 1) % galeria.length)),
    [],
  );
  const anterior = useCallback(
    () => setAberta((i) => (i === null ? null : (i - 1 + galeria.length) % galeria.length)),
    [],
  );

  useEffect(() => {
    if (aberta === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") proxima();
      if (e.key === "ArrowLeft") anterior();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [aberta, fechar, proxima, anterior]);

  const item = aberta !== null ? galeria[aberta] : null;

  return (
    <section id="galeria" className="relative overflow-hidden bg-roxo-suave py-16 sm:py-20 lg:py-24">
      <div className="textura-pontos-claro absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          olho="Galeria"
          titulo="DA GENTE PRA VOCÊ"
          descricao="Uma amostra do que você pode montar. Clique em qualquer imagem para ver em tamanho maior."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {galeria.map((g, i) => (
            <Reveal
              key={g.id}
              delay={(i % 4) * 0.07}
              className={i === 0 || i === 5 ? "col-span-2 row-span-1" : ""}
            >
              <button
                type="button"
                onClick={() => setAberta(i)}
                aria-label={`${g.titulo} — ${g.legenda}. Ampliar imagem`}
                className="group relative block w-full overflow-hidden rounded-3xl shadow-card transition-shadow duration-300 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amarelo"
              >
                <div className={i === 0 || i === 5 ? "aspect-[16/9] sm:aspect-[21/9]" : "aspect-square"}>
                  <ProductImage
                    src={g.imagem}
                    alt={`${g.titulo} — ${g.legenda}`}
                    variant={g.ilustracao}
                    className="h-full w-full zoom-suave"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>

                <span className="absolute inset-0 bg-gradient-to-t from-roxo-escuro/85 via-roxo-escuro/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 text-left opacity-0 transition-all duration-300 group-hover:opacity-100">
                  <span className="min-w-0">
                    <span className="block truncate font-display text-base font-extrabold text-white">
                      {g.titulo}
                    </span>
                    <span className="block truncate text-xs text-white/75">{g.legenda}</span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amarelo text-roxo-escuro">
                    <Maximize2 className="h-4 w-4" aria-hidden />
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {/* ------------------------- Lightbox ------------------------- */}
      <AnimatePresence>
        {item && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-roxo-escuro/95 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={item.titulo}
            onClick={fechar}
          >
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar visualização"
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-amarelo hover:text-roxo-escuro"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                anterior();
              }}
              aria-label="Imagem anterior"
              className="absolute left-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-amarelo hover:text-roxo-escuro sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                proxima();
              }}
              aria-label="Próxima imagem"
              className="absolute right-3 z-10 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition hover:bg-amarelo hover:text-roxo-escuro sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.figure
              initial={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduzir ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.2, 0.8, 0.3, 1] }}
              className="w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
                <div className="aspect-[4/3] sm:aspect-[16/10]">
                  <ProductImage
                    src={item.imagem}
                    alt={`${item.titulo} — ${item.legenda}`}
                    variant={item.ilustracao}
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 90vw, 896px"
                  />
                </div>
              </div>

              <figcaption className="mt-4 text-center">
                <p className="font-display text-xl font-extrabold text-white">{item.titulo}</p>
                <p className="mt-1 text-sm text-white/70">{item.legenda}</p>
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                  <ImageOff className="h-3.5 w-3.5" aria-hidden />
                  Imagem ilustrativa — fotos oficiais em breve
                </p>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

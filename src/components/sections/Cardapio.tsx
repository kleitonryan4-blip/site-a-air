"use client";

import { useState } from "react";
import { MessageCircle, SlidersHorizontal } from "lucide-react";
import { categorias, produtos, type CategoriaId } from "@/config/catalog";
import { ProductImage } from "@/components/ui/ProductImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AvisoProvisorio } from "@/components/ui/AvisoProvisorio";
import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/cn";
import { linkWhatsApp, montarMensagemProduto } from "@/lib/whatsapp";

type Filtro = CategoriaId | "todos";

export function Cardapio() {
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const visiveis = produtos.filter((p) => p.disponivel && (filtro === "todos" || p.categoria === filtro));

  return (
    <section id="cardapio" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-roxo-suave to-white" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          olho="Cardápio digital"
          titulo={
            <>
              ESCOLHA O SEU <span className="texto-magenta">FAVORITO</span>
            </>
          }
          descricao="Filtre por categoria e peça direto pelo WhatsApp. Se preferir montar do zero, use o montador acima."
        />

        {/* Filtros */}
        <Reveal className="mt-10">
          <div
            role="group"
            aria-label="Filtrar cardápio por categoria"
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          >
            <span className="mr-1 hidden items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-roxo/55 sm:inline-flex">
              <SlidersHorizontal className="h-4 w-4" aria-hidden />
              Filtros
            </span>

            <FiltroBotao ativo={filtro === "todos"} onClick={() => setFiltro("todos")}>
              Tudo
            </FiltroBotao>

            {categorias.map((c) => (
              <FiltroBotao key={c.id} ativo={filtro === c.id} onClick={() => setFiltro(c.id)}>
                {c.nome}
              </FiltroBotao>
            ))}
          </div>
        </Reveal>

        {/* Descrição da categoria */}
        {filtro !== "todos" && (
          <p className="mx-auto mt-5 max-w-2xl text-center text-sm text-roxo-escuro/65">
            {categorias.find((c) => c.id === filtro)?.descricao}
          </p>
        )}

        {/* Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {visiveis.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.08}>
              <article className="card group flex h-full flex-col overflow-hidden">
                <div className="relative">
                  <div className="aspect-[16/11]">
                    <ProductImage
                      src={p.imagem}
                      alt={`${p.nome} — ${p.descricao}`}
                      variant={p.ilustracao}
                      className="h-full w-full"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  {p.selo && (
                    <span className="selo-badge absolute left-4 top-4 rounded-full bg-magenta px-3 py-1 text-xs font-bold uppercase text-white shadow-lg">
                      {p.selo}
                    </span>
                  )}

                  <span className="absolute right-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-roxo shadow backdrop-blur">
                    {categorias.find((c) => c.id === p.categoria)?.nome}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-lg font-extrabold text-roxo-escuro">{p.nome}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-roxo-escuro/70">
                    {p.descricao}
                  </p>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                      {p.precoApartir && (
                        <span className="block text-[11px] font-semibold uppercase tracking-wide text-roxo-escuro/55">
                          A partir de
                        </span>
                      )}
                      <span className="font-display text-3xl font-black leading-none text-roxo">
                        {p.preco > 0 ? formatPrice(p.preco) : "Grátis"}
                      </span>
                      {p.preco > 0 && (
                        <span className="block text-[11px] text-roxo-escuro/50">
                          valor provisório
                        </span>
                      )}
                    </div>

                    <a
                      href={linkWhatsApp(montarMensagemProduto(p.nome, p.preco, p.descricao))}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Pedir ${p.nome} pelo WhatsApp`}
                      className="btn-amarelo grid h-12 w-12 shrink-0 place-items-center rounded-full"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {visiveis.length === 0 && (
          <p className="mt-12 rounded-3xl bg-roxo-suave p-10 text-center text-roxo-escuro/70">
            Nenhum produto nesta categoria por enquanto.
          </p>
        )}

        <AvisoProvisorio className="mt-10" />
      </div>
    </section>
  );
}

function FiltroBotao({
  ativo,
  onClick,
  children,
}: {
  ativo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={cn(
        "rounded-full border-2 px-5 py-2.5 text-sm font-bold transition duration-300",
        ativo
          ? "border-roxo bg-roxo text-white shadow-[0_12px_26px_-12px_rgba(121,0,68,.8)]"
          : "border-roxo/15 bg-white text-roxo/75 hover:-translate-y-0.5 hover:border-roxo/40 hover:text-roxo",
      )}
    >
      {children}
    </button>
  );
}

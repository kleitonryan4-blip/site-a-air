import { Check, MessageCircle } from "lucide-react";
import { combos } from "@/config/catalog";
import { ProductImage } from "@/components/ui/ProductImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AvisoProvisorio } from "@/components/ui/AvisoProvisorio";
import { formatPrice } from "@/lib/format";
import { linkWhatsApp, montarMensagemProduto } from "@/lib/whatsapp";

export function Combos() {
  const disponiveis = combos.filter((c) => c.disponivel);

  return (
    <section id="combos" className="relative overflow-hidden bg-roxo-suave py-16 sm:py-20 lg:py-24">
      <div className="textura-pontos-claro absolute inset-0" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          olho="Combinações prontas"
          titulo="NOSSOS COMBOS"
          descricao="Quer simplificar? Escolha um combo pronto — cada um com acompanhamentos definidos e valor já fechado."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {disponiveis.map((combo, i) => (
            <Reveal key={combo.id} delay={i * 0.08}>
              <article className="card group flex h-full flex-col overflow-hidden">
                <div className="relative">
                  <div className="aspect-[4/3]">
                    <ProductImage
                      src={combo.imagem}
                      alt={`${combo.nome} — ${combo.descricao}`}
                      variant={combo.ilustracao}
                      className="h-full w-full"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>

                  {combo.selo && (
                    <span className="selo-badge absolute left-4 top-4 rounded-full bg-amarelo px-3 py-1 text-xs font-bold uppercase text-roxo-escuro shadow-lg">
                      {combo.selo}
                    </span>
                  )}

                  <span className="absolute right-4 top-4 rounded-full bg-roxo-escuro/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
                    {combo.porcao}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-extrabold text-roxo-escuro">{combo.nome}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-roxo-escuro/70">
                    {combo.descricao}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-roxo/10 pt-4 text-sm text-roxo-escuro/80">
                    {combo.composicao.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-verde" aria-hidden />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wide text-roxo-escuro/55">
                        Valor
                      </span>
                      <span className="font-display text-3xl font-black text-roxo">
                        {formatPrice(combo.preco)}
                      </span>
                    </div>
                  </div>

                  <a
                    href={linkWhatsApp(
                      montarMensagemProduto(combo.nome, combo.preco, combo.composicao.join(" · ")),
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-amarelo mt-5 flex w-full items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-extrabold uppercase tracking-wide"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden />
                    Pedir pelo WhatsApp
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <AvisoProvisorio className="mt-10" />
      </div>
    </section>
  );
}

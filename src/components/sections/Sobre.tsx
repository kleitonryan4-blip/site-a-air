import { Heart, RefreshCw, Sparkles, ShieldCheck, Leaf } from "lucide-react";
import { empresa, valoresDaMarca, sobreNos } from "@/config/site";
import { Logo } from "@/components/brand/Logo";
import { ProductImage } from "@/components/ui/ProductImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const ICONES = {
  sabor: Sparkles,
  personalizado: RefreshCw,
  frescor: Leaf,
  confianca: ShieldCheck,
} as const;

export function Sobre() {
  return (
    <section id="sobre" className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-magenta/8 blur-3xl" aria-hidden />
      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-amarelo/12 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading olho="Sobre nós" titulo={sobreNos.titulo} descricao={sobreNos.texto} />

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          {/* Ilustração + logo */}
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-[2.5rem] shadow-card">
                <div className="aspect-[4/3]">
                  <ProductImage
                    src="/produtos/sobre-acai.jpg"
                    alt="Açaí fresco em grãos, ingrediente principal dos nossos copos"
                    variant="sobre"
                    className="h-full w-full"
                    sizes="(max-width: 1024px) 90vw, 44vw"
                  />
                </div>
              </div>

              <div className="absolute -bottom-7 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-3xl border border-roxo/10 bg-white px-6 py-4 shadow-card-hover">
                <Logo variante="escuro" largura={168} />
              </div>

              <div className="absolute -right-3 top-6 grid h-16 w-16 place-items-center rounded-2xl bg-amarelo text-roxo-escuro shadow-[0_16px_34px_-14px_rgba(245,229,0,.9)] sm:-right-6">
                <Heart className="h-7 w-7 fill-roxo-escuro" aria-hidden />
              </div>
            </div>
          </Reveal>

          {/* Texto + valores */}
          <Reveal delay={0.12}>
            <p className="text-base leading-relaxed text-roxo-escuro/80 sm:text-lg">
              {sobreNos.segundoParagrafo}
            </p>

            <div className="mt-6 rounded-3xl border-l-4 border-amarelo bg-roxo-suave p-5">
              <p className="font-display text-lg font-extrabold text-roxo">{empresa.slogan}</p>
              <p className="mt-1 text-sm text-roxo-escuro/70">
                Um pedido feito na hora, do jeito que você gosta.
              </p>
            </div>

            <h3 className="mt-9 text-xl font-extrabold text-roxo-escuro">
              O que nos move
            </h3>

            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {valoresDaMarca.map((v) => {
                const Icone = ICONES[v.icon];
                return (
                  <li
                    key={v.titulo}
                    className="card flex items-start gap-3 border border-roxo/8 p-4"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-roxo/8 text-roxo">
                      <Icone className="h-5 w-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block font-display text-sm font-extrabold text-roxo-escuro">
                        {v.titulo}
                      </span>
                      <span className="mt-1 block text-xs leading-relaxed text-roxo-escuro/70">
                        {v.descricao}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

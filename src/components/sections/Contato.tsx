import { Clock, MapPin, MessageCircle, Navigation, Store } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { atendimento, empresa } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { DadoPendente } from "@/components/ui/DadoPendente";
import { linkWhatsAppDireto } from "@/lib/whatsapp";

/** URL do Google Maps — só existe quando a empresa confirmar o endereço. */
function linkMaps(endereco: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;
}

export function Contato() {
  const temEndereco = Boolean(empresa.endereco);

  return (
    <section
      id="contato"
      className="relative isolate overflow-hidden bg-roxo-escuro py-16 sm:py-20 lg:py-24"
    >
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(75% 60% at 85% 15%, #A0005B 0%, transparent 55%), linear-gradient(160deg, #350020 0%, #790044 100%)",
        }}
      />
      <div className="textura-pontos absolute inset-0 -z-10 opacity-60" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          olho="Localização e contato"
          titulo="FALE COM A GENTE"
          descricao="Tire dúvidas, confirme o endereço e faça seu pedido direto pelo WhatsApp."
          tom="claro"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* WhatsApp */}
          <Reveal>
            <a
              href={linkWhatsAppDireto()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-[2rem] border border-white/15 bg-white/8 p-7 backdrop-blur transition duration-300 hover:-translate-y-2 hover:border-[#25D366]/60 hover:bg-white/12"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#25D366] text-white shadow-[0_14px_30px_-12px_rgba(37,211,102,.9)]">
                <MessageCircle className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-white">WhatsApp</h3>
              <p className="mt-2 text-sm text-white/70">
                O canal principal para pedidos e dúvidas.
              </p>
              <p className="mt-4 font-display text-lg font-extrabold text-amarelo">
                {empresa.whatsappExibicao}
              </p>
              <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-white/85 transition group-hover:text-amarelo">
                Falar agora
                <span aria-hidden>→</span>
              </span>
            </a>
          </Reveal>

          {/* Endereço */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col rounded-[2rem] border border-white/15 bg-white/8 p-7 backdrop-blur">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-amarelo text-roxo-escuro">
                <MapPin className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-white">Endereço</h3>

              {temEndereco ? (
                <>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {empresa.endereco}
                  </p>
                  <a
                    href={linkMaps(empresa.endereco as string)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-amarelo mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold uppercase tracking-wide"
                  >
                    <Navigation className="h-4 w-4" aria-hidden />
                    Como chegar
                  </a>
                </>
              ) : (
                <>
                  <p className="mt-2 text-sm text-white/70">
                    O endereço comercial será publicado assim que for confirmado pela empresa.
                  </p>
                  <div className="mt-5">
                    <DadoPendente rotulo="Endereço comercial" />
                  </div>
                  <p className="mt-4 text-xs text-white/50">
                    Consulte pelo WhatsApp — informamos o local de retirada na confirmação.
                  </p>
                </>
              )}
            </div>
          </Reveal>

          {/* Horários + Instagram */}
          <Reveal delay={0.2}>
            <div className="flex h-full flex-col rounded-[2rem] border border-white/15 bg-white/8 p-7 backdrop-blur">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-magenta text-white">
                <Clock className="h-7 w-7" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-extrabold text-white">Horários</h3>

              {empresa.horario ? (
                <p className="mt-2 text-sm font-semibold text-white/85">{empresa.horario}</p>
              ) : (
                <div className="mt-2">
                  <DadoPendente rotulo="Horário de funcionamento" />
                </div>
              )}

              {empresa.horarios && (
                <dl className="mt-4 space-y-2 text-sm">
                  {empresa.horarios.map((h) => (
                    <div key={h.dia} className="flex justify-between gap-3 text-white/80">
                      <dt>{h.dia}</dt>
                      <dd className="font-semibold text-amarelo">{h.hora}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-auto border-t border-white/15 pt-5">
                <p className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
                  <Store className="h-4 w-4 text-amarelo" aria-hidden />
                  Atendimento
                </p>
                <ul className="space-y-2 text-sm text-white/75">
                  <li className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${atendimento.entrega ? "bg-verde" : "bg-white/30"}`}
                      aria-hidden
                    />
                    Entrega {atendimento.entrega ? "disponível" : "indisponível"}
                  </li>
                  <li className="flex items-center gap-2">
                    <span
                      className={`h-2 w-2 rounded-full ${atendimento.retirada ? "bg-verde" : "bg-white/30"}`}
                      aria-hidden
                    />
                    Retirada {atendimento.retirada ? "disponível" : "indisponível"}
                  </li>
                </ul>

                <div className="mt-4">
                  {empresa.instagram ? (
                    <a
                      href={empresa.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-amarelo hover:text-amarelo"
                    >
                      <InstagramIcon className="h-4 w-4" />
                      Instagram
                    </a>
                  ) : (
                    <DadoPendente rotulo="Instagram" />
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Mapa — só quando o endereço for confirmado */}
        {temEndereco && (
          <Reveal className="mt-8">
            <div className="overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl">
              <iframe
                title={`Mapa — ${empresa.nome}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  empresa.endereco as string,
                )}&output=embed`}
                className="h-[340px] w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </Reveal>
        )}

        {/* CTA final */}
        <Reveal className="mt-12 text-center">
          <div className="inline-flex flex-col items-center gap-4 rounded-[2rem] border border-amarelo/40 bg-white/8 px-8 py-8 backdrop-blur sm:px-14">
            <p className="font-display text-2xl font-black text-white sm:text-3xl">
              Bora montar o seu açaí?
            </p>
            <p className="max-w-xl text-sm text-white/70">
              Escolha os acompanhamentos, envie pelo WhatsApp e aguarde a confirmação da nossa
              equipe.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="#monte-seu-acai"
                className="btn-amarelo rounded-full px-7 py-3.5 text-sm font-extrabold uppercase tracking-wide"
              >
                Montar meu açaí
              </a>
              <a
                href={linkWhatsAppDireto()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold uppercase tracking-wide"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

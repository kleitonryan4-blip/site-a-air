import { MapPin, Clock, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { Logo } from "@/components/brand/Logo";
import { empresa, atendimento, navegacao } from "@/config/site";
import { linkWhatsAppDireto } from "@/lib/whatsapp";
import { DadoPendente } from "@/components/ui/DadoPendente";

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-roxo-escuro text-white">
      <div className="linha-dourada h-1 w-full" />
      <div className="textura-pontos absolute inset-0 opacity-40" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Marca */}
          <div className="lg:col-span-1">
            <Logo variante="claro" largura={190} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              {empresa.descricao}
            </p>
            <p className="selo-badge mt-4 inline-block rounded-full bg-amarelo px-4 py-1.5 text-sm font-semibold text-roxo-escuro">
              {empresa.slogan}
            </p>
          </div>

          {/* Navegação */}
          <nav aria-label="Navegação do rodapé">
            <h3 className="mb-4 text-lg font-extrabold text-amarelo">Navegação</h3>
            <ul className="space-y-2.5 text-sm">
              {navegacao.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex text-white/75 transition-colors hover:text-amarelo"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/politica-de-privacidade"
                  className="inline-flex text-white/75 transition-colors hover:text-amarelo"
                >
                  Política de privacidade
                </a>
              </li>
            </ul>
          </nav>

          {/* Contato */}
          <div>
            <h3 className="mb-4 text-lg font-extrabold text-amarelo">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={linkWhatsAppDireto()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-white/80 transition-colors hover:text-amarelo"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden />
                  {empresa.whatsappExibicao}
                </a>
              </li>

              <li className="flex items-center gap-2.5 text-white/80">
                <MapPin className="h-4 w-4 text-amarelo" aria-hidden />
                {empresa.endereco ? (
                  <span>{empresa.endereco}</span>
                ) : (
                  <DadoPendente rotulo="Endereço" />
                )}
              </li>

              <li className="flex items-center gap-2.5 text-white/80">
                <Clock className="h-4 w-4 text-amarelo" aria-hidden />
                {empresa.horario ? (
                  <span>{empresa.horario}</span>
                ) : (
                  <DadoPendente rotulo="Horário de funcionamento" />
                )}
              </li>

              <li>
                {empresa.instagram ? (
                  <a
                    href={empresa.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-white/80 transition-colors hover:text-amarelo"
                  >
                    <InstagramIcon className="h-4 w-4 text-magenta" />
                    Instagram
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2.5 text-white/80">
                    <InstagramIcon className="h-4 w-4 text-magenta" />
                    <DadoPendente rotulo="Instagram" />
                  </span>
                )}
              </li>
            </ul>
          </div>

          {/* Atendimento */}
          <div>
            <h3 className="mb-4 text-lg font-extrabold text-amarelo">Atendimento</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${atendimento.entrega ? "bg-verde" : "bg-white/30"}`}
                  aria-hidden
                />
                {atendimento.entrega ? "Entrega disponível" : "Entrega indisponível"}
              </li>
              <li className="flex items-center gap-2.5">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${atendimento.retirada ? "bg-verde" : "bg-white/30"}`}
                  aria-hidden
                />
                {atendimento.retirada ? "Retirada no local" : "Retirada indisponível"}
              </li>
              <li className="pt-1">
                {atendimento.enderecoRetirada ? (
                  <span className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amarelo" aria-hidden />
                    Retirada em: {atendimento.enderecoRetirada}
                  </span>
                ) : (
                  <DadoPendente rotulo="Endereço de retirada" />
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/12 pt-6 text-xs text-white/55 sm:flex-row">
          <p>
            © {ano} {empresa.nome}. Todos os direitos reservados.
          </p>
          <p>
            Valores e informações sujeitos a confirmação · Pedidos direto pelo site e WhatsApp
          </p>
        </div>
      </div>
    </footer>
  );
}

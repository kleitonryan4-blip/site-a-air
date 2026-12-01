import type { Metadata } from "next";
import Link from "next/link";
import { empresa, atendimento } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: `Como a ${empresa.nome} trata os dados enviados pelos visitantes do site, em conformidade com a LGPD.`,
  alternates: { canonical: "/politica-de-privacidade" },
  robots: { index: true, follow: true },
};

export default function PoliticaDePrivacidade() {
  return (
    <div className="bg-white pb-20 pt-32">
      <article className="mx-auto max-w-3xl px-4 sm:px-6">
        <p className="selo-badge mb-3 inline-block rounded-full bg-roxo/8 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-roxo">
          LGPD — Lei 13.709/2018
        </p>

        <h1 className="text-3xl font-black text-roxo-escuro sm:text-4xl">
          Política de Privacidade
        </h1>
        <p className="mt-3 text-sm text-roxo-escuro/60">
          Última atualização: {new Date().toLocaleDateString("pt-BR")}
        </p>

        <div className="mt-8 space-y-7 text-[15px] leading-relaxed text-roxo-escuro/80">
          <section>
            <h2 className="text-xl font-extrabold text-roxo">1. Sobre este site</h2>
            <p className="mt-2">
              Este site é o canal digital da <strong>{empresa.nome}</strong> e tem como finalidade
              apresentar a marca, o cardápio e o montador de açaí, além de facilitar o contato pelo
              WhatsApp. A versão atual não realiza vendas, cobranças nem cadastros permanentes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-roxo">2. Dados que você informa</h2>
            <p className="mt-2">Ao usar o montador, você pode informar:</p>
            <ul className="mt-2 list-disc space-y-1.5 pl-6">
              <li>Nome</li>
              <li>Telefone / WhatsApp</li>
              <li>Endereço, bairro e ponto de referência (apenas na modalidade Entrega)</li>
              <li>Observações sobre o pedido</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-roxo">3. Como esses dados são usados</h2>
            <p className="mt-2">
              Essas informações são usadas <strong>apenas</strong> para montar a mensagem do seu
              pedido e abri-la no WhatsApp. Elas são processadas no seu próprio navegador e{" "}
              <strong>não são armazenadas em servidores</strong> por este site, nem compartilhadas
              com terceiros para fins de marketing.
            </p>
            <p className="mt-2">
              Ao enviar o pedido, a mensagem passa a ser tratada também pelos termos da aplicação de
              mensageria utilizada (WhatsApp) e da {empresa.nome}.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-roxo">4. Cookies e ferramentas de medição</h2>
            <p className="mt-2">
              Este site não usa cookies de publicidade, perfisagem ou rastreamento entre sites.
              Eventuais ferramentas de estatística de acesso serão informadas nesta política quando
              forem implementadas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-roxo">5. Seus direitos</h2>
            <p className="mt-2">
              Nos termos da LGPD, você pode solicitar confirmação da existência de tratamento,
              acesso, correção ou exclusão de dados, revogação do consentimento e informações sobre
              compartilhamento. Basta entrar em contato pelo WhatsApp:{" "}
              <strong>{empresa.whatsappExibicao}</strong>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-roxo">6. Segurança</h2>
            <p className="mt-2">
              O site adota boas práticas de desenvolvimento: conexão segura em produção (HTTPS),
              saída de texto validada e sanitizada, cabeçalhos de segurança HTTP, ausência de
              armazenamento de credenciais e links externos abertos com proteção contra abuso de
              aba (<code className="rounded bg-roxo/8 px-1.5 py-0.5 text-sm">noopener</code>).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-roxo">7. Pedidos e confirmação</h2>
            <p className="mt-2">
              Nenhum pedido é confirmado automaticamente por este site. O envio pelo WhatsApp
              apenas abre a conversa; a confirmação, o valor final e a disponibilidade são
              acertados diretamente com a equipe da {empresa.nome}.
              {atendimento.entrega || atendimento.retirada ? "" : ""}
            </p>
          </section>

          <section>
            <h2 className="text-xl font-extrabold text-roxo">8. Contato</h2>
            <p className="mt-2">
              Dúvidas sobre esta política ou sobre seus dados: fale conosco pelo WhatsApp{" "}
              <strong>{empresa.whatsappExibicao}</strong>.
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-roxo/10 pt-8">
          <Link
            href="/"
            className="btn-roxo inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-extrabold uppercase tracking-wide"
          >
            Voltar ao site
          </Link>
        </div>
      </article>
    </div>
  );
}

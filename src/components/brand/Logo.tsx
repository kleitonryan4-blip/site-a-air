import { LogoMark } from "./LogoMark";

/**
 * ---------------------------------------------------------------
 *  LOGO LAYS AÇAÍTERIA — versão vetorial (referência: fachada)
 * ---------------------------------------------------------------
 *  Recriação da logo real da loja em vetor: emblema circular +
 *  wordmark "Lay's" na serifa da marca + "— ACAITERIA —".
 *
 *  Sem telefone e sem iFood (regra do site). O WhatsApp aparece
 *  nos botões, não na logo.
 *
 *  PARA TROCAR PELA ARTE OFICIAL:
 *    1) salve em /public/logo-oficial.svg (ou .png)
 *    2) troque o conteúdo abaixo por <Image src="/logo-oficial.svg" ... />
 * ---------------------------------------------------------------
 */

export interface LogoProps {
  /** "escuro" = para fundos claros. "claro" = para fundos roxos. */
  variante?: "escuro" | "claro";
  /** Largura em px. */
  largura?: number;
  className?: string;
}

export function Logo({ variante = "escuro", largura = 180, className = "" }: LogoProps) {
  const claro = variante === "claro";
  const corMarca = claro ? "#F4EEE1" : "#3E1F41";
  const corSub = claro ? "#F4EEE1" : "#790044";

  return (
    <span
      className={`inline-flex select-none items-center gap-2.5 ${className}`}
      style={{ width: largura }}
    >
      <LogoMark size={Math.round(largura * 0.3)} className="shrink-0" />

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className="font-marca tracking-tight"
          style={{
            fontSize: Math.round(largura * 0.27),
            fontWeight: 800,
            color: corMarca,
            lineHeight: 1,
          }}
        >
          Lay’s
        </span>
        <span
          className="font-display"
          style={{
            fontSize: Math.max(7, Math.round(largura * 0.062)),
            color: corSub,
            letterSpacing: "0.2em",
            marginTop: Math.max(3, Math.round(largura * 0.024)),
            fontWeight: 700,
          }}
        >
          — ACAITERIA —
        </span>
      </span>
    </span>
  );
}

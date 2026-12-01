import { Reveal } from "./Reveal";

interface Props {
  /** Sobretítulo pequeno. */
  olho?: string;
  titulo: React.ReactNode;
  descricao?: string;
  /** "claro" = para fundo escuro. "escuro" = para fundo claro. */
  tom?: "claro" | "escuro";
  alinhamento?: "center" | "left";
  className?: string;
}

export function SectionHeading({
  olho,
  titulo,
  descricao,
  tom = "escuro",
  alinhamento = "center",
  className = "",
}: Props) {
  const claro = tom === "claro";

  return (
    <Reveal
      className={`${alinhamento === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      {olho && (
        <p
          className={`selo-badge mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase sm:text-sm ${
            claro
              ? "bg-white/12 text-amarelo ring-1 ring-amarelo/35"
              : "bg-roxo-escuro/8 text-roxo ring-1 ring-roxo/15"
          }`}
        >
          {olho}
        </p>
      )}

      <h2
        className={`text-3xl sm:text-4xl md:text-5xl ${
          claro ? "text-white" : "text-roxo-escuro"
        }`}
      >
        {titulo}
      </h2>

      {descricao && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            claro ? "text-white/80" : "text-roxo-escuro/75"
          }`}
        >
          {descricao}
        </p>
      )}
    </Reveal>
  );
}

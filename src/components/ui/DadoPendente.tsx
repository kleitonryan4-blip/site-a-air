import { CircleHelp } from "lucide-react";

/**
 * Exibição de dado comercial ainda não informado.
 * Mantém o dado como PENDENTE em vez de exibir uma informação inventada.
 */
export function DadoPendente({
  rotulo = "Informação",
  tom = "claro",
}: {
  rotulo?: string;
  tom?: "claro" | "escuro";
}) {
  const claro = tom === "claro";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${
        claro
          ? "border-white/25 bg-white/10 text-white/65"
          : "border-roxo/20 bg-roxo-escuro/5 text-roxo-escuro/65"
      }`}
      title="Informação ainda não fornecida oficialmente pela empresa"
    >
      <CircleHelp className="h-3.5 w-3.5" aria-hidden />
      {rotulo}: pendente
    </span>
  );
}

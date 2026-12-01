import { TriangleAlert } from "lucide-react";
import { VALORES_PROVISORIOS } from "@/config/site";

/**
 * Aviso discreto exibido enquanto os valores não forem
 * confirmados oficialmente pela empresa.
 * Some automaticamente quando `VALORES_PROVISORIOS = false`.
 */
export function AvisoProvisorio({ className = "" }: { className?: string }) {
  if (!VALORES_PROVISORIOS) return null;

  return (
    <p
      className={`flex items-center justify-center gap-2 rounded-full border border-amarelo/50 bg-amarelo/12 px-4 py-2 text-center text-xs font-medium text-roxo-escuro/80 sm:text-sm ${className}`}
    >
      <TriangleAlert className="h-4 w-4 shrink-0 text-magenta" aria-hidden />
      <span>
        Valores provisórios — sujeitos a confirmação pela <strong>Lays Açaíteria</strong>.
      </span>
    </p>
  );
}

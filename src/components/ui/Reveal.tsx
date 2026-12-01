"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

/**
 * `useLayoutEffect` no cliente (oculta antes da próxima pintura, sem "pisca"),
 * `useEffect` no servidor (evita aviso de SSR).
 */
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

interface Props {
  children: ReactNode;
  /** Atraso da animação, em segundos. */
  delay?: number;
  /** Deslocamento vertical inicial, em px. */
  y?: number;
  className?: string;
  /**
   * Mantido por compatibilidade: o conteúdo, uma vez aparecido, permanece
   * visível (nunca some de novo ao rolar).
   */
  once?: boolean;
}

/**
 * Bloco que aparece suavemente ao rolar até ele.
 *
 * À prova de falhas — o conteúdo NUNCA pode ficar escondido:
 *
 *  1. O HTML do servidor sai **visível**: se o JavaScript falhar ou a
 *     hidratação quebrar, o texto aparece mesmo assim.
 *  2. Só depois da hidratação o bloco é ocultado (via `useLayoutEffect`,
 *     antes da pintura — sem conteúdo "pisca" aparecendo e sumindo).
 *  3. Para aparecer, três camadas independentes:
 *       a. `IntersectionObserver` (animação natural ao rolar);
 *       b. verificador de posição a cada 700 ms (se o observer nunca
 *          disparar — p. ex. aba em segundo plano ou navegador com suporte
 *          quebrado — o bloco aparece assim que cruzar a linha da tela);
 *       c. garantia absoluta de 4 s: se ainda estiver visível na tela e
 *          oculto, aparece de qualquer forma.
 *  4. `prefers-reduced-motion` pula a ocultação por completo (e o CSS
 *     força `opacity: 1 !important` como cinturão e suspensório).
 *
 * A animação é feita em CSS (`.reveal-bloco` / `.reveal-visivel` em
 * `globals.css`) — sem depender de biblioteca de animação para conteúdo
 * ficar visível.
 */
export function Reveal({ children, delay = 0, y = 32, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const apareceuRef = useRef(false);
  const [estado, setEstado] = useState<"inicial" | "escondido" | "visivel">(
    "inicial",
  );

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Movimento reduzido → nunca esconde.
    const reduzir =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduzir) {
      apareceuRef.current = true;
      setEstado("visivel");
      return;
    }

    // A partir daqui o bloco fica oculto até uma das camadas abaixo liberar.
    setEstado("escondido");

    let observer: IntersectionObserver | undefined;
    let respaldo = 0;
    let garantia = 0;

    const jaApareceu = () => {
      if (apareceuRef.current) return;
      apareceuRef.current = true;
      observer?.disconnect();
      if (respaldo) window.clearInterval(respaldo);
      if (garantia) window.clearTimeout(garantia);
      setEstado("visivel");
    };

    // Camada 3 (garantia absoluta): visível na tela e ainda oculto após 4 s?
    garantia = window.setTimeout(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) jaApareceu();
    }, 4000);

    if (typeof IntersectionObserver === "function") {
      // Camada 1: observer nativo (a animação natural).
      observer = new IntersectionObserver(
        (entradas) => {
          if (entradas.some((entrada) => entrada.isIntersecting)) jaApareceu();
        },
        { threshold: 0, rootMargin: "0px 0px -80px 0px" },
      );
      observer.observe(el);
    } else {
      // Sem suporte a observer → aparece direto.
      jaApareceu();
      return;
    }

    // Camada 2: respaldo periódico — funciona mesmo se o observer nunca
    // disparar. Revela quando o topo do bloco cruza as 80px da viewport
    // (ou quando já passou por cima, para parar o timer).
    const conferir = () => {
      if (apareceuRef.current) {
        window.clearInterval(respaldo);
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 80) jaApareceu();
    };
    respaldo = window.setInterval(conferir, 700);

    return () => {
      observer?.disconnect();
      if (respaldo) window.clearInterval(respaldo);
      if (garantia) window.clearTimeout(garantia);
    };
  }, []);

  // Estado "inicial" = HTML do servidor, visível por padrão (caso o JS falhe).
  const classes = [className];
  if (estado === "escondido") classes.push("reveal-bloco");
  if (estado === "visivel") classes.push("reveal-bloco", "reveal-visivel");

  const estilo = {
    "--reveal-delay": `${delay}s`,
    "--reveal-y": `${y}px`,
  } as CSSProperties;

  return (
    <div ref={ref} className={classes.join(" ")} style={estilo}>
      {children}
    </div>
  );
}

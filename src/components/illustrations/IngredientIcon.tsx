import type { FormaIngrediente } from "@/config/builder";

/**
 * Ícone vetorial de ingrediente. Cada forma desenha um desenho
 * simples e identificável, usando a cor definida em `src/config/builder.ts`.
 * Totalmente leve: nenhum arquivo de imagem é carregado.
 */
export function IngredientIcon({
  forma,
  cor,
  className = "",
}: {
  forma: FormaIngrediente;
  cor: string;
  className?: string;
}) {
  const common = { fill: cor } as const;

  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      role="presentation"
    >
      <circle cx="32" cy="32" r="31" fill={`${cor}1A`} />
      <circle cx="32" cy="32" r="31" fill="none" stroke={`${cor}55`} strokeWidth="1.5" />

      <g transform="translate(32 32)">
        {forma === "banana" && (
          <>
            <path
              d="M-17 -9 C-12 9 5 17 17 4 C12 15 -8 13 -15 -3 Z"
              {...common}
            />
            <path d="M-14 -6 C-9 7 3 13 13 5" stroke="rgba(255,255,255,.6)" strokeWidth="2" fill="none" />
          </>
        )}

        {forma === "morango" && (
          <>
            <path
              d="M0 17 C-15 9 -17 -5 -10 -12 C-6 -16 0 -14 0 -9 C0 -14 6 -16 10 -12 C17 -5 15 9 0 17 Z"
              {...common}
            />
            <path d="M-11 -13 C-5 -19 5 -19 11 -13 C5 -9 -5 -9 -11 -13 Z" fill="#2FA36B" />
            <circle cx="-5" cy="-1" r="1.7" fill="#FFE1E6" />
            <circle cx="5" cy="4" r="1.7" fill="#FFE1E6" />
            <circle cx="0" cy="10" r="1.7" fill="#FFE1E6" />
          </>
        )}

        {forma === "granola" && (
          <>
            <circle cx="-6" cy="-4" r="9" {...common} />
            <circle cx="7" cy="2" r="8" fill={`${cor}D9`} />
            <circle cx="-2" cy="9" r="7.5" fill={`${cor}BF`} />
            <circle cx="9" cy="-9" r="6" fill={`${cor}FF`} />
          </>
        )}

        {forma === "poeira" && (
          <>
            <circle cx="-5" cy="-3" r="10" {...common} />
            <circle cx="7" cy="4" r="8.5" fill={`${cor}CC`} />
            <circle cx="-1" cy="10" r="7" fill={`${cor}AA`} />
            <circle cx="10" cy="-7" r="5" fill={`${cor}E6`} />
            <circle cx="-12" cy="8" r="4" fill={`${cor}99`} />
          </>
        )}

        {forma === "calda" && (
          <path
            d="M-17 -6 C-11 -18 -5 4 1 -8 C7 -20 13 2 18 -8"
            stroke={cor}
            strokeWidth="7"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {forma === "creme" && (
          <>
            <path
              d="M-16 6 C-19 -5 -9 -13 0 -13 C9 -13 19 -5 16 6 C13 14 -13 14 -16 6 Z"
              {...common}
            />
            <path d="M-10 1 C-5 -6 5 -6 10 1" stroke="rgba(255,255,255,.55)" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M-5 -12 C-2 -18 2 -18 5 -12" stroke="rgba(255,255,255,.4)" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        )}

        {forma === "palha" && (
          <>
            <rect x="-16" y="-5" width="32" height="9" rx="4.5" transform="rotate(-20)" {...common} />
            <rect x="-14" y="-4" width="28" height="8" rx="4" transform="rotate(22)" fill={`${cor}D9`} />
            <rect x="-10" y="-3" width="22" height="7" rx="3.5" transform="rotate(-64)" fill={`${cor}AD`} />
          </>
        )}

        {forma === "esfera" && (
          <>
            <circle cx="-7" cy="-5" r="7" {...common} />
            <circle cx="7" cy="-1" r="6.5" fill={`${cor}D9`} />
            <circle cx="-1" cy="8" r="6" fill={`${cor}AD`} />
            <circle cx="10" cy="9" r="5" fill={`${cor}8F`} />
          </>
        )}

        {forma === "kiwi" && (
          <>
            <circle r="19" fill={cor} />
            <circle r="15" fill="#DFF3C2" />
            <circle r="5.5" fill="#fff" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <ellipse key={a} cx="0" cy="-10" rx="1.7" ry="3.2" fill="#2E4A16" transform={`rotate(${a})`} />
            ))}
          </>
        )}

        {forma === "manga" && (
          <>
            <rect x="-18" y="-12" width="36" height="24" rx="11" {...common} />
            <rect x="-12" y="-6" width="24" height="8" rx="4" fill="rgba(255,255,255,.45)" />
          </>
        )}

        {forma === "banana-lampada" && (
          <>
            <path d="M-16 -8 C-11 8 4 16 16 4 C11 14 -7 12 -14 -2 Z" {...common} />
          </>
        )}

        {forma === "cup" && (
          <>
            <path d="M-14 -14 L14 -14 L10 16 Q9 20 5 20 L-5 20 Q-9 20 -10 16 Z" fill="#790044" />
            <path d="M-14 -14 L14 -14 L13 -9 L-13 -9 Z" fill="rgba(255,255,255,.45)" />
            <circle cx="-4" cy="-20" r="7" fill="#A0005B" />
            <circle cx="6" cy="-22" r="6" fill="#F5E500" />
          </>
        )}
      </g>
    </svg>
  );
}

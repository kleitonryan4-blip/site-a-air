import type { IllustrationVariant } from "./variants";

/* ------------------------------------------------------------------ *
 *  Ilustrações vetoriais da Lays Açaíteria
 *
 *  Todas as imagens do site são geradas em SVG: leves, escaláveis,
 *  sem licença externa e perfeitamente alinhadas à paleta da marca.
 *
 *  Para substituir por uma foto real, basta preencher `imagem` no
 *  catálogo (`src/config/catalog.ts`) — a foto tem prioridade.
 * ------------------------------------------------------------------ */

type ToppingId =
  | "banana"
  | "morango"
  | "granola"
  | "poeira"
  | "creme"
  | "kiwi"
  | "manga"
  | "calda"
  | "palha"
  | "esfera";

interface VariantConfig {
  /** Gradiente de fundo (do mais claro ao mais forte). */
  bg: [string, string];
  /** Cor do açaí dentro do copo. */
  acai: [string, string];
  toppings: ToppingId[];
  /** Copa sobre a base (últimos copos aparecem atrás). */
  cups: { x: number; y: number; s: number }[];
  /** Enfeites de fruta flutuando no fundo. */
  frutas: boolean;
}

const SPOTS: [number, number][] = [
  [-58, -26],
  [-22, -50],
  [16, -54],
  [52, -30],
  [-38, -14],
  [34, -14],
  [0, -30],
];

/* ------------------------------ toppings ------------------------------ */

function Topping({ id, x, y }: { id: ToppingId; x: number; y: number }) {
  switch (id) {
    case "banana":
      return (
        <g transform={`translate(${x} ${y})`}>
          <ellipse rx="17" ry="13" fill="#FBE38A" />
          <ellipse rx="11" ry="8" fill="#FFF6D2" />
          <ellipse rx="3" ry="2.4" fill="#E8CE7A" />
        </g>
      );
    case "morango":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path
            d="M0 15 C-13 8 -15 -4 -9 -10 C-5 -14 0 -12 0 -8 C0 -12 5 -14 9 -10 C15 -4 13 8 0 15 Z"
            fill="#E8384F"
          />
          <path d="M-9 -11 C-4 -16 4 -16 9 -11 C4 -8 -4 -8 -9 -11 Z" fill="#2FA36B" />
          <circle cx="-4" cy="-1" r="1.6" fill="#FFD9DE" />
          <circle cx="4" cy="3" r="1.6" fill="#FFD9DE" />
          <circle cx="0" cy="8" r="1.6" fill="#FFD9DE" />
        </g>
      );
    case "granola":
      return (
        <g transform={`translate(${x} ${y})`} fill="#D8A75B">
          <circle cx="0" cy="0" r="7" />
          <circle cx="9" cy="5" r="5.5" fill="#C4913F" />
          <circle cx="-8" cy="6" r="5" fill="#E7BE7C" />
          <circle cx="3" cy="-7" r="4.6" fill="#EBC98D" />
        </g>
      );
    case "poeira":
      return (
        <g transform={`translate(${x} ${y})`} fill="#FFF9EE">
          <circle cx="0" cy="0" r="9" />
          <circle cx="9" cy="5" r="6.5" opacity=".9" />
          <circle cx="-8" cy="6" r="6" opacity=".9" />
          <circle cx="4" cy="-7" r="5" opacity=".85" />
        </g>
      );
    case "creme":
      return (
        <g transform={`translate(${x} ${y})`}>
          <path
            d="M-14 6 C-16 -4 -8 -11 0 -11 C8 -11 16 -4 14 6 C12 13 -12 13 -14 6 Z"
            fill="currentColor"
          />
          <path d="M-9 2 C-5 -4 5 -4 9 2" stroke="rgba(255,255,255,.45)" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </g>
      );
    case "kiwi":
      return (
        <g transform={`translate(${x} ${y})`}>
          <circle r="15" fill="#8BC34A" />
          <circle r="11.5" fill="#C9E9A0" />
          <circle r="4" fill="#FFFFFF" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <ellipse
              key={a}
              cx="0"
              cy="-7.5"
              rx="1.3"
              ry="2.4"
              fill="#2E4A16"
              transform={`rotate(${a})`}
            />
          ))}
        </g>
      );
    case "manga":
      return (
        <g transform={`translate(${x} ${y})`}>
          <rect x="-14" y="-9" width="28" height="18" rx="7" fill="#FFB300" />
          <rect x="-10" y="-5" width="20" height="6" rx="3" fill="#FFD166" />
        </g>
      );
    case "calda":
      return (
        <path
          d={`M${x - 34} ${y} c6 -12 14 8 20 -4 c6 -12 14 10 20 -2 c6 -11 14 9 20 -3`}
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
      );
    case "palha":
      return (
        <g transform={`translate(${x} ${y})`} fill="#E0B36A">
          <rect x="-13" y="-4" width="26" height="7" rx="3.5" transform="rotate(-18)" />
          <rect x="-11" y="-3" width="22" height="6" rx="3" transform="rotate(24)" fill="#CF9B4F" />
        </g>
      );
    case "esfera":
    default:
      return (
        <g transform={`translate(${x} ${y})`}>
          <circle r="6" fill="currentColor" />
          <circle cx="-2" cy="-2" r="2" fill="rgba(255,255,255,.5)" />
        </g>
      );
  }
}

/* -------------------------------- copo -------------------------------- */

function Cup({
  x,
  y,
  s,
  acai,
  toppings,
  uid,
}: {
  x: number;
  y: number;
  s: number;
  acai: [string, string];
  toppings: ToppingId[];
  uid: string;
}) {
  const grad = `acai-${uid}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={acai[0]} />
          <stop offset="100%" stopColor={acai[1]} />
        </linearGradient>
      </defs>

      {/* sombra no chão */}
      <ellipse cx="0" cy="198" rx="66" ry="12" fill="rgba(0,0,0,.22)" />

      {/* montanha de açaí (tom mais claro = profundidade) */}
      <path
        d="M-90 2 C-93 -26 -72 -40 -55 -33 C-49 -58 -18 -68 -3 -51 C13 -70 47 -63 55 -38 C76 -45 93 -30 90 2 Z"
        fill={acai[0]}
      />

      {/* corpo do copo */}
      <path
        d="M-90 0 L90 0 L58 182 Q56 195 43 195 L-43 195 Q-56 195 -58 182 Z"
        fill={`url(#${grad})`}
      />

      {/* borda do copo */}
      <path
        d="M-90 0 L90 0 L86 14 L-86 14 Z"
        fill="rgba(255,255,255,.35)"
      />
      <ellipse cx="0" cy="0" rx="90" ry="13" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="3" />

      {/* brilho do vidro */}
      <path
        d="M-72 22 L-40 22 L-16 172 L-40 172 Z"
        fill="rgba(255,255,255,.22)"
      />

      {/* acompanhamentos */}
      {toppings.map((t, i) => {
        const [tx, ty] = SPOTS[i % SPOTS.length];
        return <Topping key={i} id={t} x={tx} y={ty} />;
      })}

      {/* camada de creme final */}
      <path
        d="M-90 2 C-72 -14 -46 -6 -30 -16"
        stroke="rgba(255,255,255,.28)"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

/* ------------------------------ decoração ----------------------------- */

function FrutaFlutuante({
  tipo,
  x,
  y,
  r,
  delay,
}: {
  tipo: "morango" | "banana" | "kiwi" | "manga";
  x: number;
  y: number;
  r: number;
  delay: number;
}) {
  return (
    // O grupo externo posiciona (atributo transform) e o interno anima
    // (CSS transform). Em SVG, a propriedade CSS sobrescreve o atributo
    // `transform`, por isso eles precisam estar em elementos separados.
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <g className="illus-float" style={{ animationDelay: `${delay}s` }}>
        {tipo === "morango" && (
          <g transform="scale(1.7)">
            <path
              d="M0 15 C-13 8 -15 -4 -9 -10 C-5 -14 0 -12 0 -8 C0 -12 5 -14 9 -10 C15 -4 13 8 0 15 Z"
              fill="#E8384F"
            />
            <path d="M-9 -11 C-4 -16 4 -16 9 -11 C4 -8 -4 -8 -9 -11 Z" fill="#2FA36B" />
          </g>
        )}
        {tipo === "banana" && (
          <path
            d="M-26 -8 C-20 14 8 24 26 6 C18 20 -8 16 -18 -4 Z"
            fill="#FBE38A"
            stroke="#E8CE7A"
            strokeWidth="2"
          />
        )}
        {tipo === "kiwi" && (
          <g>
            <circle r="22" fill="#8BC34A" />
            <circle r="17" fill="#C9E9A0" />
            <circle r="6" fill="#fff" />
          </g>
        )}
        {tipo === "manga" && (
          <g>
            <rect x="-24" y="-14" width="48" height="28" rx="13" fill="#FFB300" />
            <rect x="-17" y="-7" width="34" height="9" rx="4.5" fill="#FFD166" />
          </g>
        )}
      </g>
    </g>
  );
}

/* ------------------------- mapa de variantes -------------------------- */

const VARIANTS: Record<IllustrationVariant, VariantConfig> = {
  "copo-300": {
    bg: ["#FFF3F7", "#F7DCE9"],
    acai: ["#8E1160", "#4B0A31"],
    toppings: ["granola", "banana"],
    cups: [{ x: 200, y: 178, s: 0.78 }],
    frutas: true,
  },
  "copo-500": {
    bg: ["#FDEFF5", "#EFD3E3"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["granola", "leite-em-po" as ToppingId, "banana"],
    cups: [{ x: 200, y: 172, s: 0.92 }],
    frutas: true,
  },
  "copo-700": {
    bg: ["#FBE7F0", "#E4C2D7"],
    acai: ["#8E1160", "#3D0728"],
    toppings: ["granola", "poeira", "banana", "esfera"],
    cups: [{ x: 200, y: 166, s: 1.05 }],
    frutas: true,
  },
  "acai-banana": {
    bg: ["#FFF8E1", "#FCE9B8"],
    acai: ["#8E1160", "#4B0A31"],
    toppings: ["banana", "banana", "granola"],
    cups: [{ x: 200, y: 174, s: 0.9 }],
    frutas: true,
  },
  "combo-tradicional": {
    bg: ["#FDF0F6", "#E9C9DC"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["granola", "poeira", "banana"],
    cups: [
      { x: 148, y: 186, s: 0.7 },
      { x: 254, y: 176, s: 0.82 },
    ],
    frutas: false,
  },
  "combo-especial": {
    bg: ["#FBE9F2", "#DDB8D0"],
    acai: ["#95136A", "#3D0728"],
    toppings: ["morango", "creme", "granola"],
    cups: [
      { x: 145, y: 184, s: 0.72 },
      { x: 258, y: 174, s: 0.84 },
    ],
    frutas: true,
  },
  "combo-familia": {
    bg: ["#FFF4F9", "#E2BCD5"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["granola", "banana"],
    cups: [
      { x: 116, y: 200, s: 0.55 },
      { x: 196, y: 182, s: 0.66 },
      { x: 284, y: 200, s: 0.55 },
    ],
    frutas: false,
  },
  "combo-tropical": {
    bg: ["#EFFAF3", "#C6E9D6"],
    acai: ["#7B1256", "#3B0A28"],
    toppings: ["kiwi", "manga", "granola"],
    cups: [
      { x: 148, y: 186, s: 0.7 },
      { x: 254, y: 176, s: 0.82 },
    ],
    frutas: true,
  },
  granola: {
    bg: ["#FFF7EC", "#F6E1C4"],
    acai: ["#8E1160", "#4B0A31"],
    toppings: ["granola", "granola", "granola", "poeira"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  "leite-po": {
    bg: ["#FFFDF7", "#F3E7D7"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["poeira", "poeira", "granola"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  morango: {
    bg: ["#FFF1F3", "#F9CFD6"],
    acai: ["#95136A", "#43082C"],
    toppings: ["morango", "morango", "poeira"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: true,
  },
  "leite-condensado": {
    bg: ["#FFFBF0", "#F7E8C6"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["poeira", "calda", "banana"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  pacoca: {
    bg: ["#FFF6EA", "#F3DDBE"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["palha", "palha", "granola"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  coco: {
    bg: ["#FFFDFB", "#EFE9E4"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["poeira", "poeira", "granola"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  nutella: {
    bg: ["#F7EDE6", "#D9BCA8"],
    acai: ["#7A1152", "#3A0725"],
    toppings: ["creme", "palha", "granola"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  ninho: {
    bg: ["#FFF9EE", "#EEDFC5"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["creme", "poeira", "granola"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  ovomaltine: {
    bg: ["#F6EEE7", "#DCC6B0"],
    acai: ["#7A1152", "#3A0725"],
    toppings: ["granola", "palha", "granola"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  "calda-chocolate": {
    bg: ["#F3E9E3", "#D3B7A5"],
    acai: ["#7A1152", "#3A0725"],
    toppings: ["calda", "granola", "banana"],
    cups: [{ x: 200, y: 176, s: 0.86 }],
    frutas: false,
  },
  "especial-morango": {
    bg: ["#FFF0F4", "#F4C4D2"],
    acai: ["#95136A", "#43082C"],
    toppings: ["morango", "morango", "creme"],
    cups: [{ x: 200, y: 172, s: 0.9 }],
    frutas: true,
  },
  "especial-cremes": {
    bg: ["#FFF4EC", "#EBD2C0"],
    acai: ["#7A1152", "#3A0725"],
    toppings: ["creme", "creme", "poeira"],
    cups: [{ x: 200, y: 172, s: 0.9 }],
    frutas: false,
  },
  "especial-tropical": {
    bg: ["#EFFAF3", "#BFE7D3"],
    acai: ["#7B1256", "#3B0A28"],
    toppings: ["kiwi", "manga", "granola"],
    cups: [{ x: 200, y: 172, s: 0.9 }],
    frutas: true,
  },
  sobre: {
    bg: ["#FDF0F6", "#DDB8D0"],
    acai: ["#8E1160", "#43082C"],
    toppings: ["morango", "granola", "banana"],
    cups: [
      { x: 156, y: 184, s: 0.74 },
      { x: 254, y: 172, s: 0.86 },
    ],
    frutas: true,
  },
  hero: {
    bg: ["#5C0735", "#2A0018"],
    acai: ["#A6136F", "#4B0A31"],
    toppings: ["morango", "creme", "granola", "banana"],
    cups: [{ x: 200, y: 176, s: 1.02 }],
    frutas: true,
  },
};

/* ------------------------------ componente --------------------------- */

export interface AcaiIllustrationProps {
  variant: IllustrationVariant;
  /** Classe CSS aplicada no container. */
  className?: string;
  /** Desliga as animações de flutuação (já respeitado por prefers-reduced-motion). */
  animate?: boolean;
  /** Desliga o fundo (deixa transparente). */
  transparent?: boolean;
}

export function AcaiIllustration({
  variant,
  className = "",
  animate = true,
  transparent = false,
}: AcaiIllustrationProps) {
  const cfg = VARIANTS[variant] ?? VARIANTS["copo-500"];
  const uid = variant.replace(/[^a-z0-9]/gi, "");

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      {!transparent && (
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(120% 90% at 20% 10%, ${cfg.bg[0]} 0%, ${cfg.bg[1]} 100%)`,
          }}
        />
      )}

      <svg
        viewBox="0 0 400 400"
        role="img"
        aria-label="Ilustração de açaí da Lays Açaíteria"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* círculos decorativos */}
        <circle cx="58" cy="66" r="34" fill="rgba(255,255,255,.28)" />
        <circle cx="342" cy="318" r="46" fill="rgba(255,255,255,.20)" />
        <circle cx="330" cy="72" r="18" fill="rgba(245,229,0,.35)" />

        {cfg.frutas && (
          <>
            <FrutaFlutuante tipo="morango" x={56} y={300} r={-16} delay={0} />
            <FrutaFlutuante tipo="banana" x={336} y={148} r={12} delay={0.6} />
            <FrutaFlutuante tipo="kiwi" x={44} y={130} r={0} delay={1.1} />
            <FrutaFlutuante tipo="manga" x={348} y={244} r={-10} delay={0.3} />
          </>
        )}

        {cfg.cups.map((c, i) => (
          <Cup
            key={i}
            x={c.x}
            y={c.y}
            s={c.s}
            acai={cfg.acai}
            toppings={cfg.toppings}
            uid={`${uid}-${i}`}
          />
        ))}
      </svg>
    </div>
  );
}

/** Converte toppings "internos" vindos da configuração pública. */
export const toppingAliases: Record<string, ToppingId> = {
  granola: "granola",
  "leite-em-po": "poeira",
  morango: "morango",
  "leite-condensado": "calda",
  pacoca: "palha",
  amendoim: "esfera",
  granulado: "esfera",
  confete: "esfera",
  coco: "poeira",
  kiwi: "kiwi",
  manga: "manga",
  banana: "banana",
  nutella: "creme",
  "creme-de-ninho": "creme",
  "creme-de-avela": "creme",
  "calda-de-chocolate": "calda",
  "calda-de-morango": "calda",
  ovomaltine: "granola",
};

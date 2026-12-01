/**
 * ---------------------------------------------------------------
 *  EMBLEMA LAY'S — recriação vetorial da logo física da loja
 * ---------------------------------------------------------------
 *  Referência: foto da fachada da loja (círculo ameixa, fruta
 *  creme com espiral, duas folhas verdes).
 *
 *  Vetor 100% escalável — funciona do favicon de 16px ao banner.
 *
 *  Este mesmo desenho alimenta /public/icon.svg (favicon/OG).
 *  Se alterar aqui, mantenha /public/icon.svg em dia.
 * ---------------------------------------------------------------
 */

export function LogoMark({
  size = 44,
  className = "",
  title,
}: {
  size?: number;
  className?: string;
  /** Preenche o aria-label (use quando for a imagem principal). */
  title?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : "true"}
    >
      <defs>
        <radialGradient id="mkBg" cx="34%" cy="26%" r="86%">
          <stop offset="0%" stopColor="#4C2750" />
          <stop offset="62%" stopColor="#3E1F41" />
          <stop offset="100%" stopColor="#2F162D" />
        </radialGradient>
        <linearGradient id="mkLeaf" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#23B36A" />
          <stop offset="100%" stopColor="#0F8B50" />
        </linearGradient>
        <linearGradient id="mkLeaf2" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#17A05C" />
          <stop offset="100%" stopColor="#0A7040" />
        </linearGradient>
        <linearGradient id="mkBerry" x1="0.2" y1="0.1" x2="0.8" y2="0.9">
          <stop offset="0%" stopColor="#FFFCF5" />
          <stop offset="100%" stopColor="#EDE3D2" />
        </linearGradient>
      </defs>

      {/* disco principal */}
      <circle cx="100" cy="100" r="97" fill="url(#mkBg)" />
      {/* brilho sutil do vidro/adesivo */}
      <circle cx="100" cy="100" r="97" fill="none" stroke="rgba(255,255,255,.10)" strokeWidth="1.5" />
      <ellipse cx="72" cy="58" rx="60" ry="42" fill="rgba(255,255,255,.05)" />

      {/* ---------- folhas ---------- */}
      <path
        d="M100 63 C 82 56 69 42 63 19 C 84 23 96 41 100 63 Z"
        fill="url(#mkLeaf)"
      />
      <path
        d="M100 63 C 118 56 131 42 137 19 C 116 23 104 41 100 63 Z"
        fill="url(#mkLeaf2)"
      />
      {/* nervuras */}
      <path
        d="M99 61 C 91 50 81 39 69 27"
        fill="none"
        stroke="#0A6E3D"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity=".75"
      />
      <path
        d="M101 61 C 109 50 119 39 131 27"
        fill="none"
        stroke="#085C34"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity=".75"
      />
      {/* pézinho da fruta */}
      <path
        d="M96 66 C 98 62 102 62 104 66"
        fill="none"
        stroke="#0F8B50"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* ---------- fruta (açaí estilizado) ---------- */}
      <circle cx="100" cy="94" r="33" fill="url(#mkBerry)" />
      {/* espiral interna — o traço característico da logo */}
      <path
        d="M121 80
           C 122 96 111 109 96 108
           C 83 107 74 97 77 86
           C 80 76 92 71 101 77
           C 108 82 108 92 101 96"
        fill="none"
        stroke="#3E1F41"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* brilho da fruta */}
      <circle cx="84" cy="79" r="4.5" fill="#FFFFFF" opacity=".85" />
    </svg>
  );
}

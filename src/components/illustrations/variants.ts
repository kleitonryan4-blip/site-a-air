/**
 * Variantes de ilustração vetorial usadas pelo catálogo e pelo montador.
 * Cada variante desenha uma cena de açaí em SVG — leve, escalável
 * e sem dependência de imagens externas.
 *
 * Quando uma foto real estiver disponível, basta preencher `imagem`
 * no catálogo: a foto substitui automaticamente a ilustração.
 */
export type IllustrationVariant =
  // copos
  | "copo-300"
  | "copo-500"
  | "copo-700"
  | "acai-banana"
  // combos
  | "combo-tradicional"
  | "combo-especial"
  | "combo-familia"
  | "combo-tropical"
  // ingredientes / cardápio
  | "granola"
  | "leite-po"
  | "morango"
  | "leite-condensado"
  | "pacoca"
  | "coco"
  | "nutella"
  | "ninho"
  | "ovomaltine"
  | "calda-chocolate"
  // especiais
  | "especial-morango"
  | "especial-cremes"
  | "especial-tropical"
  // genéricos
  | "sobre"
  | "hero";

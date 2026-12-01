/**
 * ============================================================
 *  MONTADOR DE AÇAÍ — CONFIGURAÇÃO DE ETAPAS E INGREDIENTES
 * ============================================================
 *  Altere preços, nomes e ingredientes aqui.
 *  `preco: 0` = ingrediente GRÁTIS (nunca gera cobrança).
 *  `imagem: null` = o site usa a ilustração vetorial interna.
 *  Para usar foto real, coloque o arquivo em `/public/produtos/`
 *  e informe o caminho, ex.: imagem: "/produtos/morango.webp"
 * ============================================================
 */

export interface Tamanho {
  id: string;
  nome: string;
  capacidade: string;
  preco: number;
  /** Destaque comercial ("mais pedido"). */
  destaque?: boolean;
  descricao: string;
  imagem: string | null;
}

export interface Base {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  imagem: string | null;
}

export interface Ingrediente {
  id: string;
  nome: string;
  /** Preço do ingrediente. `0` = grátis. */
  preco: number;
  /** Tipo visual da ilustração. */
  forma: FormaIngrediente;
  /** Cor predominante do ingrediente (tema visual). */
  cor: string;
  imagem: string | null;
}

export type FormaIngrediente =
  | "banana"
  | "morango"
  | "granola"
  | "poeira"
  | "calda"
  | "creme"
  | "palha"
  | "esfera"
  | "kiwi"
  | "manga"
  | "banana-lampada"
  | "cup";

export const tamanhos: Tamanho[] = [
  {
    id: "300ml",
    nome: "300 ml",
    capacidade: "300 ml",
    preco: 12,
    descricao: "Copo prático para aquele lanche rapidinho.",
    imagem: null,
  },
  {
    id: "500ml",
    nome: "500 ml",
    capacidade: "500 ml",
    preco: 17,
    destaque: true,
    descricao: "O tamanho mais pedido — ideal para compartilhar pouco.",
    imagem: null,
  },
  {
    id: "700ml",
    nome: "700 ml",
    capacidade: "700 ml",
    preco: 22,
    descricao: "Para quem quer aproveitar bem sem economizar.",
    imagem: null,
  },
];

export const bases: Base[] = [
  {
    id: "tradicional",
    nome: "Açaí tradicional",
    descricao: "Açaí puro, cremoso e clássico.",
    preco: 0,
    imagem: null,
  },
  {
    id: "com-banana",
    nome: "Açaí com banana",
    descricao: "Açaí batido com banana para ficar ainda mais cremoso.",
    preco: 0,
    imagem: null,
  },
];

/** Acompanhamentos — maioria gratuita. */
export const acompanhamentos: Ingrediente[] = [
  { id: "banana", nome: "Banana", preco: 0, forma: "banana", cor: "#F5D33B", imagem: null },
  { id: "morango", nome: "Morango", preco: 3, forma: "morango", cor: "#E23A4E", imagem: null },
  { id: "granola", nome: "Granola", preco: 0, forma: "granola", cor: "#D8A75B", imagem: null },
  { id: "leite-em-po", nome: "Leite em pó", preco: 0, forma: "poeira", cor: "#FFF6E6", imagem: null },
  { id: "leite-condensado", nome: "Leite condensado", preco: 2, forma: "calda", cor: "#F7E7C1", imagem: null },
  { id: "pacoca", nome: "Paçoca", preco: 2, forma: "palha", cor: "#E0B36A", imagem: null },
  { id: "amendoim", nome: "Amendoim", preco: 2, forma: "esfera", cor: "#D9A441", imagem: null },
  { id: "granulado", nome: "Granulado", preco: 0, forma: "esfera", cor: "#3B2314", imagem: null },
  { id: "confete", nome: "Confete", preco: 0, forma: "esfera", cor: "#FF7BA9", imagem: null },
  { id: "coco-ralado", nome: "Coco ralado", preco: 0, forma: "poeira", cor: "#FDFDF7", imagem: null },
  { id: "kiwi", nome: "Kiwi", preco: 3, forma: "kiwi", cor: "#8BC34A", imagem: null },
  { id: "manga", nome: "Manga", preco: 3, forma: "manga", cor: "#FFB300", imagem: null },
];

/** Adicionais premium — todos com cobrança extra. */
export const adicionais: Ingrediente[] = [
  { id: "nutella", nome: "Nutella", preco: 4, forma: "creme", cor: "#5B3A29", imagem: null },
  { id: "creme-de-ninho", nome: "Creme de ninho", preco: 3.5, forma: "creme", cor: "#E8D3B0", imagem: null },
  { id: "creme-de-avela", nome: "Creme de avelã", preco: 3.5, forma: "creme", cor: "#9C6B3F", imagem: null },
  { id: "calda-de-chocolate", nome: "Calda de chocolate", preco: 2, forma: "calda", cor: "#4A2C1A", imagem: null },
  { id: "calda-de-morango", nome: "Calda de morango", preco: 2, forma: "calda", cor: "#E84C6B", imagem: null },
  { id: "ovomaltine", nome: "Ovomaltine", preco: 3.5, forma: "granola", cor: "#7A4B2A", imagem: null },
];

/** Limite de acompanhamentos por copo (0 = ilimitado). */
export const maxAcompanhamentos = 6;

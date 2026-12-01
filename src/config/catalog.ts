/**
 * ============================================================
 *  CARDÁPIO, COMBOS E GALERIA — CONFIGURAÇÃO CENTRAL
 * ============================================================
 *  Adicione, edite ou remova produtos alterando apenas este arquivo.
 *
 *  `categoria` controla o filtro do cardápio.
 *  `imagem: null` => o site renderiza a ilustração vetorial.
 *  Para foto real: coloque o arquivo em `/public/produtos/`
 *  e use ex.: imagem: "/produtos/acai-500.webp"
 *  `disponivel: false` oculta o produto sem apagá-lo.
 * ============================================================
 */

import type { IllustrationVariant } from "@/components/illustrations/variants";

export type CategoriaId =
  | "copos"
  | "combos"
  | "acompanhamentos"
  | "adicionais"
  | "especiais";

export interface Categoria {
  id: CategoriaId;
  nome: string;
  descricao: string;
}

export interface Produto {
  id: string;
  nome: string;
  descricao: string;
  /** Preço em reais. */
  preco: number;
  categoria: CategoriaId;
  imagem: string | null;
  ilustracao: IllustrationVariant;
  /** Texto curto de destaque, ex.: "Mais pedido". */
  selo?: string;
  /** Etiqueta da categoria, ex.: "a partir de". */
  precoApartir?: boolean;
  disponivel: boolean;
}

export interface Combo {
  id: string;
  nome: string;
  descricao: string;
  /** Texto da composição, quebrado em itens. */
  composicao: string[];
  preco: number;
  imagem: string | null;
  ilustracao: IllustrationVariant;
  porcao: string;
  /** Selo de destaque, ex.: "Mais pedido". */
  selo?: string;
  disponivel: boolean;
}

export interface ItemGaleria {
  id: string;
  titulo: string;
  /** Legenda exibida no lightbox. */
  legenda: string;
  imagem: string | null;
  ilustracao: IllustrationVariant;
}

export const categorias: Categoria[] = [
  {
    id: "copos",
    nome: "Copos de açaí",
    descricao: "Nosso açaí puro, nos tamanhos 300 ml, 500 ml e 700 ml.",
  },
  {
    id: "combos",
    nome: "Combos",
    descricao: "Combinações prontas com acompanhamento incluso.",
  },
  {
    id: "acompanhamentos",
    nome: "Acompanhamentos",
    descricao: "Frutas, cremes, granolas e clássicos para montar o seu copo.",
  },
  {
    id: "adicionais",
    nome: "Adicionais",
    descricao: "Toques especiais com cobrança adicional.",
  },
  {
    id: "especiais",
    nome: "Especiais",
    descricao: "Criações da casa para quem quer variar.",
  },
];

export const produtos: Produto[] = [
  // ---------------- COPOS ----------------
  {
    id: "acai-300",
    nome: "Copo de açaí 300 ml",
    descricao: "Açaí puro e cremoso no tamanho ideal para um lanche rápido.",
    preco: 12,
    categoria: "copos",
    imagem: "/produtos/copo-300.jpg",
    ilustracao: "copo-300",
    disponivel: true,
  },
  {
    id: "acai-500",
    nome: "Copo de açaí 500 ml",
    descricao: "Nosso tamanho mais pedido, com açaí cremoso do jeito clássico.",
    preco: 17,
    categoria: "copos",
    imagem: "/produtos/copo-500.jpg",
    ilustracao: "copo-500",
    selo: "Mais pedido",
    disponivel: true,
  },
  {
    id: "acai-700",
    nome: "Copo de açaí 700 ml",
    descricao: "Para quem não quer medir porções: açaí cremoso em boa quantidade.",
    preco: 22,
    categoria: "copos",
    imagem: "/produtos/copo-700.jpg",
    ilustracao: "copo-700",
    disponivel: true,
  },
  {
    id: "acai-com-banana",
    nome: "Açaí com banana",
    descricao: "Açaí batido com banana fresca, mais cremoso e naturalmente docinho.",
    preco: 17,
    categoria: "copos",
    imagem: "/produtos/acai-banana.jpg",
    ilustracao: "acai-banana",
    precoApartir: true,
    disponivel: true,
  },

  // ---------------- COMBOS ----------------
  {
    id: "combo-tradicional",
    nome: "Combo Tradicional",
    descricao: "O clássico que agrada todo mundo.",
    preco: 19,
    categoria: "combos",
    imagem: "/produtos/combo-tradicional.jpg",
    ilustracao: "combo-tradicional",
    disponivel: true,
  },
  {
    id: "combo-especial",
    nome: "Combo Especial",
    descricao: "Açaí com cremes e uma fruta para o dia especial.",
    preco: 25,
    categoria: "combos",
    imagem: "/produtos/combo-especial.jpg",
    ilustracao: "combo-especial",
    selo: "Destaque",
    disponivel: true,
  },
  {
    id: "combo-familia",
    nome: "Combo Família",
    descricao: "Vários copos e acompanhamentos para dividir com todo mundo.",
    preco: 59,
    categoria: "combos",
    imagem: "/produtos/combo-familia.jpg",
    ilustracao: "combo-familia",
    precoApartir: true,
    disponivel: true,
  },
  {
    id: "combo-tropical",
    nome: "Combo Tropical",
    descricao: "Frutas tropicais frescas com açaí geladinho.",
    preco: 27,
    categoria: "combos",
    imagem: "/produtos/combo-tropical.jpg",
    ilustracao: "combo-tropical",
    disponivel: true,
  },

  // ---------------- ACOMPANHAMENTOS ----------------
  {
    id: "acomp-granola",
    nome: "Granola crocante",
    descricao: "Granola tostada para dar crocância em cada colherada.",
    preco: 0,
    categoria: "acompanhamentos",
    imagem: null,
    ilustracao: "granola",
    disponivel: true,
  },
  {
    id: "acomp-leite-po",
    nome: "Leite em pó",
    descricao: "Leite em pó por cima, do jeitinho clássico.",
    preco: 0,
    categoria: "acompanhamentos",
    imagem: null,
    ilustracao: "leite-po",
    disponivel: true,
  },
  {
    id: "acomp-morango",
    nome: "Morango",
    descricao: "Morangos frescos fatiados para o seu copo.",
    preco: 3,
    categoria: "acompanhamentos",
    imagem: null,
    ilustracao: "morango",
    disponivel: true,
  },
  {
    id: "acomp-leite-condensado",
    nome: "Leite condensado",
    descricao: "Uma generosa camada de leite condensado.",
    preco: 2,
    categoria: "acompanhamentos",
    imagem: null,
    ilustracao: "leite-condensado",
    disponivel: true,
  },
  {
    id: "acomp-pacoca",
    nome: "Paçoca",
    descricao: "Paçoca triturada para um toque doce e crocante.",
    preco: 2,
    categoria: "acompanhamentos",
    imagem: null,
    ilustracao: "pacoca",
    disponivel: true,
  },
  {
    id: "acomp-coco",
    nome: "Coco ralado",
    descricao: "Coco fresco ralado por cima do açaí.",
    preco: 0,
    categoria: "acompanhamentos",
    imagem: null,
    ilustracao: "coco",
    disponivel: true,
  },

  // ---------------- ADICIONAIS ----------------
  {
    id: "adic-nutella",
    nome: "Nutella",
    descricao: "Creme de avelã com cacau — o toque que ninguém recusa.",
    preco: 4,
    categoria: "adicionais",
    imagem: null,
    ilustracao: "nutella",
    selo: "Premium",
    disponivel: true,
  },
  {
    id: "adic-ninho",
    nome: "Creme de ninho",
    descricao: "Creme de leite em pó cremoso e levemente docinho.",
    preco: 3.5,
    categoria: "adicionais",
    imagem: null,
    ilustracao: "ninho",
    disponivel: true,
  },
  {
    id: "adic-ovomaltine",
    nome: "Ovomaltine",
    descricao: "Farofa crocante de malte e cacau para dar textura.",
    preco: 3.5,
    categoria: "adicionais",
    imagem: null,
    ilustracao: "ovomaltine",
    disponivel: true,
  },
  {
    id: "adic-calda-chocolate",
    nome: "Calda de chocolate",
    descricao: "Calda de chocolate cobrindo todo o copo.",
    preco: 2,
    categoria: "adicionais",
    imagem: null,
    ilustracao: "calda-chocolate",
    disponivel: true,
  },

  // ---------------- ESPECIAIS ----------------
  {
    id: "esp-morango",
    nome: "Açaí com morango",
    descricao: "Açaí cremoso com morangos frescos por cima.",
    preco: 20,
    categoria: "especiais",
    imagem: null,
    ilustracao: "especial-morango",
    precoApartir: true,
    disponivel: true,
  },
  {
    id: "esp-cremes",
    nome: "Açaí com cremes",
    descricao: "Açaí recheado com creme de ninho e creme de avelã.",
    preco: 24,
    categoria: "especiais",
    imagem: null,
    ilustracao: "especial-cremes",
    precoApartir: true,
    disponivel: true,
  },
  {
    id: "esp-tropical",
    nome: "Açaí tropical",
    descricao: "Açaí com kiwi e manga para um sabor bem fresco.",
    preco: 23,
    categoria: "especiais",
    imagem: null,
    ilustracao: "especial-tropical",
    precoApartir: true,
    disponivel: true,
  },
];

export const combos: Combo[] = [
  {
    id: "combo-tradicional",
    nome: "Combo Tradicional",
    descricao: "O combo clássico para matar a vontade sem complicação.",
    composicao: [
      "1 copo de açaí de 500 ml",
      "Granola crocante",
      "Leite em pó",
      "Banana",
    ],
    preco: 19,
    imagem: "/produtos/combo-tradicional.jpg",
    ilustracao: "combo-tradicional",
    porcao: "1 porção",
    disponivel: true,
  },
  {
    id: "combo-especial",
    nome: "Combo Especial",
    descricao: "Para o dia em que você merece um pouco mais de mimo.",
    composicao: [
      "1 copo de açaí de 500 ml",
      "Creme de ninho",
      "Morango fresco",
      "Granola",
      "Leite condensado",
    ],
    preco: 25,
    imagem: "/produtos/combo-especial.jpg",
    ilustracao: "combo-especial",
    porcao: "1 porção",
    disponivel: true,
  },
  {
    id: "combo-familia",
    nome: "Combo Família",
    descricao: "Feito para dividir: todo mundo monta do seu jeito.",
    composicao: [
      "4 copos de açaí de 300 ml",
      "Granola, leite em pó e coco ralado",
      "Banana e morango",
      "Acompanhamentos para todos",
    ],
    preco: 59,
    imagem: "/produtos/combo-familia.jpg",
    ilustracao: "combo-familia",
    porcao: "4 porções",
    disponivel: true,
  },
  {
    id: "combo-tropical",
    nome: "Combo Tropical",
    descricao: "Refrescância tropical com frutas bem frescas.",
    composicao: [
      "1 copo de açaí de 500 ml",
      "Kiwi",
      "Manga",
      "Granola crocante",
      "Coco ralado",
    ],
    preco: 27,
    imagem: "/produtos/combo-tropical.jpg",
    ilustracao: "combo-tropical",
    porcao: "1 porção",
    disponivel: true,
  },
];

export const galeria: ItemGaleria[] = [
  {
    id: "g1",
    titulo: "Copo de açaí",
    legenda: "Açaí cremoso servido na hora, do jeito clássico.",
    imagem: "/produtos/g-servindo.jpg",
    ilustracao: "copo-500",
  },
  {
    id: "g2",
    titulo: "Açaí com morango",
    legenda: "Morango fresco fatiado sobre o açaí.",
    imagem: "/produtos/combo-especial.jpg",
    ilustracao: "especial-morango",
  },
  {
    id: "g3",
    titulo: "Açaí com banana",
    legenda: "Banana fresca para um açaí mais cremoso.",
    imagem: "/produtos/acai-banana.jpg",
    ilustracao: "acai-banana",
  },
  {
    id: "g4",
    titulo: "Açaí com granola",
    legenda: "Granola crocante em cada colherada.",
    imagem: "/produtos/g-granola.jpg",
    ilustracao: "granola",
  },
  {
    id: "g5",
    titulo: "Açaí com leite em pó",
    legenda: "A camada de leite em pó que todo mundo adora.",
    imagem: "/produtos/g-leite.jpg",
    ilustracao: "leite-po",
  },
  {
    id: "g6",
    titulo: "Açaí com cremes",
    legenda: "Creme de ninho e creme de avelã no copo inteiro.",
    imagem: "/produtos/especial-cremes.jpg",
    ilustracao: "especial-cremes",
  },
  {
    id: "g7",
    titulo: "Combinação especial",
    legenda: "Uma combinação da casa para variar o seu pedido.",
    imagem: "/produtos/hero-acai.jpg",
    ilustracao: "combo-especial",
  },
];

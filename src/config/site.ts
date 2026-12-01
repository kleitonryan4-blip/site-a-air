/**
 * ============================================================
 *  CONFIGURAÇÃO COMERCIAL CENTRAL — LAYS AÇAÍTERIA
 * ============================================================
 *
 *  >>> ARQUIVO ÚNICO DE DADOS COMERCIAIS <<<
 *
 *  Todo dado comercial da empresa (contatos, endereço, horários,
 *  preços, produtos, ingredientes) vive na pasta `src/config/`.
 *  Nenhum desses valores está espalhado pelo código.
 *
 *  COMO ALTERAR:  veja `docs/COMO-EDITAR.md`
 *
 *  REGRA DE OURO:
 *  Campos com valor `null` significam "PENDENTE — ainda não
 *  informado oficialmente pela empresa". O site OCULTA esses
 *  itens automaticamente. Nunca coloque um valor inventado aqui
 *  como se fosse oficial.
 * ============================================================
 */

/** Valor ainda não confirmado oficialmente pela empresa. */
export type Pendente = string | null;

export interface EmpresaConfig {
  nome: string;
  nomeCurto: string;
  slogan: string;
  descricao: string;
  /** Telefone/WhatsApp em formato E.164 (só dígitos, com 55). */
  whatsappNumero: string;
  /** Como o número aparece na tela. */
  whatsappExibicao: string;
  /** Instagram oficial. `null` = pendente. */
  instagram: Pendente;
  /** Endereço comercial completo. `null` = pendente. */
  endereco: Pendente;
  /** Texto do horário de funcionamento. `null` = pendente. */
  horario: Pendente;
  /** Horário detalhado por dia. `null` = pendente. */
  horarios: { dia: string; hora: string }[] | null;
  /** URL pública do site (preenchida após o domínio ser definido). */
  dominio: string;
}

export interface AtendimentoConfig {
  entrega: boolean;
  retirada: boolean;
  /** Local de retirada. `null` = pendente. */
  enderecoRetirada: Pendente;
  /** Taxa de entrega. `null` = não informado. */
  taxaEntrega: number | null;
}

export interface SeoConfig {
  title: string;
  description: string;
  keywords: string[];
}

/**
 * Se `true`, o site exibe um aviso discreto de que os valores
 * exibidos são PROVISÓRIOS e ainda não são oficiais.
 * Troque para `false` assim que a empresa confirmar os preços.
 */
export const VALORES_PROVISORIOS = true;

export const empresa: EmpresaConfig = {
  nome: "Lays Açaíteria",
  nomeCurto: "Lays",
  slogan: "Seu açaí, do seu jeito!",
  descricao:
    "Açaí cremoso, acompanhamentos fresquinhos e combinações que tornam cada pedido especial.",

  whatsappNumero: "5598988495130",
  whatsappExibicao: "+55 98 98849-5130",

  instagram: null, // PENDENTE
  endereco: null, // PENDENTE
  horario: null, // PENDENTE
  horarios: null, // PENDENTE

  dominio: "https://laysacaiteria.com.br",
};

export const atendimento: AtendimentoConfig = {
  entrega: true,
  retirada: true,
  enderecoRetirada: null, // PENDENTE — só aparece quando confirmado
  taxaEntrega: null, // PENDENTE
};

export const seo: SeoConfig = {
  title: "Lays Açaíteria — Açaí, combos e monte do seu jeito",
  description:
    "Lays Açaíteria: açaí cremoso, combos e o montador interativo para você montar seu copo do seu jeito. Faça seu pedido direto pelo WhatsApp.",
  keywords: [
    "açaí",
    "açaíteria",
    "açaí delivery",
    "combo de açaí",
    "montar açaí",
    "Lays Açaíteria",
  ],
};

/** Links de navegação do site. */
export const navegacao = [
  { label: "Início", href: "#inicio" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "Combos", href: "#combos" },
  { label: "Monte seu Açaí", href: "#monte-seu-acai" },
  { label: "Sobre nós", href: "#sobre" },
  { label: "Contato", href: "#contato" },
] as const;

/** Itens institucionais exibidos na seção "Sobre nós". */
export const valoresDaMarca = [
  {
    titulo: "Sabor de verdade",
    descricao: "Açaí cremoso e ingredientes selecionados em cada copo.",
    icon: "sabor" as const,
  },
  {
    titulo: "Do seu jeito",
    descricao: "Você escolhe o tamanho, a base e todos os acompanhamentos.",
    icon: "personalizado" as const,
  },
  {
    titulo: "Frescor",
    descricao: "Preparo na hora, com acompanhamentos bem fresquinhos.",
    icon: "frescor" as const,
  },
  {
    titulo: "Atendimento próximo",
    descricao: "Pedido direto pelo WhatsApp, sem aplicativo e sem cadastro.",
    icon: "confianca" as const,
  },
];

/** Texto provisório institucional (PRD §9). */
export const sobreNos = {
  titulo: "CONHEÇA A LAYS AÇAÍTERIA",
  texto:
    "A Lays Açaíteria nasceu com o propósito de levar mais sabor e alegria para o seu dia. Trabalhamos para oferecer combinações deliciosas de açaí, acompanhamentos e ingredientes que tornam cada pedido especial.",
  segundoParagrafo:
    "Aqui você monta o seu copo do seu jeito: escolhe o tamanho, a base, os acompanhamentos e os adicionais, envia o pedido pelo WhatsApp e a gente prepara para você.",
};

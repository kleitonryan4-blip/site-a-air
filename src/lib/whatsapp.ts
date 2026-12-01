import { empresa, atendimento } from "@/config/site";
import type { Base, Ingrediente, Tamanho } from "@/config/builder";
import { formatNumber } from "./format";

/* ------------------------------------------------------------------ *
 *  MOTOR DE PEDIDOS — Lays Açaíteria
 *
 *  Monta a mensagem de texto e a URL do WhatsApp.
 *  Todo o texto do usuário passa por `sanitize()` antes de ir
 *  para o link: remove caracteres de controle e limita o tamanho,
 *  reduzindo o risco de injeção/quebra de mensagem (anti-XSS).
 * ------------------------------------------------------------------ */

export type Modalidade = "entrega" | "retirada";

export interface PedidoMontado {
  cliente: string;
  telefone: string;
  tamanho: Tamanho;
  base: Base;
  acompanhamentos: Ingrediente[];
  adicionais: Ingrediente[];
  quantidade: number;
  modalidade: Modalidade;
  endereco: string;
  bairro: string;
  referencia: string;
  observacoes: string;
}

export interface ResumoPrecos {
  precoCopos: number;
  valorAcompanhamentos: number;
  valorAdicionais: number;
  precoUnitario: number;
  taxaEntrega: number;
  total: number;
}

const MAX_LEN = 160;

/** Remove caracteres de controle, espaços repetidos e limita o tamanho. */
export function sanitize(value: string, max = MAX_LEN): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

/** Valida telefone brasileiro (10 ou 11 dígitos). */
export function isTelefoneValido(value: string): boolean {
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 11;
}

/** Valida nome: ao menos 2 letras. */
export function isNomeValido(value: string): boolean {
  return sanitize(value).length >= 2;
}

/* ------------------------------- preços ------------------------------- */

export function calcularPrecos(pedido: PedidoMontado): ResumoPrecos {
  const qtd = Math.max(1, Math.min(99, pedido.quantidade));

  const somaAcompanhamentos = pedido.acompanhamentos.reduce(
    (acc, i) => acc + (i.preco || 0),
    0,
  );
  const somaAdicionais = pedido.adicionais.reduce((acc, i) => acc + (i.preco || 0), 0);

  const precoUnitario =
    pedido.tamanho.preco +
    pedido.base.preco +
    somaAcompanhamentos +
    somaAdicionais;

  const precoCopos = (pedido.tamanho.preco + pedido.base.preco) * qtd;
  const valorAcompanhamentos = somaAcompanhamentos * qtd;
  const valorAdicionais = somaAdicionais * qtd;

  const taxaEntrega =
    pedido.modalidade === "entrega" && atendimento.taxaEntrega
      ? atendimento.taxaEntrega
      : 0;

  return {
    precoCopos,
    valorAcompanhamentos,
    valorAdicionais,
    precoUnitario,
    taxaEntrega,
    total: precoCopos + valorAcompanhamentos + valorAdicionais + taxaEntrega,
  };
}

/* ------------------------------- mensagem ---------------------------- */

function lista(itens: Ingrediente[]): string {
  if (itens.length === 0) return "Sem acompanhamentos";
  return itens.map((i) => `- ${i.nome}${i.preco > 0 ? ` (+${formatNumber(i.preco)})` : ""}`).join("\n");
}

function blocoEndereco(pedido: PedidoMontado): string {
  if (pedido.modalidade === "retirada") {
    const local = atendimento.enderecoRetirada
      ? `\nRETIRADA EM: ${sanitize(atendimento.enderecoRetirada, 120)}`
      : "";
    return `MODALIDADE: Retirada${local}`;
  }

  const linhas = [`MODALIDADE: Entrega`];
  if (pedido.endereco) linhas.push(`ENDEREÇO: ${sanitize(pedido.endereco, 120)}`);
  if (pedido.bairro) linhas.push(`BAIRRO: ${sanitize(pedido.bairro, 60)}`);
  if (pedido.referencia) linhas.push(`REFERÊNCIA: ${sanitize(pedido.referencia, 90)}`);
  return linhas.join("\n");
}

export function montarMensagem(pedido: PedidoMontado): string {
  const p = calcularPrecos(pedido);
  const qtd = pedido.quantidade;

  const blocos: string[] = [
    `Olá! Gostaria de fazer um pedido na ${empresa.nome}.`,
    "",
    `CLIENTE: ${sanitize(pedido.cliente)}`,
    pedido.telefone ? `TELEFONE: ${sanitize(pedido.telefone, 20)}` : "",
    "",
    `TAMANHO: ${pedido.tamanho.capacidade}`,
    `BASE: ${pedido.base.nome}`,
    "",
    `ACOMPANHAMENTOS:\n${lista(pedido.acompanhamentos)}`,
    "",
    pedido.adicionais.length
      ? `ADICIONAIS:\n${lista(pedido.adicionais)}`
      : `ADICIONAIS: Nenhum`,
    "",
    `QUANTIDADE: ${qtd}`,
    "",
    blocoEndereco(pedido),
    "",
    `PREÇO DO COPO: R$ ${formatNumber(p.precoCopos)}`,
    p.valorAcompanhamentos > 0
      ? `ACOMPANHAMENTOS (extra): R$ ${formatNumber(p.valorAcompanhamentos)}`
      : "",
    p.valorAdicionais > 0
      ? `VALOR DOS ADICIONAIS: R$ ${formatNumber(p.valorAdicionais)}`
      : "",
    p.taxaEntrega > 0 ? `TAXA DE ENTREGA: R$ ${formatNumber(p.taxaEntrega)}` : "",
    `TOTAL: R$ ${formatNumber(p.total)}`,
    pedido.observacoes ? `\nOBSERVAÇÕES: ${sanitize(pedido.observacoes, 160)}` : "",
    "",
    `*Valores provisórios, sujeitos a confirmação.*`,
    `Aguardo a confirmação!`,
  ];

  return blocos.filter((l) => l !== "").join("\n").replace(/\n{3,}/g, "\n\n");
}

/** Mensagem simples para o botão "Pedir" de um produto do cardápio. */
export function montarMensagemProduto(nome: string, preco: number, detalhe?: string): string {
  const linhas = [
    `Olá! Gostaria de fazer um pedido na ${empresa.nome}.`,
    "",
    `PRODUTO: ${sanitize(nome, 80)}`,
    detalhe ? `DETALHES: ${sanitize(detalhe, 140)}` : "",
    `VALOR: R$ ${formatNumber(preco)}`,
    "",
    `Meu nome é: `,
    `Podem me informar a confirmação, por favor?`,
  ];
  return linhas.filter((l) => l !== "").join("\n");
}

/* -------------------------------- links ------------------------------- */

/** Monta o link wa.me com a mensagem codificada. */
export function linkWhatsApp(mensagem: string): string {
  const numero = empresa.whatsappNumero.replace(/\D/g, "");
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
}

/** Link do WhatsApp sem mensagem (botão flutuante / header). */
export function linkWhatsAppDireto(): string {
  const numero = empresa.whatsappNumero.replace(/\D/g, "");
  return `https://wa.me/${numero}`;
}

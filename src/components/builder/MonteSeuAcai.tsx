"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  User,
  Wand2,
  X,
} from "lucide-react";

import {
  acompanhamentos as ACOMPANHAMENTOS,
  adicionais as ADICIONAIS,
  bases as BASES,
  maxAcompanhamentos,
  tamanhos as TAMANHOS,
  type Ingrediente,
} from "@/config/builder";
import { atendimento } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AvisoProvisorio } from "@/components/ui/AvisoProvisorio";
import { IngredientIcon } from "@/components/illustrations/IngredientIcon";
import { formatPrice, formatNumber } from "@/lib/format";
import { cn } from "@/lib/cn";
import {
  calcularPrecos,
  isNomeValido,
  isTelefoneValido,
  linkWhatsApp,
  montarMensagem,
  sanitize,
  type Modalidade,
  type PedidoMontado,
} from "@/lib/whatsapp";

const ETAPAS = [
  { id: 1, nome: "Tamanho", icone: ShoppingBag },
  { id: 2, nome: "Base", icone: Wand2 },
  { id: 3, nome: "Acompanhamentos", icone: Plus },
  { id: 4, nome: "Adicionais", icone: Check },
  { id: 5, nome: "Seus dados", icone: User },
];

type Erros = Partial<Record<"nome" | "telefone" | "endereco" | "bairro", string>>;

export function MonteSeuAcai() {
  const reduzir = useReducedMotion();

  const [etapa, setEtapa] = useState(1);
  const [tamanhoId, setTamanhoId] = useState<string | null>(null);
  const [baseId, setBaseId] = useState<string | null>(null);
  const [acompIds, setAcompIds] = useState<string[]>([]);
  const [adicIds, setAdicIds] = useState<string[]>([]);
  const [quantidade, setQuantidade] = useState(1);

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [modalidade, setModalidade] = useState<Modalidade>("entrega");
  const [endereco, setEndereco] = useState("");
  const [bairro, setBairro] = useState("");
  const [referencia, setReferencia] = useState("");
  const [observacoes, setObservacoes] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [enviado, setEnviado] = useState(false);

  /* ------------------------------ seleção ------------------------------ */

  const toggle = (
    id: string,
    lista: string[],
    setter: (v: string[]) => void,
    limite?: number,
  ) => {
    if (lista.includes(id)) {
      setter(lista.filter((v) => v !== id));
      return;
    }
    if (limite && lista.length >= limite) return;
    setter([...lista, id]);
  };

  const tamanho = TAMANHOS.find((t) => t.id === tamanhoId) ?? null;
  const base = BASES.find((b) => b.id === baseId) ?? null;
  const acumps = ACOMPANHAMENTOS.filter((a) => acompIds.includes(a.id));
  const adics = ADICIONAIS.filter((a) => adicIds.includes(a.id));

  const pedido: PedidoMontado = useMemo(
    () => ({
      cliente: nome,
      telefone,
      tamanho: tamanho ?? TAMANHOS[0],
      base: base ?? BASES[0],
      acompanhamentos: acumps,
      adicionais: adics,
      quantidade,
      modalidade,
      endereco,
      bairro,
      referencia,
      observacoes,
    }),
    [nome, telefone, tamanho, base, acumps, adics, quantidade, modalidade, endereco, bairro, referencia, observacoes],
  );

  const precos = calcularPrecos(pedido);

  const alterarSelecao = (
    id: string,
    lista: string[],
    setter: (v: string[]) => void,
    limite?: number,
  ) => {
    toggle(id, lista, setter, limite);
    setEnviado(false);
  };

  /* ------------------------------ navegação ---------------------------- */

  const podeAvancar = () => {
    if (etapa === 1) return tamanhoId !== null;
    if (etapa === 2) return baseId !== null;
    return true;
  };

  const avancar = () => setEtapa((e) => Math.min(ETAPAS.length, e + 1));
  const voltar = () => setEtapa((e) => Math.max(1, e - 1));

  /* ------------------------------ validação --------------------------- */

  const validar = (): Erros => {
    const e: Erros = {};
    if (!isNomeValido(nome)) e.nome = "Informe seu nome (mínimo 2 letras).";
    if (!isTelefoneValido(telefone))
      e.telefone = "Informe um telefone válido com DDD.";
    if (modalidade === "entrega") {
      if (sanitize(endereco).length < 5) e.endereco = "Informe o endereço da entrega.";
      if (sanitize(bairro).length < 2) e.bairro = "Informe o bairro.";
    }
    return e;
  };

  const enviar = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validar();
    setErros(e);
    if (Object.keys(e).length > 0) {
      const primeiro = document.querySelector<HTMLElement>("[data-erro='true']");
      primeiro?.focus();
      return;
    }

    const url = linkWhatsApp(montarMensagem(pedido));
    window.open(url, "_blank", "noopener,noreferrer");
    setEnviado(true);
  };

  const limparTudo = () => {
    setTamanhoId(null);
    setBaseId(null);
    setAcompIds([]);
    setAdicIds([]);
    setQuantidade(1);
    setNome("");
    setTelefone("");
    setEndereco("");
    setBairro("");
    setReferencia("");
    setObservacoes("");
    setModalidade("entrega");
    setErros({});
    setEnviado(false);
    setEtapa(1);
  };

  /* ------------------------------- render ----------------------------- */

  const progresso = (etapa / ETAPAS.length) * 100;

  return (
    <section
      id="monte-seu-acai"
      className="relative isolate overflow-hidden bg-roxo-escuro py-16 sm:py-20 lg:py-24"
      aria-labelledby="titulo-montador"
    >
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(80% 60% at 10% 10%, #A0005B 0%, transparent 55%), radial-gradient(70% 70% at 90% 85%, #790044 0%, transparent 60%), linear-gradient(160deg, #350020 0%, #4A0529 55%, #790044 100%)",
        }}
      />
      <div className="textura-pontos absolute inset-0 -z-10 opacity-60" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          olho="Experiência interativa"
          titulo={<span id="titulo-montador">MONTE SEU AÇAÍ</span>}
          descricao="Você escolhe, combina e a gente prepara!"
          tom="claro"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1fr_360px] lg:gap-8 xl:grid-cols-[1fr_400px]">
          {/* ============================ PAINEL ============================ */}
          <div className="rounded-[2rem] border border-white/15 bg-white p-5 shadow-[0_30px_70px_-30px_rgba(0,0,0,.7)] sm:p-7">
            {/* Progresso */}
            <ol className="mb-6 flex flex-wrap items-center gap-x-2 gap-y-3">
              {ETAPAS.map((e) => {
                const ativa = e.id === etapa;
                const feita = e.id < etapa;
                const Icone = e.icone;
                return (
                  <li key={e.id} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => e.id <= etapa && setEtapa(e.id)}
                      disabled={e.id > etapa}
                      aria-current={ativa ? "step" : undefined}
                      className={cn(
                        "flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 text-xs font-bold transition sm:text-sm",
                        ativa && "bg-roxo text-white shadow-[0_8px_20px_-8px_rgba(121,0,68,.7)]",
                        feita && "bg-roxo/10 text-roxo hover:bg-roxo/20",
                        !ativa && !feita && "cursor-default bg-roxo/6 text-roxo/40",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-6 w-6 place-items-center rounded-full text-[11px]",
                          ativa
                            ? "bg-amarelo text-roxo-escuro"
                            : feita
                              ? "bg-roxo text-white"
                              : "bg-roxo/15 text-roxo/50",
                        )}
                      >
                        {feita ? <Check className="h-3.5 w-3.5" /> : e.id}
                      </span>
                      <span className="hidden sm:inline">{e.nome}</span>
                    </button>
                    {e.id < ETAPAS.length && (
                      <span className="hidden h-px w-3 bg-roxo/20 sm:block" aria-hidden />
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="h-1.5 w-full overflow-hidden rounded-full bg-roxo/10">
              <div className="barra-progresso h-full" style={{ width: `${progresso}%` }} />
            </div>

            {/* Conteúdo da etapa */}
            <div className="mt-7 min-h-[380px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={etapa}
                  initial={reduzir ? { opacity: 0 } : { opacity: 0, x: 26 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduzir ? { opacity: 0 } : { opacity: 0, x: -26 }}
                  transition={{ duration: 0.32, ease: [0.2, 0.8, 0.3, 1] }}
                >
                  {/* ---------------- ETAPA 1: TAMANHO ---------------- */}
                  {etapa === 1 && (
                    <div>
                      <CabecalhoEtapa numero={1} titulo="Escolha o tamanho" />
                      <div className="grid gap-4 sm:grid-cols-3">
                        {TAMANHOS.map((t) => {
                          const sel = t.id === tamanhoId;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setTamanhoId(t.id)}
                              aria-pressed={sel}
                              className={cn(
                                "card group relative overflow-hidden border-2 p-5 text-left",
                                sel ? "opcao-selecionada border-transparent" : "border-roxo/10 hover:border-roxo/35",
                              )}
                            >
                              {t.destaque && (
                                <span className="selo-badge absolute right-3 top-3 rounded-full bg-magenta px-2.5 py-1 text-[10px] font-bold uppercase text-white">
                                  Mais pedido
                                </span>
                              )}

                              <div className="mx-auto h-24 w-24">
                                <CupBadge escala={t.id === "700ml" ? 1 : t.id === "500ml" ? 0.85 : 0.7} />
                              </div>

                              <p className="mt-3 text-center font-display text-xl font-extrabold text-roxo-escuro">
                                {t.capacidade}
                              </p>
                              <p className="mt-1 text-center text-xs leading-snug text-roxo-escuro/65">
                                {t.descricao}
                              </p>
                              <p className="mt-3 text-center font-display text-2xl font-black text-roxo">
                                {formatPrice(t.preco)}
                              </p>

                              <span
                                className={cn(
                                  "mt-3 flex items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold uppercase transition",
                                  sel ? "bg-roxo text-white" : "bg-roxo/8 text-roxo/70",
                                )}
                              >
                                {sel ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" /> Selecionado
                                  </>
                                ) : (
                                  "Escolher"
                                )}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* ---------------- ETAPA 2: BASE ---------------- */}
                  {etapa === 2 && (
                    <div>
                      <CabecalhoEtapa numero={2} titulo="Escolha a base" />
                      <div className="grid gap-4 sm:grid-cols-2">
                        {BASES.map((b) => {
                          const sel = b.id === baseId;
                          return (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => setBaseId(b.id)}
                              aria-pressed={sel}
                              className={cn(
                                "card flex items-center gap-4 border-2 p-5 text-left",
                                sel ? "opcao-selecionada border-transparent" : "border-roxo/10 hover:border-roxo/35",
                              )}
                            >
                              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-roxo/8">
                                <IngredientIcon
                                  forma={b.id === "tradicional" ? "cup" : "banana"}
                                  cor={b.id === "tradicional" ? "#790044" : "#F5D33B"}
                                  className="h-14 w-14"
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block font-display text-lg font-extrabold text-roxo-escuro">
                                  {b.nome}
                                </span>
                                <span className="mt-1 block text-sm text-roxo-escuro/70">
                                  {b.descricao}
                                </span>
                                <span className="mt-2 block text-sm font-bold text-verde">
                                  Sem custo extra
                                </span>
                              </span>
                              <span
                                className={cn(
                                  "grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 transition",
                                  sel ? "border-roxo bg-roxo text-white" : "border-roxo/25",
                                )}
                              >
                                {sel && <Check className="h-4 w-4" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* ---------------- ETAPA 3: ACOMPANHAMENTOS ---------------- */}
                  {etapa === 3 && (
                    <div>
                      <CabecalhoEtapa
                        numero={3}
                        titulo="Escolha os acompanhamentos"
                        descricao={
                          maxAcompanhamentos > 0
                            ? `Selecione até ${maxAcompanhamentos} itens. Os marcados com "Grátis" não geram cobrança.`
                            : "Selecione os que quiser. Os marcados com “Grátis” não geram cobrança."
                        }
                      />
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                        {ACOMPANHAMENTOS.map((item) => (
                          <ChipIngrediente
                            key={item.id}
                            item={item}
                            selecionado={acompIds.includes(item.id)}
                            bloqueado={
                              maxAcompanhamentos > 0 &&
                              !acompIds.includes(item.id) &&
                              acompIds.length >= maxAcompanhamentos
                            }
                            aoClicar={() =>
                              alterarSelecao(item.id, acompIds, setAcompIds, maxAcompanhamentos)
                            }
                          />
                        ))}
                      </div>
                      {maxAcompanhamentos > 0 && (
                        <p className="mt-4 text-sm font-semibold text-roxo/70">
                          {acompIds.length}/{maxAcompanhamentos} selecionados
                        </p>
                      )}
                    </div>
                  )}

                  {/* ---------------- ETAPA 4: ADICIONAIS ---------------- */}
                  {etapa === 4 && (
                    <div>
                      <CabecalhoEtapa
                        numero={4}
                        titulo="Escolha os adicionais"
                        descricao="Toques especiais com cobrança adicional — todos opcionais."
                      />
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
                        {ADICIONAIS.map((item) => (
                          <ChipIngrediente
                            key={item.id}
                            item={item}
                            selecionado={adicIds.includes(item.id)}
                            aoClicar={() => alterarSelecao(item.id, adicIds, setAdicIds)}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ---------------- ETAPA 5: DADOS ---------------- */}
                  {etapa === 5 && (
                    <form id="form-pedido" onSubmit={enviar} noValidate>
                      <CabecalhoEtapa
                        numero={5}
                        titulo="Seus dados"
                        descricao="Preencha para montarmos a mensagem do seu pedido."
                      />

                      {/* Modalidade */}
                      <fieldset className="mb-5">
                        <legend className="mb-3 text-sm font-bold text-roxo-escuro">
                          Modalidade de atendimento
                        </legend>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <TipoBotao
                            ativo={modalidade === "entrega"}
                            onClick={() => {
                              setModalidade("entrega");
                              setErros({});
                            }}
                            icone={<ShoppingBag className="h-5 w-5" />}
                            titulo="Entrega"
                            subtitulo="Receba em casa"
                            desabilitado={!atendimento.entrega}
                          />
                          <TipoBotao
                            ativo={modalidade === "retirada"}
                            onClick={() => {
                              setModalidade("retirada");
                              setErros({});
                            }}
                            icone={<Store className="h-5 w-5" />}
                            titulo="Retirada"
                            subtitulo="Busque no balcão"
                            desabilitado={!atendimento.retirada}
                          />
                        </div>
                      </fieldset>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <Campo
                          id="nome"
                          rotulo="Seu nome *"
                          valor={nome}
                          onChange={setNome}
                          placeholder="Ex.: Maria"
                          erro={erros.nome}
                        />
                        <Campo
                          id="telefone"
                          rotulo="Telefone / WhatsApp *"
                          valor={telefone}
                          onChange={setTelefone}
                          placeholder="Ex.: 98 99999-9999"
                          erro={erros.telefone}
                          tipo="tel"
                        />
                      </div>

                      <AnimatePresence initial={false}>
                        {modalidade === "entrega" && (
                          <motion.div
                            initial={reduzir ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            animate={reduzir ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                            exit={reduzir ? { opacity: 0 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.3, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="grid gap-4 pt-4 sm:grid-cols-2">
                              <div className="sm:col-span-2">
                                <Campo
                                  id="endereco"
                                  rotulo="Endereço completo *"
                                  valor={endereco}
                                  onChange={setEndereco}
                                  placeholder="Rua, número, complemento"
                                  erro={erros.endereco}
                                />
                              </div>
                              <Campo
                                id="bairro"
                                rotulo="Bairro *"
                                valor={bairro}
                                onChange={setBairro}
                                placeholder="Ex.: Centro"
                                erro={erros.bairro}
                              />
                              <Campo
                                id="referencia"
                                rotulo="Ponto de referência"
                                valor={referencia}
                                onChange={setReferencia}
                                placeholder="Ex.: próximo à praça"
                              />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {modalidade === "retirada" && (
                        <div className="mt-4 rounded-2xl border border-verde/30 bg-verde/8 p-4 text-sm text-roxo-escuro/80">
                          <p className="font-bold text-verde">Retirada no local</p>
                          {atendimento.enderecoRetirada ? (
                            <p className="mt-1">
                              Local de retirada: <strong>{atendimento.enderecoRetirada}</strong>
                            </p>
                          ) : (
                            <p className="mt-1">
                              O endereço da retirada será informado após a confirmação do pedido
                              com a nossa equipe.
                            </p>
                          )}
                        </div>
                      )}

                      <div className="mt-4">
                        <label
                          htmlFor="observacoes"
                          className="mb-1.5 block text-sm font-bold text-roxo-escuro"
                        >
                          Observações
                        </label>
                        <textarea
                          id="observacoes"
                          value={observacoes}
                          onChange={(e) => setObservacoes(e.target.value)}
                          rows={3}
                          maxLength={240}
                          placeholder="Ex.: sem açúcar, entregar na portaria…"
                          className="w-full resize-none rounded-2xl border-2 border-roxo/12 bg-roxo-suave/50 px-4 py-3 text-sm text-roxo-escuro outline-none transition placeholder:text-roxo-escuro/40 focus:border-roxo focus:bg-white"
                        />
                      </div>

                      <p className="mt-4 rounded-2xl bg-amarelo/15 px-4 py-3 text-xs leading-relaxed text-roxo-escuro/75">
                        Ao enviar, abriremos o WhatsApp com a mensagem pronta. O pedido{" "}
                        <strong>só é confirmado após a resposta da nossa equipe</strong> — nada é
                        confirmado automaticamente.
                      </p>

                      {enviado && (
                        <div
                          role="status"
                          className="mt-4 flex items-start gap-3 rounded-2xl border border-verde/40 bg-verde/10 p-4 text-sm text-roxo-escuro"
                        >
                          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-verde" aria-hidden />
                          <span>
                            O WhatsApp foi aberto com o seu pedido. <strong>Etapa final:</strong>{" "}
                            envie a mensagem e aguarde a confirmação da nossa equipe.
                          </span>
                        </div>
                      )}
                    </form>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navegação */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-roxo/10 pt-5">
              <button
                type="button"
                onClick={voltar}
                disabled={etapa === 1}
                className="inline-flex items-center gap-2 rounded-full border-2 border-roxo/20 px-5 py-3 text-sm font-bold text-roxo transition hover:border-roxo hover:bg-roxo/5 disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Voltar
              </button>

              {etapa < ETAPAS.length ? (
                <button
                  type="button"
                  onClick={avancar}
                  disabled={!podeAvancar()}
                  className="btn-roxo inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-extrabold uppercase tracking-wide disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none"
                >
                  {etapa === 4 ? "Ir para os dados" : "Continuar"}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              ) : (
                <button
                  type="submit"
                  form="form-pedido"
                  className="btn-amarelo inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-extrabold uppercase tracking-wide"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  Enviar pelo WhatsApp
                </button>
              )}
            </div>
          </div>

          {/* ============================ RESUMO ============================ */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[2rem] border border-amarelo/40 bg-gradient-to-b from-white to-rosa-claro p-5 shadow-[0_30px_70px_-30px_rgba(0,0,0,.7)] sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-display text-lg font-extrabold text-roxo-escuro">
                  <Wand2 className="h-5 w-5 text-magenta" aria-hidden />
                  Resumo do pedido
                </h3>
                <button
                  type="button"
                  onClick={limparTudo}
                  className="inline-flex items-center gap-1 rounded-full border border-roxo/20 px-3 py-1.5 text-xs font-bold text-roxo/70 transition hover:border-roxo hover:text-roxo"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden />
                  Limpar
                </button>
              </div>

              <dl className="mt-5 space-y-3 text-sm">
                <LinhaResumo rotulo="Tamanho" valor={tamanho ? tamanho.capacidade : "Não escolhido"} />
                <LinhaResumo rotulo="Base" valor={base ? base.nome : "Não escolhida"} />

                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-roxo-escuro/55">
                    Acompanhamentos
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {acumps.length === 0 && (
                      <span className="text-sm text-roxo-escuro/50">Nenhum selecionado</span>
                    )}
                    {acumps.map((a) => (
                      <ItemResumo
                        key={a.id}
                        ingrediente={a}
                        aoRemover={() => alterarSelecao(a.id, acompIds, setAcompIds)}
                      />
                    ))}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-bold uppercase tracking-wide text-roxo-escuro/55">
                    Adicionais
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1.5">
                    {adics.length === 0 && (
                      <span className="text-sm text-roxo-escuro/50">Nenhum selecionado</span>
                    )}
                    {adics.map((a) => (
                      <ItemResumo
                        key={a.id}
                        ingrediente={a}
                        aoRemover={() => alterarSelecao(a.id, adicIds, setAdicIds)}
                      />
                    ))}
                  </dd>
                </div>

                <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-sm">
                  <dt className="font-bold text-roxo-escuro">Quantidade</dt>
                  <dd className="flex items-center gap-3">
                    <button
                      type="button"
                      aria-label="Diminuir quantidade"
                      onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
                      className="grid h-8 w-8 place-items-center rounded-full border-2 border-roxo/20 text-roxo transition hover:border-roxo hover:bg-roxo hover:text-white disabled:opacity-30"
                      disabled={quantidade <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="w-6 text-center font-display text-lg font-black text-roxo-escuro">
                      {quantidade}
                    </span>
                    <button
                      type="button"
                      aria-label="Aumentar quantidade"
                      onClick={() => setQuantidade((q) => Math.min(99, q + 1))}
                      className="grid h-8 w-8 place-items-center rounded-full border-2 border-roxo/20 text-roxo transition hover:border-roxo hover:bg-roxo hover:text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </dd>
                </div>
              </dl>

              {/* Valores */}
              {!tamanho || !base ? (
                <div className="mt-4 rounded-2xl border-2 border-dashed border-roxo/20 bg-white/60 p-5 text-center text-sm text-roxo-escuro/60">
                  Escolha o <strong>tamanho</strong> e a <strong>base</strong> para ver os valores
                  calculados automaticamente.
                </div>
              ) : (
                <div className="mt-4 space-y-2 rounded-2xl bg-roxo-escuro p-4 text-sm text-white">
                  <ValorLinha
                    rotulo={`Preço do copo${quantidade > 1 ? ` (${quantidade}x)` : ""}`}
                    valor={precos.precoCopos}
                  />
                  {precos.valorAcompanhamentos > 0 && (
                    <ValorLinha
                      rotulo="Acompanhamentos (extra)"
                      valor={precos.valorAcompanhamentos}
                    />
                  )}
                  {precos.valorAdicionais > 0 && (
                    <ValorLinha rotulo="Valor dos adicionais" valor={precos.valorAdicionais} />
                  )}
                  {precos.taxaEntrega > 0 && (
                    <ValorLinha rotulo="Taxa de entrega" valor={precos.taxaEntrega} />
                  )}
                  <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3">
                    <span className="font-bold uppercase tracking-wide text-amarelo">Total</span>
                    <span className="font-display text-2xl font-black text-amarelo">
                      {formatPrice(precos.total)}
                    </span>
                  </div>
                </div>
              )}

              <p className="mt-3 text-center text-[11px] leading-snug text-roxo-escuro/60">
                Cálculo atualizado automaticamente. Ingredientes gratuitos não geram cobrança.
              </p>
            </div>
          </aside>
        </div>

        <AvisoProvisorio className="mt-10" />
      </div>
    </section>
  );
}

/* ==================================================================
   SUBCOMPONENTES
   ================================================================== */

function CabecalhoEtapa({
  numero,
  titulo,
  descricao,
}: {
  numero: number;
  titulo: string;
  descricao?: string;
}) {
  return (
    <header className="mb-5">
      <p className="selo-badge mb-1.5 text-xs font-bold uppercase tracking-widest text-magenta">
        Etapa {numero} de 5
      </p>
      <h3 className="text-2xl font-extrabold text-roxo-escuro sm:text-3xl">{titulo}</h3>
      {descricao && <p className="mt-2 text-sm text-roxo-escuro/70">{descricao}</p>}
    </header>
  );
}

function CupBadge({ escala = 1 }: { escala?: number }) {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" aria-hidden>
      <g transform={`translate(50 50) scale(${escala})`}>
        <path
          d="M-30 -22 C-32 -34 -22 -42 -13 -37 C-9 -48 10 -51 17 -41 C27 -47 35 -36 30 -22 Z"
          fill="#8E1160"
        />
        <path d="M-30 -22 L30 -22 L23 30 Q22 36 16 36 L-16 36 Q-22 36 -23 30 Z" fill="#790044" />
        <path d="M-30 -22 L30 -22 L28.6 -16 L-28.6 -16 Z" fill="#FFFFFF" opacity=".5" />
        <circle cx="0" cy="-44" r="7" fill="#F5E500" />
        <path d="M-20 -12 L-12 -12 L-16 30 L-24 30 Z" fill="#FFFFFF" opacity=".3" />
      </g>
    </svg>
  );
}

function ChipIngrediente({
  item,
  selecionado,
  bloqueado,
  aoClicar,
}: {
  item: Ingrediente;
  selecionado: boolean;
  bloqueado?: boolean;
  aoClicar: () => void;
}) {
  const gratis = item.preco <= 0;

  return (
    <button
      type="button"
      onClick={aoClicar}
      disabled={bloqueado}
      aria-pressed={selecionado}
      title={bloqueado ? "Limite de acompanhamentos atingido" : item.nome}
      className={cn(
        "card group relative flex flex-col items-center gap-2 border-2 p-3 text-center transition",
        selecionado
          ? "opcao-selecionada border-transparent"
          : "border-roxo/10 hover:border-roxo/35",
        bloqueado && "cursor-not-allowed opacity-40",
      )}
    >
      {selecionado && (
        <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-roxo text-white shadow-md">
          <Check className="h-4 w-4" />
        </span>
      )}

      <IngredientIcon forma={item.forma} cor={item.cor} className="h-14 w-14" />

      <span className="text-sm font-bold leading-tight text-roxo-escuro">{item.nome}</span>

      <span
        className={cn(
          "rounded-full px-2.5 py-1 text-[11px] font-extrabold",
          gratis
            ? "bg-verde/12 text-verde"
            : "bg-amarelo/25 text-roxo-escuro",
        )}
      >
        {gratis ? "Grátis" : `+ ${formatPrice(item.preco)}`}
      </span>
    </button>
  );
}

function LinhaResumo({ rotulo, valor }: { rotulo: string; valor: string }) {
  const pendente = valor.startsWith("Não");
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="text-xs font-bold uppercase tracking-wide text-roxo-escuro/55">{rotulo}</dt>
      <dd className={cn("text-right font-semibold", pendente ? "text-roxo-escuro/45" : "text-roxo-escuro")}>
        {valor}
      </dd>
    </div>
  );
}

function ItemResumo({
  ingrediente,
  aoRemover,
}: {
  ingrediente: Ingrediente;
  aoRemover: () => void;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-roxo/15 bg-white py-1 pl-2 pr-1 text-xs font-semibold text-roxo-escuro shadow-sm">
      {ingrediente.nome}
      {ingrediente.preco > 0 && (
        <span className="text-magenta">+{formatNumber(ingrediente.preco)}</span>
      )}
      <button
        type="button"
        onClick={aoRemover}
        aria-label={`Remover ${ingrediente.nome}`}
        className="grid h-5 w-5 place-items-center rounded-full bg-roxo/10 text-roxo transition hover:bg-roxo hover:text-white"
      >
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

function ValorLinha({ rotulo, valor }: { rotulo: string; valor: number }) {
  return (
    <div className="flex items-center justify-between gap-3 text-white/85">
      <span>{rotulo}</span>
      <span className="font-semibold tabular-nums">{formatPrice(valor)}</span>
    </div>
  );
}

function TipoBotao({
  ativo,
  onClick,
  icone,
  titulo,
  subtitulo,
  desabilitado,
}: {
  ativo: boolean;
  onClick: () => void;
  icone: React.ReactNode;
  titulo: string;
  subtitulo: string;
  desabilitado?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={desabilitado}
      aria-pressed={ativo}
      className={cn(
        "flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition",
        ativo
          ? "opcao-selecionada border-transparent"
          : "border-roxo/12 hover:border-roxo/35",
        desabilitado && "cursor-not-allowed opacity-40",
      )}
    >
      <span
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-xl transition",
          ativo ? "bg-roxo text-white" : "bg-roxo/10 text-roxo",
        )}
      >
        {icone}
      </span>
      <span>
        <span className="block font-bold text-roxo-escuro">{titulo}</span>
        <span className="block text-xs text-roxo-escuro/60">{subtitulo}</span>
      </span>
    </button>
  );
}

function Campo({
  id,
  rotulo,
  valor,
  onChange,
  placeholder,
  erro,
  tipo = "text",
}: {
  id: string;
  rotulo: string;
  valor: string;
  onChange: (v: string) => void;
  placeholder?: string;
  erro?: string;
  tipo?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-bold text-roxo-escuro">
        {rotulo}
      </label>
      <input
        id={id}
        name={id}
        type={tipo}
        value={valor}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        data-erro={erro ? "true" : undefined}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? `${id}-erro` : undefined}
        maxLength={tipo === "tel" ? 16 : 120}
        autoComplete={
          id === "nome" ? "name" : id === "telefone" ? "tel" : id === "bairro" ? "address-level3" : "street-address"
        }
        className={cn(
          "w-full rounded-2xl border-2 bg-roxo-suave/50 px-4 py-3 text-sm text-roxo-escuro outline-none transition placeholder:text-roxo-escuro/40 focus:bg-white",
          erro ? "border-red-500/70" : "border-roxo/12 focus:border-roxo",
        )}
      />
      {erro && (
        <p id={`${id}-erro`} role="alert" className="mt-1.5 text-xs font-semibold text-red-600">
          {erro}
        </p>
      )}
    </div>
  );
}

"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { MessageCircle, Wand2, Star, Sparkles, ArrowDown } from "lucide-react";
import { ProductImage } from "@/components/ui/ProductImage";
import { empresa, VALORES_PROVISORIOS } from "@/config/site";
import { linkWhatsAppDireto } from "@/lib/whatsapp";

const SOBREPOS = [
  { rotulo: "Tamanho", valor: "300 · 500 · 700 ml" },
  { rotulo: "Do seu jeito", valor: "12 acompanhamentos" },
  { rotulo: "Pedido", valor: "Direto no WhatsApp" },
];

export function Hero() {
  const reduzir = useReducedMotion();
  const { scrollY } = useScroll();
  const yParallax = useTransform(scrollY, [0, 600], [0, reduzir ? 0 : 70]);

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-roxo-escuro pt-[72px]"
      aria-labelledby="titulo-hero"
    >
      {/* Fundo em gradiente roxo + magenta */}
      <div
        className="absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(90% 70% at 15% 20%, #A0005B 0%, transparent 55%), radial-gradient(80% 80% at 85% 75%, #790044 0%, transparent 60%), linear-gradient(155deg, #350020 0%, #5C0735 45%, #790044 100%)",
        }}
      />
      <div className="textura-pontos absolute inset-0 -z-10 opacity-70" aria-hidden />

      {/* Orbes decorativos */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <motion.div
          animate={reduzir ? {} : { y: [0, -24, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-magenta/35 blur-3xl"
        />
        <motion.div
          animate={reduzir ? {} : { y: [0, 28, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-amarelo/15 blur-3xl"
        />
        <motion.div
          animate={reduzir ? {} : { rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute right-[12%] top-[18%] h-40 w-40 rounded-full border border-dashed border-amarelo/25"
        />
        <Sparkles className="absolute left-[8%] bottom-[22%] h-7 w-7 text-amarelo/60" />
        <Sparkles className="absolute right-[26%] top-[30%] h-5 w-5 text-white/50" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:px-8 lg:pb-24 lg:pt-16">
        {/* ---------------- Texto ---------------- */}
        <div className="relative z-10 text-center lg:text-left">
          <motion.div
            initial={reduzir ? {} : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex justify-center lg:justify-start"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-amarelo/40 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-amarelo backdrop-blur-sm sm:text-sm">
              <Star className="h-4 w-4 fill-amarelo" aria-hidden />
              {empresa.slogan}
            </span>
          </motion.div>

          <motion.h1
            id="titulo-hero"
            initial={reduzir ? {} : { opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.2, 0.8, 0.3, 1] }}
            className="text-[2.6rem] font-black leading-[0.95] text-white sm:text-6xl lg:text-[4.4rem]"
          >
            JÁ TOMOU SEU
            <br />
            <span className="texto-dourado">AÇAÍ HOJE?</span>
          </motion.h1>

          <motion.p
            initial={reduzir ? {} : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg lg:mx-0"
          >
            Seu momento mais gostoso começa aqui! Escolha seu favorito, monte do seu jeito e
            aproveite.
          </motion.p>

          <motion.div
            initial={reduzir ? {} : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:justify-start"
          >
            <a
              href="#monte-seu-acai"
              className="btn-amarelo group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-extrabold uppercase tracking-wide sm:text-lg"
            >
              <Wand2 className="h-5 w-5 transition-transform group-hover:rotate-12" aria-hidden />
              Montar meu açaí
            </a>

            <a
              href={linkWhatsAppDireto()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost group inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-extrabold uppercase tracking-wide sm:text-lg"
            >
              <MessageCircle
                className="h-5 w-5 transition-transform group-hover:scale-115"
                aria-hidden
              />
              Pedir agora
            </a>
          </motion.div>

          <motion.dl
            initial={reduzir ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-white/15 pt-6 text-left lg:mx-0"
          >
            {SOBREPOS.map((s) => (
              <div key={s.rotulo}>
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-white/55">
                  {s.rotulo}
                </dt>
                <dd className="mt-1 text-xs font-bold text-amarelo sm:text-sm">{s.valor}</dd>
              </div>
            ))}
          </motion.dl>

          {VALORES_PROVISORIOS && (
            <motion.p
              initial={reduzir ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-5 text-xs text-white/50"
            >
              Valores exibidos são provisórios e ainda serão confirmados pela {empresa.nome}.
            </motion.p>
          )}
        </div>

        {/* ---------------- Ilustração ---------------- */}
        <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <motion.div
            style={{ y: yParallax }}
            initial={reduzir ? {} : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.8, 0.3, 1] }}
            className="relative"
          >
            <div
              className="absolute -inset-6 rounded-[3rem] opacity-70 blur-2xl"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, rgba(245,229,0,.35), transparent 60%), radial-gradient(circle at 75% 70%, rgba(160,0,91,.75), transparent 65%)",
              }}
              aria-hidden
            />

            <div className="relative overflow-hidden rounded-[2.5rem] border border-white/20 shadow-[0_40px_90px_-30px_rgba(0,0,0,.75)]">
              <div className="aspect-square">
                <ProductImage
                  src="/produtos/hero-acai.jpg"
                  alt="Copo de açaí com frutas e granola, visto de cima"
                  variant="hero"
                  className="h-full w-full"
                  sizes="(max-width: 1024px) 90vw, 44vw"
                  priority
                />
              </div>
            </div>

            {/* Cartões flutuantes */}
            <motion.div
              animate={reduzir ? {} : { y: [0, -14, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-6 rounded-2xl bg-white/95 px-4 py-3 shadow-pop backdrop-blur sm:-left-8"
            >
              <p className="selo-badge text-[11px] font-semibold uppercase tracking-wider text-magenta">
                Monte do seu jeito
              </p>
              <p className="font-display text-sm font-extrabold text-roxo-escuro">
                12 acompanhamentos
              </p>
            </motion.div>

            <motion.div
              animate={reduzir ? {} : { y: [0, 16, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute -right-3 bottom-8 rounded-2xl bg-amarelo px-4 py-3 shadow-[0_18px_36px_-14px_rgba(245,229,0,.8)] sm:-right-6"
            >
              <p className="font-display text-sm font-extrabold leading-tight text-roxo-escuro">
                Seu açaí,
                <br />
                do seu jeito!
              </p>
            </motion.div>

            <motion.div
              animate={reduzir ? {} : { rotate: 360 }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-7 left-1/2 grid h-16 w-16 -translate-x-1/2 place-items-center rounded-full border-2 border-dashed border-amarelo/50 text-amarelo"
            >
              <Sparkles className="h-7 w-7" aria-hidden />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Onda inferior */}
      <div className="relative">
        <svg
          viewBox="0 0 1440 120"
          className="block h-16 w-full sm:h-24"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0,64 C240,120 480,0 720,32 C960,64 1200,128 1440,72 L1440,120 L0,120 Z"
            fill="#FFFDFB"
          />
        </svg>

        <a
          href="#combos"
          className="absolute bottom-1 left-1/2 hidden -translate-x-1/2 animate-bob rounded-full bg-white/10 p-2.5 text-white backdrop-blur transition hover:bg-white/25 sm:block"
          aria-label="Rolar para a seção de combos"
        >
          <ArrowDown className="h-5 w-5" aria-hidden />
        </a>
      </div>
    </section>
  );
}

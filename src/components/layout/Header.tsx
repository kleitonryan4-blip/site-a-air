"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { navegacao, empresa } from "@/config/site";
import { linkWhatsAppDireto } from "@/lib/whatsapp";
import { cn } from "@/lib/cn";

export function Header() {
  const [rolado, setRolado] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);
  const reduzir = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setRolado(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava a rolagem do corpo com o menu aberto
  useEffect(() => {
    document.body.style.overflow = menuAberto ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuAberto]);

  // Fecha com a tecla ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const fechar = () => setMenuAberto(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        rolado
          ? "bg-roxo-escuro/95 shadow-[0_10px_30px_-12px_rgba(0,0,0,.55)] backdrop-blur-xl"
          : "bg-gradient-to-b from-roxo-escuro/85 to-transparent",
      )}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Sem aria-label: o texto visível do <Logo> já é o nome acessível
            (um aria-label diferente do texto visível aciona o axe/Lighthouse). */}
        <a href="#inicio" onClick={fechar} className="shrink-0">
          <Logo variante="claro" largura={168} />
        </a>

        {/* Navegação desktop */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {navegacao.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative rounded-full px-3.5 py-2 text-sm font-semibold text-white/85 transition-colors duration-200 hover:text-amarelo after:absolute after:bottom-1 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-amarelo after:transition-all after:duration-300 hover:after:w-[calc(100%-1.75rem)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={linkWhatsAppDireto()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-amarelo hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold uppercase tracking-wide sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4" aria-hidden />
            Fazer pedido
          </a>

          <button
            type="button"
            onClick={() => setMenuAberto((v) => !v)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            aria-controls="menu-mobile"
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/25 bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
          >
            <span className="relative block h-5 w-5">
              <motion.span
                animate={menuAberto ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                transition={reduzir ? { duration: 0 } : { duration: 0.3 }}
                className="absolute left-0 top-0 h-[2.5px] w-5 rounded-full bg-amarelo"
              />
              <motion.span
                animate={menuAberto ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                transition={reduzir ? { duration: 0 } : { duration: 0.2 }}
                className="absolute left-0 top-[8.5px] h-[2.5px] w-5 rounded-full bg-amarelo"
              />
              <motion.span
                animate={menuAberto ? { rotate: -45, y: 8 } : { rotate: 0, y: 0 }}
                transition={reduzir ? { duration: 0 } : { duration: 0.3 }}
                className="absolute left-0 top-[17px] h-[2.5px] w-5 rounded-full bg-amarelo"
              />
            </span>
          </button>
        </div>
      </div>

      {/* Divisor dourado */}
      <div
        className={cn(
          "h-px w-full origin-left bg-gradient-to-r from-transparent via-amarelo/60 to-transparent transition-opacity duration-300",
          rolado ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Menu mobile */}
      <AnimatePresence>
        {menuAberto && (
          <motion.div
            id="menu-mobile"
            initial={reduzir ? { opacity: 1 } : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduzir ? { opacity: 0 } : { opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.2, 0.8, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-roxo-escuro/98 backdrop-blur-xl lg:hidden"
          >
            <nav
              className="mx-auto flex max-h-[calc(100dvh-72px)] flex-col gap-1 overflow-y-auto px-4 py-5 sm:px-6"
              aria-label="Navegação mobile"
            >
              {navegacao.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={fechar}
                  initial={reduzir ? { opacity: 1 } : { opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduzir ? 0 : 0.05 + i * 0.05, duration: 0.3 }}
                  className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-white/10 hover:text-amarelo"
                >
                  {item.label}
                  <span className="text-amarelo" aria-hidden>
                    →
                  </span>
                </motion.a>
              ))}

              <motion.a
                href={linkWhatsAppDireto()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={fechar}
                initial={reduzir ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduzir ? 0 : 0.35, duration: 0.3 }}
                className="btn-amarelo mt-3 flex items-center justify-center gap-2 rounded-full px-6 py-4 text-base font-extrabold uppercase tracking-wide"
              >
                <MessageCircle className="h-5 w-5" aria-hidden />
                Fazer pedido
              </motion.a>

              <p className="mt-2 text-center text-xs text-white/50">
                Atendimento: {empresa.whatsappExibicao}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

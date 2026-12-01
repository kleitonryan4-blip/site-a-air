"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { linkWhatsAppDireto } from "@/lib/whatsapp";
import { empresa } from "@/config/site";

/**
 * Botão flutuante de WhatsApp — presente em todas as páginas.
 * Aparece com uma animação suave depois que o usuário rola.
 */
export function FloatingWhatsApp() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisivel(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={linkWhatsAppDireto()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Pedir agora pelo WhatsApp — ${empresa.whatsappExibicao}`}
      title={`Falar no WhatsApp — ${empresa.whatsappExibicao}`}
      className={`group fixed bottom-5 right-4 z-50 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pl-3 pr-4 font-bold text-white shadow-[0_14px_34px_-10px_rgba(37,211,102,.75)] transition-all duration-500 hover:pr-5 sm:bottom-7 sm:right-6 ${
        visivel
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-24 opacity-0"
      }`}
    >
      <span className="relative grid h-10 w-10 place-items-center rounded-full bg-white/20">
        <span className="absolute inset-0 animate-ping rounded-full bg-white/40" />
        <MessageCircle className="relative h-6 w-6" strokeWidth={2.4} aria-hidden />
      </span>
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm uppercase tracking-wide transition-all duration-500 group-hover:max-w-[10rem] sm:group-hover:max-w-[14rem]">
        Pedir agora
      </span>
    </a>
  );
}

import Link from "next/link";

export default function NaoEncontrada() {
  return (
    <div className="grid min-h-[70vh] place-items-center bg-roxo-escuro px-4 pt-32 text-center">
      <div>
        <p className="font-display text-[6rem] font-black leading-none texto-dourado">404</p>
        <h1 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
          Ops, essa página não existe
        </h1>
        <p className="mt-3 text-white/70">
          Mas o seu açaí está bem ali — é só voltar para o início.
        </p>
        <Link
          href="/"
          className="btn-amarelo mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 font-extrabold uppercase tracking-wide"
        >
          Voltar ao início
        </Link>
      </div>
    </div>
  );
}

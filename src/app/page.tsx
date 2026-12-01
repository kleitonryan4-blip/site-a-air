import { Hero } from "@/components/sections/Hero";
import { Combos } from "@/components/sections/Combos";
import { MonteSeuAcai } from "@/components/builder/MonteSeuAcai";
import { Cardapio } from "@/components/sections/Cardapio";
import { Galeria } from "@/components/sections/Galeria";
import { Sobre } from "@/components/sections/Sobre";
import { Contato } from "@/components/sections/Contato";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Combos />
      <MonteSeuAcai />
      <Cardapio />
      <Galeria />
      <Sobre />
      <Contato />
    </>
  );
}

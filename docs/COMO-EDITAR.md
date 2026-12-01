# 📘 COMO EDITAR O SITE — LAYS AÇAÍTERIA

> **Regra de ouro:** nenhum dado comercial está espalhado pelo código.
> Tudo fica em `src/config/`. Altere só ali, o site inteiro se atualiza sozinho.

---

## 📁 Onde fica cada coisa

| O que você quer mudar | Arquivo |
|---|---|
| Nome, WhatsApp, Instagram, endereço, horário | `src/config/site.ts` |
| Preços do montador, tamanhos, bases, ingredientes | `src/config/builder.ts` |
| Produtos do cardápio, combos, filtros, galeria | `src/config/catalog.ts` |
| Textos institucionais (sobre nós, valores da marca) | `src/config/site.ts` |
| Fotos dos produtos | `public/produtos/` + `src/config/catalog.ts` |
| Logo | `src/components/brand/Logo.tsx` |
| Cores da marca | `src/app/globals.css` (bloco `@theme`) |
| Títulos/SEO e link do site | `src/config/site.ts` (função `seo`, campo `dominio`) |

---

## 1️⃣ Alterar preços

Abra `src/config/builder.ts`.

```ts
export const tamanhos: Tamanho[] = [
  { id: "300ml", nome: "300 ml", preco: 12, ... },  // ← troque 12
  { id: "500ml", nome: "500 ml", preco: 17, ... },
  { id: "700ml", nome: "700 ml", preco: 22, ... },
];
```

- O valor é em **reais** (ex.: `17.5` = R$ 17,50).
- **Ingrediente grátis:** `preco: 0`. O site mostra "Grátis" e **não cobra nada**.
- **Ingrediente pago:** coloque o valor, ele é multiplicado pela quantidade.
- Combos: altere `preco` em `src/config/catalog.ts` (lista `combos`).
- Produtos do cardápio: altere `preco` em `src/config/catalog.ts` (lista `produtos`).

### Deixar de exibir o aviso de "valores provisórios"

Em `src/config/site.ts`:

```ts
export const VALORES_PROVISORIOS = false;  // some com todos os avisos
```

---

## 2️⃣ Alterar ou adicionar produtos

Em `src/config/catalog.ts`, lista `produtos`:

```ts
{
  id: "meu-produto",              // id único, sem acento
  nome: "Açaí cremoso 300 ml",
  descricao: "Descrição que aparece no card.",
  preco: 12,
  categoria: "copos",             // copos | combos | acompanhamentos | adicionais | especiais
  imagem: null,                   // ver seção 3
  ilustracao: "copo-300",         // estilo visual enquanto não há foto
  selo: "Novidade",               // opcional
  precoApartir: false,            // true mostra "a partir de"
  disponivel: true,               // false oculta sem apagar
}
```

- **Para remover um produto:** `disponivel: false`.
- **Para criar uma nova categoria:** adicione na lista `categorias` e use o id dela.

### Adicionar um combo

Na lista `combos` do mesmo arquivo:

```ts
{
  id: "combo-novo",
  nome: "Combo Escolhido",
  descricao: "...",
  composicao: ["1 copo de 500 ml", "Granola", "Morango"],  // vira a lista com ✅
  preco: 29,
  imagem: null,
  ilustracao: "combo-especial",
  porcao: "1 porção",
  selo: "Novo",                   // opcional
  disponivel: true,
}
```

---

## 3️⃣ Trocar as fotos dos produtos

Hoje o site está com fotos em `/public/produtos/` — uma mistura de **fotos
reais de açaí** (licença livre — Pexels, uso comercial permitido) e imagens
demonstrativas do pacote enviado pelo cliente:

```
hero-acai.jpg            → foto do topo (Hero) — foto real de açaí
combo-tradicional.jpg    → combo tradicional + galeria — foto real de açaí
g-servindo.jpg           → galeria — foto real de açaí sendo servido
copo-300/500/700.jpg     → copos do cardápio (imagem ilustrativa)
acai-banana.jpg          → Açaí com banana + galeria
combo-especial/familia/
tropical.jpg             → os demais combos (imagem ilustrativa)
g-granola/g-leite.jpg    → galeria
sobre-acai.jpg           → seção Sobre nós
especial-*.jpg           → apenas a galeria (cards Especiais usam ilustração)
```

> **Nota:** os 3 cards da seção **Especiais** estão com `imagem: null` e usam
> a ilustração vetorial, a pedido do cliente. Para usar foto neles, preencha o
> campo `imagem` do item em `src/config/catalog.ts`.

**Para trocar uma foto:** substitua o arquivo com o **mesmo nome** (ou coloque
um novo e atualize o campo `imagem` em `src/config/catalog.ts`).

**Para voltar à ilustração de um item:** coloque `imagem: null` no item — a
ilustração vetorial volta automaticamente.

Dicas de imagem:
- Formato `.webp` (ou `.jpg`) — peso ideal: **até 200 KB** cada.
- Largura mínima **1200 px**.
- Nomeie em minúsculas e sem acento.

> Atenção: as fotos atuais são ilustrativas (modelos). Quando tiver as fotos
> reais da Lays, é só substituir os arquivos.

---

## 4️⃣ Alterar contatos, endereço e horários

Em `src/config/site.ts`:

```ts
export const empresa: EmpresaConfig = {
  nome: "Lays Açaíteria",
  whatsappNumero: "5598988495130",          // só números, com 55
  whatsappExibicao: "+55 98 98849-5130",    // como aparece na tela

  instagram: null,        // ← cole "https://instagram.com/seuperfil"
  endereco: null,         // ← cole "Rua X, 123 — Centro, Cidade/UF"
  horario: null,          // ← ex.: "Seg a Sáb, das 14h às 22h"
  horarios: null,         // versão detalhada por dia (opcional)

  dominio: "https://laysacaiteria.com.br",  // domínio final
};
```

> ⚠️ Campos com `null` significam **"ainda não confirmado"** — o site **oculta** essas
> informações em vez de inventar. Assim que você preencher, elas aparecem sozinhas
> (inclusive o botão **COMO CHEGAR** e o mapa do Google).

### Endereço de retirada / taxa de entrega

```ts
export const atendimento: AtendimentoConfig = {
  entrega: true,          // false desliga a modalidade Entrega
  retirada: true,          // false desliga a modalidade Retirada
  enderecoRetirada: null, // ← preencha para mostrar onde retirar
  taxaEntrega: null,       // ← ex.: 5 = R$ 5,00 (soma no total da entrega)
};
```

---

## 5️⃣ Alterar ingredientes do montador

Em `src/config/builder.ts`:

```ts
export const acompanhamentos: Ingrediente[] = [
  { id: "morango", nome: "Morango", preco: 3, forma: "morango", cor: "#E23A4E", imagem: null },
  ...
];

export const adicionais: Ingrediente[] = [
  { id: "nutella", nome: "Nutella", preco: 4, forma: "creme", cor: "#5B3A29", imagem: null },
  ...
];
```

- **`forma`** = desenho do ícone: `banana | morango | granola | poeira | calda | creme | palha | esfera | kiwi | manga | cup`
- **`cor`** = cor do ícone (hex)
- **`preco`** = `0` para grátis
- **Limite de acompanhamentos por copo:**

```ts
export const maxAcompanhamentos = 6;   // 0 = sem limite
```

---

## 6️⃣ Trocar o logo

A logo atual é uma **recriação vetorial da logo real da loja** (foto da fachada):
círculo ameixa + fruta creme com espiral + folhas + wordmark "Lay's" em serifa.

- Emblema: `src/components/brand/LogoMark.tsx` (SVG)
- Lockup completo: `src/components/brand/Logo.tsx`
- Favicon/OG: `public/icon.svg` (mesmo emblema, sem texto)

> A logo física tem telefone e "I FOOD!" — **não foram reproduzidos**: o site
> não pode mencionar iFood (regra do projeto) e o WhatsApp já aparece nos
> botões do site.

Quando tiver a arte oficial em arquivo:
1. Salve como `public/logo-oficial.svg` (ou `.png`);
2. Em `src/components/brand/Logo.tsx` troque o conteúdo por
   `<Image src="/logo-oficial.svg" alt="Lays Açaíteria" width={largura} height={56} />`;
3. Atualize `public/icon.svg` com a versão quadrada da marca.

---

## 7️⃣ Alterar cores da marca

Em `src/app/globals.css`, dentro de `@theme`:

```css
--color-roxo: #790044;
--color-roxo-escuro: #350020;
--color-magenta: #A0005B;
--color-amarelo: #F5E500;
--color-rosa-claro: #F5E9ED;
--color-verde: #168B62;
```

---

## 8️⃣ Como o pedido vai para o WhatsApp

1. O cliente monta o copo → `src/lib/whatsapp.ts` monta o texto;
2. Valida nome, telefone, endereço (quando é entrega) e **sanitiza** tudo;
3. Abre `https://wa.me/5598988495130?text=...` numa nova aba;
4. **O pedido NÃO é confirmado automaticamente** — a equipe confirma na conversa.

Para mudar o número: `whatsappNumero` em `src/config/site.ts`.

---

## ▶️ Rodar o projeto

```bash
npm run dev      # modo desenvolvimento → http://localhost:3000
npm run build    # gera a versão de produção
npm run start    # sobe a versão de produção
npm run typecheck# verifica erros de tipagem
```

---

## 📋 Checklist antes de publicar

- [ ] Todos os preços confirmados → `VALORES_PROVISORIOS = false`
- [ ] `dominio` atualizado com o endereço real do site
- [ ] Instagram, endereço e horários preenchidos
- [ ] Fotos dos produtos em `public/produtos/`
- [ ] `npm run build` sem erros
- [ ] Testar o envio pelo WhatsApp no celular

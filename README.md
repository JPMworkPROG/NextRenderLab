# NextRenderLab — SSR, SSG e ISR na prática (Next.js 14)

NextRenderLab é um projeto **didático e minimalista** criado para demonstrar, na prática, como funcionam os principais modelos de renderização do **Next.js 14 (App Router)**: **SSG**, **ISR**, **SSR** e **renderização híbrida**.

O foco do projeto é **clareza conceitual**. Cada rota existe para representar **um único comportamento**, facilitando a comparação e o entendimento de quando o HTML é gerado, quando o servidor é executado novamente e como o cache influencia o resultado final.

---

## 🎯 Objetivo

Ajudar desenvolvedores a entenderem:

- A diferença real entre **SSG, ISR e SSR**
- Como o **Next.js 14 decide** entre renderização estática ou dinâmica
- O papel do **cache do `fetch()`** na renderização
- Como **misturar dados estáticos e dinâmicos na mesma página**
- Boas práticas com **Server Components** no App Router

---

## 🧠 Conceitos abordados

- **SSG (Static Site Generation)**  
  Páginas geradas no build e servidas como HTML estático.

- **ISR (Incremental Static Regeneration)**  
  Conteúdo estático com revalidação automática, sem rebuild completo.

- **SSR (Server-Side Rendering)**  
  Renderização a cada request, ideal para dados em tempo real ou dependentes do usuário.

- **Renderização híbrida**  
  Combinação de SSG/ISR e SSR na mesma rota, usando componentes separados.

---

## 🧪 Estrutura das rotas

| Rota       | Estratégia | Descrição |
|------------|-----------|-----------|
| `/ssg`     | SSG       | Página totalmente estática, gerada no build |
| `/isr`     | ISR       | Página estática com revalidação automática |
| `/ssr`     | SSR       | Página renderizada a cada request |
| `/hybrid`  | Híbrida   | Conteúdo estático + dados em tempo real |

Cada rota contém código simples e explícito, com foco em **comportamento de renderização**, não em complexidade de negócio.

---

## ⚙️ Como o Next.js 14 decide a renderização

No App Router, a renderização **não é definida pela página**, mas sim por:

- Estratégia de cache do `fetch()`
  - `cache: 'force-cache'` → SSG / ISR
  - `cache: 'no-store'` → SSR
- Uso de APIs dinâmicas (`cookies()`, `headers()`)
- Configurações como `revalidate`

Este projeto explora essas decisões de forma isolada e intencional.

---

## 🏗️ Tecnologias utilizadas

- Next.js 14
- React Server Components
- App Router
- Fetch API com cache control
- TypeScript

---

## 📚 Referências

- https://nextjs.org/docs/app
- https://nextjs.org/docs/app/building-your-application/rendering
- https://nextjs.org/docs/app/building-your-application/data-fetching
- https://nextjs.org/docs/app/building-your-application/caching
- https://nextjs.org/docs/app/building-your-application/routing/loading-ui-and-streaming

---

## 📄 Licença

MIT

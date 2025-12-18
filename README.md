# NextRenderLab

Projeto educacional demonstrando diferentes estratégias de renderização do Next.js com exemplos práticos e interativos.

## 📋 Sobre o Projeto

O NextRenderLab é uma aplicação Next.js que explora e demonstra cinco estratégias principais de renderização:

- **CSR (Client-Side Rendering)** - Renderização no cliente com busca de dados após o carregamento
- **SSR (Server-Side Rendering)** - Renderização no servidor com HTML hidratado
- **SSG (Static Site Generation)** - Geração estática no momento do build
- **ISR (Incremental Static Regeneration)** - Geração estática com revalidação incremental
- **Hybrid** - Combinação de todas as estratégias em uma única página

Cada página demonstra uma estratégia específica com exemplos práticos, informações técnicas e visualizações que ajudam a entender quando e como usar cada abordagem.

## 🚀 Tecnologias

- **Next.js** 16.0.10 (App Router)
- **React** 19.2.1
- **TypeScript** 5
- **Tailwind CSS** 4

## 📦 Instalação

Clone o repositório e instale as dependências:

```bash
npm install
```

## 🛠️ Desenvolvimento

Execute o servidor de desenvolvimento:

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador para ver a aplicação.

A página inicial serve como hub de navegação para explorar as diferentes estratégias de renderização.

## 🏗️ Build

Para criar uma build de produção:

```bash
npm run build
```

Para iniciar o servidor de produção:

```bash
npm start
```

## 📚 Estrutura do Projeto

```
app/
├── page.tsx          # Página inicial com navegação
├── layout.tsx        # Layout raiz da aplicação
├── csr/              # Demonstração de Client-Side Rendering
├── ssr/              # Demonstração de Server-Side Rendering
├── ssg/              # Demonstração de Static Site Generation
├── isr/              # Demonstração de Incremental Static Regeneration
├── hybrid/           # Demonstração híbrida combinando todas as estratégias
└── components/       # Componentes reutilizáveis
```

## 🎯 Estratégias de Renderização

### CSR - Client-Side Rendering
- Componentes marcados com `"use client"`
- Busca de dados usando `useEffect` + `fetch()`
- Dados carregados após o carregamento da página

### SSR - Server-Side Rendering
- Páginas assíncronas no servidor
- `fetch()` com `cache: 'no-store'`
- HTML pré-renderizado entregue ao cliente

### SSG - Static Site Generation
- Páginas geradas no momento do build
- `fetch()` com `cache: 'force-cache'`
- Conteúdo estático até o próximo build

### ISR - Incremental Static Regeneration
- Páginas estáticas com revalidação incremental
- `fetch()` com `next: { revalidate: 20 }`
- Conteúdo atualizado em segundo plano

### Hybrid
- Combinação de SSG, ISR, SSR e CSR
- Demonstra uso prático de múltiplas estratégias na mesma página

## 📖 Recursos

- [Documentação do Next.js](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Data Fetching no Next.js](https://nextjs.org/docs/app/building-your-application/data-fetching)

## 📄 Licença

Este é um projeto educacional de código aberto.

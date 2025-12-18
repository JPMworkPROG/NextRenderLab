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

## 📊 Fluxos de Renderização

### CSR - Client-Side Rendering

```mermaid
sequenceDiagram
    participant Browser
    participant Next.js Server
    participant API

    Browser->>Next.js Server: 1. Requisição da página
    Next.js Server->>Browser: 2. HTML básico + JavaScript
    Browser->>Browser: 3. Carrega JavaScript
    Browser->>Browser: 4. Renderiza componente vazio
    Browser->>API: 5. Busca dados (fetch)
    API->>Browser: 6. Retorna dados
    Browser->>Browser: 7. Atualiza UI com dados
```

### SSR - Server-Side Rendering

```mermaid
sequenceDiagram
    participant Browser
    participant Next.js Server
    participant API

    Browser->>Next.js Server: 1. Requisição da página
    Next.js Server->>API: 2. Busca dados (cache: 'no-store')
    API->>Next.js Server: 3. Retorna dados
    Next.js Server->>Next.js Server: 4. Renderiza HTML com dados
    Next.js Server->>Browser: 5. HTML completo
    Browser->>Browser: 6. Atualiza a UI
```

### SSG - Static Site Generation

```mermaid
sequenceDiagram
    participant Build Time
    participant Next.js Build
    participant API
    participant CDN/Server
    participant Browser

    Build Time->>Next.js Build: 1. npm run build
    Next.js Build->>API: 2. Busca dados (cache: 'force-cache')
    API->>Next.js Build: 3. Retorna dados
    Next.js Build->>Next.js Build: 4. Gera HTML estático
    Next.js Build->>CDN/Server: 5. Salva HTML estático
    
    Browser->>CDN/Server: 6. Requisição da página
    CDN/Server->>Browser: 7. HTML estático pré-renderizado
    Browser->>Browser: 8. Atualiza a UI
```

### ISR - Incremental Static Regeneration

```mermaid
sequenceDiagram
    participant Build Time
    participant Next.js Build
    participant API
    participant CDN/Server
    participant Browser
    participant Background

    Build Time->>Next.js Build: 1. npm run build
    Next.js Build->>API: 2. Busca dados (revalidate: 20s)
    API->>Next.js Build: 3. Retorna dados
    Next.js Build->>Next.js Build: 4. Gera HTML estático
    Next.js Build->>CDN/Server: 5. Salva HTML estático
    
    Browser->>CDN/Server: 6. Requisição da página
    CDN/Server->>Browser: 7. HTML estático pré-renderizado
    Browser->>Browser: 8. Hidrata React
    
    Note over Background: 9. Após 20s, próxima requisição
    Browser->>CDN/Server: 10. Nova requisição (após revalidate)
    CDN/Server->>API: 11. Revalida dados em background
    API->>CDN/Server: 12. Retorna dados atualizados
    CDN/Server->>CDN/Server: 13. Regenera HTML
    CDN/Server->>Browser: 14. Atualiza a UI
```

### Hybrid - Estratégia Híbrida

```mermaid
flowchart TD
    A[Requisição da Página] --> B[Página Hybrid]
    
    B --> C[Seção SSG]
    B --> D[Seção ISR]
    B --> E[Seção SSR]
    B --> F[Seção CSR]
    
    C --> C1[HTML Estático<br/>do Build]
    
    D --> D1{Revalidação<br/>Necessária?}
    D1 -->|Sim| D2[Busca Dados<br/>e Regenera]
    D1 -->|Não| D3[HTML Estático<br/>Existente]
    
    E --> E1[Busca Dados<br/>no Servidor]
    E1 --> E2[Renderiza HTML<br/>com Dados]
    
    F --> F1[HTML Básico]
    F1 --> F2[Cliente Busca<br/>Dados via API]
    F2 --> F3[Atualiza UI]
    
    C1 --> G[HTML Final Combinado]
    D2 --> G
    D3 --> G
    E2 --> G
    F3 --> G
    
    G --> H[Enviado ao Browser]
    H --> I[Hidratação React]
```

## 📖 Recursos

- [Documentação do Next.js](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Data Fetching no Next.js](https://nextjs.org/docs/app/building-your-application/data-fetching)

## 📄 Licença

Este é um projeto educacional de código aberto.

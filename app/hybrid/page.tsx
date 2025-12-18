import SSGSection from "@/app/components/ssg-section";
import ISRSection from "@/app/components/isr-section";
import SSRSection from "@/app/components/ssr-section";
import CSRSection from "@/app/components/csr-section";
import RenderingPageLayout from "@/app/components/layouts/rendering-page-layout";

export default async function HybridPage() {
   const renderingInfo = [
      {
         label: "Página estática",
         code: "cache: 'force-cache'",
      },
      {
         label: "Revalidação estática",
         code: "next: { revalidate: 20 }",
      },
      {
         label: "Busca pelo servidor",
         code: "cache: 'no-store'",
      },
      {
         label: "Busca pelo cliente",
         code: "useEffect + fetch()",
      },
   ];

   const mermaidChart = `flowchart TD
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
    H --> I[Hidratação React]`;

   return (
      <RenderingPageLayout
         title="Hybrid - SSG + ISR + SSR + CSR"
         description="Esta página combina quatro estratégias de renderização. O primeiro post é estático (SSG), o segundo post revalida a cada 60s (ISR), o terceiro post é buscado pelo servidor a cada requisição (SSR), e o quarto post é buscado pelo cliente após o carregamento (CSR)."
         colorTheme="purple"
         mermaidChart={mermaidChart}
         mermaidTitle="Fluxo de Renderização Híbrida"
         renderingInfo={renderingInfo}
      >
         <SSGSection />
         <ISRSection />
         <SSRSection />
         <CSRSection />
      </RenderingPageLayout>
   );
}


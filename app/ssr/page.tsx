import SSRSection from "@/app/components/ssr-section";
import RenderingPageLayout from "@/app/components/layouts/rendering-page-layout";

export default async function SSRPage() {
   const renderingInfo = [
      {
         label: "Configuração fetch()",
         code: "cache: 'no-store'",
      },
   ];

   const mermaidChart = `sequenceDiagram
    participant Browser
    participant Next.js Server
    participant API

    Browser->>Next.js Server: 1. Requisição da página
    Next.js Server->>API: 2. Busca dados (cache: 'no-store')
    API->>Next.js Server: 3. Retorna dados
    Next.js Server->>Next.js Server: 4. Renderiza HTML com dados
    Next.js Server->>Browser: 5. HTML completo
    Browser->>Browser: 6. Atualiza a UI`;

   return (
      <RenderingPageLayout
         title="SSR - Server-Side Rendering"
         description="Esta página é renderizada no servidor. Os dados são buscados pelo servidor e entregues ao cliente em um HTML hidratado. Não é possivel ver a requisição na aba Network, pois ela não é feita pelo cliente."
         colorTheme="orange"
         mermaidChart={mermaidChart}
         mermaidTitle="Fluxo de Renderização SSR"
         renderingInfo={renderingInfo}
      >
         <SSRSection />
      </RenderingPageLayout>
   );
}


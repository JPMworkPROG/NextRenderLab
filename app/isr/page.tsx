import ISRSection from "@/app/components/isr-section";
import RenderingPageLayout from "@/app/components/layouts/rendering-page-layout";

export default async function ISRPage() {
  const renderingInfo = [
    {
      label: "Configuração fetch()",
      code: "next: { revalidate: 20 }",
    },
  ];

  const mermaidChart = `sequenceDiagram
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
    CDN/Server->>Browser: 14. Atualiza a UI`;

  return (
    <RenderingPageLayout
      title="ISR - Incremental Static Regeneration"
      description="Esta página foi gerada no momento do build. Seu conteúdo é semi-estático isso quer dizer que seu conteúdo será revalidado a cada 20 segundos. Atualize após 20s para ver o conteúdo atualizar."
      colorTheme="green"
      mermaidChart={mermaidChart}
      mermaidTitle="Fluxo de Renderização ISR"
      renderingInfo={renderingInfo}
    >
      <ISRSection />
    </RenderingPageLayout>
  );
}


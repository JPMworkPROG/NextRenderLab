import SSGSection from "@/app/components/ssg-section";
import RenderingPageLayout from "@/app/components/layouts/rendering-page-layout";

export default async function SSGPage() {
  const renderingInfo = [
    {
      label: "Configuração fetch()",
      code: "cache: 'force-cache'",
    },
  ];

  const mermaidChart = `sequenceDiagram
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
    Browser->>Browser: 8. Atualiza a UI`;

  return (
    <RenderingPageLayout
      title="SSG - Static Site Generation"
      description="Esta página foi gerada no momento do build. O conteúdo abaixo permanecerá o mesmo até você reconstruir a aplicação."
      colorTheme="blue"
      mermaidChart={mermaidChart}
      mermaidTitle="Fluxo de Renderização SSG"
      renderingInfo={renderingInfo}
    >
      <SSGSection />
    </RenderingPageLayout>
  );
}


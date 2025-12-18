import CSRSection from "@/app/components/csr-section";
import RenderingPageLayout from "@/app/components/layouts/rendering-page-layout";

export default function CSRPage() {
  const renderingInfo = [
    {
      label: "Tipo de componente",
      code: '"use client"',
    },
    {
      label: "Busca de dados",
      code: "useEffect + fetch()",
    },
  ];

  const mermaidChart = `sequenceDiagram
    participant Browser
    participant Next.js Server
    participant API

    Browser->>Next.js Server: 1. Requisição da página
    Next.js Server->>Browser: 2. HTML básico + JavaScript
    Browser->>Browser: 3. Carrega JavaScript
    Browser->>Browser: 4. Renderiza componente vazio
    Browser->>API: 5. Busca dados (fetch)
    API->>Browser: 6. Retorna dados
    Browser->>Browser: 7. Atualiza UI com dados`;

  return (
    <RenderingPageLayout
      title="CSR - Client-Side Rendering"
      description="Esta página é renderizada no cliente. Os dados são buscados após o carregamento da página usando JavaScript. Verifique a aba Network para ver a requisição acontecer no navegador."
      colorTheme="cyan"
      mermaidChart={mermaidChart}
      mermaidTitle="Fluxo de Renderização CSR"
      renderingInfo={renderingInfo}
    >
      <CSRSection />
    </RenderingPageLayout>
  );
}


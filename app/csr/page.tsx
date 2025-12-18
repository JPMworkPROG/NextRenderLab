import CSRSection from "@/app/components/CSRSection";
import RenderingInfo from "@/app/components/ui/rendering-info";
import PageHeader from "@/app/components/ui/page-header";
import BackLink from "@/app/components/ui/back-link";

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

  return (
    <main className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
      <div className="mx-auto max-w-2xl">
        <BackLink />

        <PageHeader
          title="CSR - Client-Side Rendering"
          description="Esta página é renderizada no cliente. Os dados são buscados após o carregamento da página usando JavaScript. Verifique a aba Network para ver a requisição acontecer no navegador."
          colorTheme="cyan"
        />

        <CSRSection />

        <RenderingInfo items={renderingInfo} />
      </div>
    </main>
  );
}


import ISRSection from "@/app/components/ISRSection";
import RenderingInfo from "@/app/components/ui/rendering-info";
import PageHeader from "@/app/components/ui/page-header";
import BackLink from "@/app/components/ui/back-link";

export default async function ISRPage() {
  const renderingInfo = [
    {
      label: "Configuração fetch()",
      code: "next: { revalidate: 20 }",
    },
  ];

  return (
    <main className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
      <div className="mx-auto max-w-2xl">
        <BackLink />

        <PageHeader
          title="ISR - Incremental Static Regeneration"
          description="Esta página foi gerada no momento do build. Seu conteúdo é semi-estático isso quer dizer que seu conteúdo será revalidado a cada 20 segundos. Atualize após 20s para ver o conteúdo atualizar."
          colorTheme="green"
        />

        <ISRSection />

        <RenderingInfo items={renderingInfo} />
      </div>
    </main>
  );
}


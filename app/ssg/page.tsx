import SSGSection from "@/app/components/SSGSection";
import RenderingInfo from "@/app/components/ui/rendering-info";
import PageHeader from "@/app/components/ui/page-header";
import BackLink from "@/app/components/ui/back-link";

/**
 * SSG (Static Site Generation) Demo
 *
 * This page is generated at BUILD TIME and remains static until the next build.
 *
 * Key behavior:
 * - fetch() uses `cache: 'force-cache'` to force static generation
 * - The timestamp shown will be the same for all users until rebuild
 * - In Next.js 15+, we must explicitly set cache: 'force-cache' since
 *   the default changed to 'no-store'
 */

export default async function SSGPage() {
  const renderingInfo = [
    {
      label: "Configuração fetch()",
      code: "cache: 'force-cache'",
    },
  ];

  return (
    <main className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
      <div className="mx-auto max-w-2xl">
        <BackLink />

        <PageHeader
          title="SSG - Static Site Generation"
          description="Esta página foi gerada no momento do build. O conteúdo abaixo permanecerá o mesmo até você reconstruir a aplicação."
          colorTheme="blue"
        />

        <SSGSection />

        <RenderingInfo items={renderingInfo} />
      </div>
    </main>
  );
}


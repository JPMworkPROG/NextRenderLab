import SSGSection from "@/app/components/SSGSection";
import ISRSection from "@/app/components/ISRSection";
import SSRSection from "@/app/components/SSRSection";
import CSRSection from "@/app/components/CSRSection";
import RenderingInfo from "@/app/components/ui/rendering-info";
import PageHeader from "@/app/components/ui/page-header";
import BackLink from "@/app/components/ui/back-link";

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

   return (
      <main className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
         <div className="mx-auto max-w-2xl">
            <BackLink />

            <PageHeader
               title="Hybrid - SSG + ISR + SSR + CSR"
               description="Esta página combina quatro estratégias de renderização. O primeiro post é estático (SSG), o segundo post revalida a cada 60s (ISR), o terceiro post é buscado pelo servidor a cada requisição (SSR), e o quarto post é buscado pelo cliente após o carregamento (CSR)."
               colorTheme="purple"
            />

            {/* STATIC SECTION - SSG */}
            <SSGSection />

            {/* REVALIDATION SECTION - ISR */}
            <ISRSection />

            {/* DYNAMIC SECTION - SSR */}
            <SSRSection />

            {/* CLIENT-SIDE SECTION - CSR */}
            <CSRSection />

            <RenderingInfo items={renderingInfo} />
         </div>
      </main>
   );
}


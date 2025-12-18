import SSRSection from "@/app/components/SSRSection";
import RenderingInfo from "@/app/components/ui/rendering-info";
import PageHeader from "@/app/components/ui/page-header";
import BackLink from "@/app/components/ui/back-link";

export default async function SSRPage() {
   const renderingInfo = [
      {
         label: "Configuração fetch()",
         code: "cache: 'no-store'",
      },
   ];

   return (
      <main className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
         <div className="mx-auto max-w-2xl">
            <BackLink />

            <PageHeader
               title="SSR - Server-Side Rendering"
               description="Esta página é renderizada no servidor. Os dados são buscados pelo servidor e entregues ao cliente em um HTML hidratado. Não é possivel ver a requisição na aba Network, pois ela não é feita pelo cliente."
               colorTheme="orange"
            />

            <SSRSection />

            <RenderingInfo items={renderingInfo} />
         </div>
      </main>
   );
}


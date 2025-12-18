import { ReactNode } from "react";
import BackLink from "@/app/components/ui/back-link";
import PageHeader from "@/app/components/ui/page-header";
import MermaidDiagram from "@/app/components/ui/mermaid-diagram";
import RenderingInfo from "@/app/components/ui/rendering-info";

interface RenderingInfoItem {
   label: string;
   code: string;
}

interface RenderingPageLayoutProps {
   title: string;
   description: string;
   colorTheme: "cyan" | "orange" | "blue" | "green" | "purple";
   mermaidChart: string;
   mermaidTitle: string;
   renderingInfo: RenderingInfoItem[];
   children: ReactNode;
}

export default function RenderingPageLayout({
   title,
   description,
   colorTheme,
   mermaidChart,
   mermaidTitle,
   renderingInfo,
   children,
}: RenderingPageLayoutProps) {
   return (
      <main className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
         <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
               <div className="flex flex-col space-y-6">
                  <BackLink />

                  <PageHeader
                     title={title}
                     description={description}
                     colorTheme={colorTheme}
                  />

                  {children}

                  <RenderingInfo items={renderingInfo} />
               </div>

               <div className="flex items-start">
                  <div className="sticky top-8 w-full">
                     <MermaidDiagram
                        chart={mermaidChart}
                        title={mermaidTitle}
                        colorTheme={colorTheme}
                     />
                  </div>
               </div>
            </div>
         </div>
      </main>
   );
}


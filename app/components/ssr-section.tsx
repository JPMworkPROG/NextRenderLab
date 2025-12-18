import Card, { Post } from "@/app/components/ui/card";

/**
 * SSR Section Component
 *
 * This component demonstrates Server-Side Rendering behavior.
 * Data is fetched with cache: 'no-store' and rendered on every request.
 */

async function getDynamicData(): Promise<Post> {
   const response = await fetch("https://jsonplaceholder.typicode.com/posts/2", {
      cache: "no-store", // Fetched on every request
   });
   return response.json();
}

export default async function SSRSection() {
   const post = await getDynamicData();

   // SSR Render Timestamp: Changes on every request
   // This timestamp is generated fresh on each request
   const renderedAt = new Date().toISOString();

   return (
      <Card
         badgeText="DINÂMICO NO SERVIDOR (SSR)"
         codeText="cache: 'no-store'"
         renderedAt={renderedAt}
         post={post}
         heading="Post Fresco"
         colorTheme="orange"
         renderedAtLabel="(No servidor a cada requisição)"
      />
   );
}


import Card, { Post } from "@/app/components/ui/card";

/**
 * SSG Section Component
 *
 * This component demonstrates Static Site Generation behavior.
 * Data is fetched with cache: 'force-cache' and rendered at build time.
 */

async function getStaticData(): Promise<Post> {
   const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", {
      cache: "force-cache", // Cached at build time, reused across requests
   });
   return response.json();
}

export default async function SSGSection() {
   const post = await getStaticData();

   // SSG Render Timestamp: Fixed value (generated at build time)
   // This timestamp remains the same across all requests until rebuild
   const renderedAt = new Date('2025-12-15T00:00:00.000Z').toISOString(); // Simulated build time

   return (
      <Card
         badgeText="ESTÁTICO (SSG)"
         codeText="cache: 'force-cache'"
         renderedAt={renderedAt}
         post={post}
         heading="Post em Cache"
         colorTheme="blue"
         renderedAtLabel="(Momento do build)"
      />
   );
}


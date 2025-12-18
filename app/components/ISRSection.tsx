import Card, { Post } from "@/app/components/ui/card";
import { unstable_cache } from "next/cache";

/**
 * ISR Section Component
 *
 * This component demonstrates Incremental Static Regeneration behavior.
 * Data is fetched with next: { revalidate: 20 } and revalidates in the background.
 */

async function fetchPostData(): Promise<Post> {
   const response = await fetch("https://jsonplaceholder.typicode.com/posts/4", {
      next: { revalidate: 20 }, // Revalidates at most once every 20 seconds
   });
   return response.json();
}

const getRevalidatedData = unstable_cache(
   async () => {
      const post = await fetchPostData();
      const renderedAt = new Date().toISOString();
      return { post, renderedAt };
   },
   ["isr-post-4"],
   {
      revalidate: 20,
      tags: ["isr-post"],
   }
);

export default async function ISRSection() {
   const { post, renderedAt } = await getRevalidatedData();

   return (
      <Card
         badgeText="REVALIDAÇÃO ESTÁTICA (ISR)"
         codeText="next: { revalidate: 20 }"
         renderedAt={renderedAt}
         post={post}
         heading="Post com Revalidação"
         colorTheme="green"
         renderedAtLabel="(Revalida a cada 20s)"
      />
   );
}


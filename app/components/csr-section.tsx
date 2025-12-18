"use client";

import { useEffect, useState } from "react";
import Card, { Post } from "@/app/components/ui/card";

export default function CSRSection() {
   const [post, setPost] = useState<Post | null>(null);
   const [loading, setLoading] = useState(true);
   const [renderedAt, setRenderedAt] = useState<string | null>(null);

   useEffect(() => {
      async function fetchPost() {
         await new Promise((resolve) => setTimeout(resolve, 2000));

         const response = await fetch(
            "https://jsonplaceholder.typicode.com/posts/3"
         );
         const data = await response.json();
         setPost(data);
         setRenderedAt(new Date().toISOString());
         setLoading(false);
      }

      fetchPost();
   }, []);

   return (
      <Card
         badgeText="DINÂMICO NO CLIENTE (CSR)"
         codeText='"use client" + useEffect'
         renderedAt={renderedAt}
         loading={loading}
         post={post}
         heading="Post Buscado (Lado do Cliente)"
         colorTheme="cyan"
         renderedAtLabel="(No cliente após carregamento)"
      />
   );
}


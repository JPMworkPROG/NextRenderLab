import Link from "next/link";

export default function BackLink() {
   return (
      <Link
         href="/"
         className="mb-4 inline-block text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
      >
         ← Voltar para home
      </Link>
   );
}


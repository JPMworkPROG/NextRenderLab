import Link from "next/link";
import Image from "next/image";

/**
 * Home page - Navigation hub for NextRenderLab
 *
 * This page serves as the entry point to explore different
 * rendering strategies available in Next.js App Router.
 */
export default function Home() {
  const routes = [
    {
      href: "/csr",
      title: "CSR - Client-Side Rendering",
      description: "Página renderizada no cliente. Dados buscados após o carregamento da página.",
    },
    {
      href: "/ssr",
      title: "SSR - Server-Side Rendering",
      description: "Página renderizada no servidor. Pagina entregue ao cliente com o html hidratado.",
    },
    {
      href: "/ssg",
      title: "SSG - Static Site Generation",
      description: "Página gerada no momento do build. Conteúdo estático até o próximo build.",
    },
    {
      href: "/isr",
      title: "ISR - Incremental Static Regeneration",
      description: "Página gerada no momento do build. Conteúdo estático até a proxima revalidação em segundo plano.",
    },
    {
      href: "/hybrid",
      title: "Hybrid - SSG + SSR + CSR + ISR",
      description: "Página única combinando seções estáticas e dinâmicas do servidor e do cliente.",
    }
  ];

  return (
    <main className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-900">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 flex items-center gap-3 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          <Image
            src="/logo.png"
            alt="NextRenderLab Logo"
            width={90}
            height={90}
            className="h-20 w-20"
          />
          NextRenderLab
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Explore estratégias de renderização do Next.js com exemplos práticos.
        </p>

        <nav className="flex flex-col gap-4">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="rounded-lg border border-zinc-200 bg-white p-4 transition-colors hover:border-zinc-400 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-500"
            >
              <h2 className="mb-1 font-semibold text-zinc-900 dark:text-zinc-100">
                {route.title}
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {route.description}
              </p>
            </Link>
          ))}
        </nav>
      </div>
    </main>
  );
}

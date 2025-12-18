export interface Post {
   id: number;
   title: string;
   body: string;
}

interface CardProps {
   badgeText: string;
   codeText: string;
   renderedAt?: string | null;
   loading?: boolean;
   post?: Post | null;
   heading: string;
   colorTheme: "cyan" | "orange" | "blue" | "green";
   renderedAtLabel?: string;
}

const colorClasses = {
   cyan: {
      border: "border-cyan-300 dark:border-cyan-700",
      badge: "bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200",
      background: "bg-cyan-50 dark:bg-cyan-900/20",
      text: "text-cyan-700 dark:text-cyan-300",
   },
   orange: {
      border: "border-orange-300 dark:border-orange-700",
      badge: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
      background: "bg-orange-50 dark:bg-orange-900/20",
      text: "text-orange-700 dark:text-orange-300",
   },
   blue: {
      border: "border-blue-300 dark:border-blue-700",
      badge: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      background: "bg-blue-50 dark:bg-blue-900/20",
      text: "text-blue-700 dark:text-blue-300",
   },
   green: {
      border: "border-green-300 dark:border-green-700",
      badge: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
      background: "bg-green-50 dark:bg-green-900/20",
      text: "text-green-700 dark:text-green-300",
   },
};

export default function Card({
   badgeText,
   codeText,
   renderedAt,
   loading = false,
   post,
   heading,
   colorTheme,
   renderedAtLabel,
}: CardProps) {
   const colors = colorClasses[colorTheme];

   return (
      <div
         className={`mb-4 rounded-lg border-2 ${colors.border} bg-white p-4 dark:bg-zinc-800`}
      >
         <div className="mb-2 flex items-center gap-2">
            <span
               className={`rounded px-2 py-0.5 text-xs font-medium ${colors.badge}`}
            >
               {badgeText}
            </span>
            <code className="text-xs text-zinc-500">{codeText}</code>
         </div>
         <div className={`mb-3 rounded p-2 ${colors.background}`}>
            {renderedAt ? (
               <p className={`mb-1 text-xs ${colors.text}`}>
                  <strong>Gerado em:</strong> {renderedAt}
                  {renderedAtLabel && ` ${renderedAtLabel}`}
               </p>
            ) : loading ? (
               <p className={`text-xs ${colors.text}`}>Buscando dados...</p>
            ) : null}
         </div>
         <h2 className="mb-1 font-semibold text-zinc-900 dark:text-zinc-100">
            {heading}
         </h2>
         {loading ? (
            <p className="text-sm text-zinc-400">Carregando post...</p>
         ) : post ? (
            <>
               <h3 className="mb-2 text-lg text-zinc-800 dark:text-zinc-200">
                  {post.title}
               </h3>
               <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {post.body}
               </p>
            </>
         ) : null}
      </div>
   );
}


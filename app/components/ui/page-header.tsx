interface PageHeaderProps {
   title: string;
   description: string;
   colorTheme: "cyan" | "orange" | "blue" | "green" | "purple";
}

const colorClasses = {
   cyan: {
      border: "border-cyan-200 dark:border-cyan-800",
      background: "bg-cyan-50 dark:bg-cyan-900/20",
      text: "text-cyan-800 dark:text-cyan-200",
   },
   orange: {
      border: "border-orange-200 dark:border-orange-800",
      background: "bg-orange-50 dark:bg-orange-900/20",
      text: "text-orange-800 dark:text-orange-200",
   },
   blue: {
      border: "border-blue-200 dark:border-blue-800",
      background: "bg-blue-50 dark:bg-blue-900/20",
      text: "text-blue-800 dark:text-blue-200",
   },
   green: {
      border: "border-green-200 dark:border-green-800",
      background: "bg-green-50 dark:bg-green-900/20",
      text: "text-green-800 dark:text-green-200",
   },
   purple: {
      border: "border-purple-200 dark:border-purple-800",
      background: "bg-purple-50 dark:bg-purple-900/20",
      text: "text-purple-800 dark:text-purple-200",
   },
};

export default function PageHeader({
   title,
   description,
   colorTheme,
}: PageHeaderProps) {
   const colors = colorClasses[colorTheme];

   return (
      <>
         <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            {title}
         </h1>

         <div
            className={`mb-6 rounded-lg border ${colors.border} ${colors.background} p-4`}
         >
            <p className={`text-sm ${colors.text}`}>
               <strong>Como funciona:</strong> {description}
            </p>
         </div>
      </>
   );
}


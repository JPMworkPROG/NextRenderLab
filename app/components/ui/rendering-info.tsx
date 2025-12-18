interface RenderingInfoItem {
   label: string;
   code: string;
}

interface RenderingInfoProps {
   items: RenderingInfoItem[];
}

export default function RenderingInfo({ items }: RenderingInfoProps) {
   return (
      <div className="mt-6 space-y-1 text-xs text-zinc-500">
         {items.map((item, index) => (
            <p key={index}>
               <strong>{item.label}:</strong>{" "}
               <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-700">
                  {item.code}
               </code>
            </p>
         ))}
      </div>
   );
}


import { cn } from "../utils/utils"

export function RepositoryListSkeleton() {
  return (
    <ul className={cn("mb-10", "border-borderColor rounded-md border")}>
      {Array.from({ length: 10 }).map((_, i) => (
        <li key={i} className={cn("p-4", "animate-pulse", i !== 0 && "border-borderColor border-t")}>
          <div className={cn("mb-2", "h-5 w-48", "rounded bg-gray-700")}></div>
          <div className={cn("h-4 w-full", "rounded bg-gray-800")}></div>
        </li>
      ))}
    </ul>
  )
}

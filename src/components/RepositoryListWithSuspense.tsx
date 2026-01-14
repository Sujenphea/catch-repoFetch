import { Suspense, useState } from "react"
import useSWR from "swr"
import { Repository } from "../types/repository"
import { cn } from "../utils/utils"
import { RepositoryItem } from "./RepositoryItem"
import { RepositoryListSkeleton } from "./RepositoryListSkeleton"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

/* -------------------------------------------------------------------------- */
/*                                 components                                 */
/* -------------------------------------------------------------------------- */
function RepositoryList({ page }: { page: number }) {
  const { data: repositories } = useSWR<Repository[]>(`/api/repositories?page=${page}`, fetcher, {
    suspense: true,
  })

  return (
    <>
      <span className="sr-only">Showing {repositories?.length ?? 0} repositories</span>

      <ul className={cn("mb-10", "border-borderColor rounded-md border")}>
        {repositories?.map((repo, i) => (
          <RepositoryItem key={repo.id} repo={repo} index={i} />
        ))}
      </ul>
    </>
  )
}

function Pagination({ page, onPageChange }: { page: number; onPageChange: (page: number) => void }) {
  return (
    <nav aria-label="Pagination" className="flex items-stretch gap-6">
      <button
        aria-label="Go to previous page"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className={cn(
          "px-12 py-3",
          "text-mutedColor text-sm font-medium",
          "border-borderColor rounded-md border",
          "hover:bg-mutedColor hover:text-bgColor",
          "transition-colors duration-300 ease-in-out",
          "disabled:cursor-not-allowed disabled:opacity-50"
        )}
      >
        Prev
      </button>

      <button
        aria-label="Go to next page"
        onClick={() => onPageChange(page + 1)}
        className={cn(
          "px-12 py-3",
          "text-mutedColor text-sm font-medium",
          "border-borderColor rounded-md border",
          "hover:bg-mutedColor hover:text-bgColor",
          "transition-colors duration-300 ease-in-out"
        )}
      >
        Next
      </button>
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/*                                    main                                    */
/* -------------------------------------------------------------------------- */
export default function RepositoryListWithSuspense() {
  const [page, setPage] = useState(1)

  return (
    <>
      <Suspense fallback={<RepositoryListSkeleton />}>
        <RepositoryList page={page} />
      </Suspense>

      <Pagination page={page} onPageChange={setPage} />
    </>
  )
}

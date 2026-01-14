import { useState } from "react"
import useSWR from "swr"
import { Repository } from "../types/repository"
import { cn } from "../utils/utils"
import { RepositoryItem } from "./RepositoryItem"
import { RepositoryListSkeleton } from "./RepositoryListSkeleton"

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Failed to load repositories")
  return res.json()
}

/* -------------------------------------------------------------------------- */
/*                                 components                                 */
/* -------------------------------------------------------------------------- */
function RepositoryList({ page }: { page: number }) {
  /* ---------------------------------- hooks --------------------------------- */
  const {
    data: repositories,
    error,
    isLoading,
    mutate,
  } = useSWR<Repository[]>(`/api/repositories?page=${page}`, fetcher)

  /* ---------------------------------- main ---------------------------------- */
  if (isLoading) {
    return (
      <div aria-busy="true">
        <span className="sr-only" role="status">Loading repositories...</span>
        <RepositoryListSkeleton />
      </div>
    )
  }

  if (error) {
    return (
      <div className={cn("mb-10 p-6", "border-borderColor rounded-md border", "text-center")}>
        <p className={cn("mb-4", "text-red-400")}>Something went wrong loading the repositories.</p>
        <button
          onClick={() => mutate()}
          className={cn(
            "px-6 py-2",
            "text-sm font-medium",
            "border-borderColor rounded-md border",
            "hover:bg-mutedColor hover:text-bgColor",
            "transition-colors duration-300 ease-in-out"
          )}
        >
          Try again
        </button>
      </div>
    )
  }

  if (!repositories || repositories.length === 0) {
    return (
      <div className={cn("mb-10 p-6", "border-borderColor rounded-md border", "text-center")}>
        <p className="text-mutedColor">No repositories found.</p>
      </div>
    )
  }

  return (
    <>
      <span className="sr-only">Showing {repositories.length} repositories</span>

      <ul className={cn("mb-10", "border-borderColor rounded-md border")}>
        {repositories.map((repo, i) => (
          <RepositoryItem key={repo.id} repo={repo} index={i} />
        ))}
      </ul>
    </>
  )
}

function Pagination({ page, onPageChange }: { page: number; onPageChange: (page: number) => void }) {
  return (
    <nav aria-label="Repository list pagination" className="flex items-stretch gap-6">
      <span className="sr-only">Current page: {page}</span>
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
      <div aria-live="polite" aria-atomic="true">
        <RepositoryList page={page} />
      </div>
      <Pagination page={page} onPageChange={setPage} />
    </>
  )
}

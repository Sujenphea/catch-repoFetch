import { Suspense } from "react"
import useSWR from "swr"
import { Repository } from "../types/repository"
import { cn } from "../utils/utils"
import { RepositoryItem } from "./RepositoryItem"
import { RepositoryListSkeleton } from "./RepositoryListSkeleton"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

/* -------------------------------------------------------------------------- */
/*                                 components                                 */
/* -------------------------------------------------------------------------- */
function RepositoryList() {
  const { data: repositories } = useSWR<Repository[]>("/api/repositories", fetcher, {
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

/* -------------------------------------------------------------------------- */
/*                                    main                                    */
/* -------------------------------------------------------------------------- */
export default function RepositoryListWithSuspense() {
  return (
    <Suspense fallback={<RepositoryListSkeleton />}>
      <RepositoryList />
    </Suspense>
  )
}

import dynamic from "next/dynamic"
import { cn } from "../src/utils/utils"
import { RepositoryListSkeleton } from "../src/components/RepositoryListSkeleton"

// Dynamic import with SSR disabled for Suspense compatibility
const RepositoryListWithSuspense = dynamic(() => import("../src/components/RepositoryListWithSuspense"), {
  ssr: false,
  loading: () => <RepositoryListSkeleton />,
})

/* -------------------------------------------------------------------------- */
/*                                    main                                    */
/* -------------------------------------------------------------------------- */
export default function Home() {
  return (
    <main className="page">
      {/* container */}
      <div className={cn("mt-20 px-4 pb-20", "mx-auto max-w-[1280px]")}>
        {/* header */}
        <div className="mb-6">
          <h3>
            <svg
              aria-hidden="true"
              height="16"
              viewBox="0 0 16 16"
              version="1.1"
              width="16"
              data-view-component="true"
              className={cn("mr-1 inline-block", "align-text-bottom")}
            >
              <path
                d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z"
                stroke="currentColor"
              ></path>
            </svg>
            <span> Repositories </span>
          </h3>
        </div>

        {/* content */}
        <div>
          <RepositoryListWithSuspense />

          {/* pagination */}
          <nav aria-label="Pagination" className="flex items-stretch gap-6">
            <button
              aria-label="Go to previous page"
              className={cn(
                "px-12 py-3",
                "text-mutedColor text-sm font-medium",
                "border-borderColor rounded-md border",
                "hover:bg-mutedColor hover:text-bgColor",
                "transition-colors duration-300 ease-in-out"
              )}
            >
              Prev
            </button>

            <button
              aria-label="Go to next page"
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
        </div>
      </div>
    </main>
  )
}

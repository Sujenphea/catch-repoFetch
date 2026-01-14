import { Repository } from "../types/repository"
import { cn, formatRelativeTime } from "../utils/utils"

export const RepositoryItem = (props: { repo: Repository; index: number }) => {
  const { repo, index } = props

  return (
    <li key={repo.id} className={cn("p-4", index !== 0 && "border-borderColor border-t")}>
      {/* content */}
      <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between">
        {/* left: content */}
        <div className="mb-3">
          {/* title */}
          <div className={cn("mb-1", "flex items-center gap-2")}>
            {/* title */}
            <a href={repo.html_url} className={cn("text-accentColor font-semibold")}>
              {repo.name}
            </a>

            {/* repo type */}
            <span
              className={cn(
                "px-[6px]",
                "text-mutedColor text-sm font-medium",
                "border-borderColor rounded-full border"
              )}
            >
              {repo.visibility.charAt(0).toUpperCase() + repo.visibility.slice(1)}
            </span>
          </div>

          {/* description */}
          {repo.description && <p className={cn("text-mutedColor text-sm")}>{repo.description}</p>}
        </div>

        {/* right: graph placeholder */}
        <div className={cn("shrink-0", "h-auto w-[150px]", "bg-mutedColor")} aria-hidden="true"></div>
      </div>

      {/* metadata */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        {/* language */}
        {repo.language && (
          <span className="text-mutedColor text-xs whitespace-nowrap">
            <span className="mr-1 inline-block h-3 w-3 rounded-full bg-current"></span>
            <span>{repo.language}</span>
          </span>
        )}

        {/* stars */}
        <a
          href={`${repo.html_url}/stargazers`}
          aria-label={`${repo.stargazers_count.toLocaleString()} stars`}
          className="text-mutedColor text-xs whitespace-nowrap"
        >
          <svg
            aria-hidden="true"
            height="16"
            viewBox="0 0 16 16"
            version="1.1"
            width="16"
            data-view-component="true"
            className="mr-1 inline-block"
          >
            <path
              d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z"
              fill="currentColor"
            ></path>
          </svg>
          <span>{repo.stargazers_count.toLocaleString()}</span>
        </a>

        {/* license */}
        {repo.license && (
          <span aria-label={repo.license.name} className="text-mutedColor text-xs whitespace-nowrap">
            <svg
              aria-hidden="true"
              height="16"
              viewBox="0 0 16 16"
              version="1.1"
              width="16"
              data-view-component="true"
              className={cn("mr-1 inline-block")}
            >
              <path
                d="M8.75.75V2h.985c.304 0 .603.08.867.231l1.29.736c.038.022.08.033.124.033h2.234a.75.75 0 0 1 0 1.5h-.427l2.111 4.692a.75.75 0 0 1-.154.838l-.53-.53.529.531-.001.002-.002.002-.006.006-.006.005-.01.01-.045.04c-.21.176-.441.327-.686.45C14.556 10.78 13.88 11 13 11a4.498 4.498 0 0 1-2.023-.454 3.544 3.544 0 0 1-.686-.45l-.045-.04-.016-.015-.006-.006-.004-.004v-.001a.75.75 0 0 1-.154-.838L12.178 4.5h-.162c-.305 0-.604-.079-.868-.231l-1.29-.736a.245.245 0 0 0-.124-.033H8.75V13h2.5a.75.75 0 0 1 0 1.5h-6.5a.75.75 0 0 1 0-1.5h2.5V3.5h-.984a.245.245 0 0 0-.124.033l-1.289.737c-.265.15-.564.23-.869.23h-.162l2.112 4.692a.75.75 0 0 1-.154.838l-.53-.53.529.531-.001.002-.002.002-.006.006-.016.015-.045.04c-.21.176-.441.327-.686.45C4.556 10.78 3.88 11 3 11a4.498 4.498 0 0 1-2.023-.454 3.544 3.544 0 0 1-.686-.45l-.045-.04-.016-.015-.006-.006-.004-.004v-.001a.75.75 0 0 1-.154-.838L2.178 4.5H1.75a.75.75 0 0 1 0-1.5h2.234a.249.249 0 0 0 .125-.033l1.288-.737c.265-.15.564-.23.869-.23h.984V.75a.75.75 0 0 1 1.5 0Zm2.945 8.477c.285.135.718.273 1.305.273s1.02-.138 1.305-.273L13 6.327Zm-10 0c.285.135.718.273 1.305.273s1.02-.138 1.305-.273L3 6.327Z"
                fill="currentColor"
              ></path>
            </svg>
            <span>{repo.license.name}</span>
          </span>
        )}

        {/* forks */}
        <a
          href={`${repo.html_url}/forks`}
          aria-label={`${repo.forks_count.toLocaleString()} forks`}
          className="text-mutedColor text-xs whitespace-nowrap"
        >
          <svg
            aria-hidden="true"
            height="16"
            viewBox="0 0 16 16"
            version="1.1"
            width="16"
            data-view-component="true"
            className={cn("mr-1 inline-block")}
          >
            <path
              d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25 2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z"
              fill="currentColor"
            ></path>
          </svg>
          <span>{repo.forks_count.toLocaleString()}</span>
        </a>

        {/* issues */}
        <a
          href={`${repo.html_url}/issues`}
          aria-label={`${repo.open_issues_count.toLocaleString()} open issues`}
          className="text-mutedColor text-xs whitespace-nowrap"
        >
          <svg
            aria-hidden="true"
            height="16"
            viewBox="0 0 16 16"
            version="1.1"
            width="16"
            data-view-component="true"
            className={cn("mr-1 inline-block")}
          >
            <path d="M8 9.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" fill="currentColor"></path>
            <path
              d="M8 0a8 8 0 1 1 0 16A8 8 0 0 1 8 0ZM1.5 8a6.5 6.5 0 1 0 13 0 6.5 6.5 0 0 0-13 0Z"
              fill="currentColor"
            ></path>
          </svg>
          <span>{repo.open_issues_count.toLocaleString()}</span>
        </a>

        {/* updated */}
        <span className="text-mutedColor text-xs whitespace-nowrap">Updated {formatRelativeTime(repo.updated_at)}</span>
      </div>
    </li>
  )
}

import { cn } from "../src/utils/utils"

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
          <span className="sr-only">Showing 10 of 530 repositories</span>

          {/* list */}
          <ul className={cn("mb-10", "border-borderColor rounded-md border")}>
            {Array(10)
              .fill(0)
              .map((_, i) => (
                <li key={i} className={cn("p-4", i !== 0 && "border-borderColor border-t")}>
                  {/* content */}
                  <div className="flex flex-col lg:flex-row lg:items-stretch lg:justify-between">
                    {/* left: content */}
                    <div className="mb-3">
                      {/* title */}
                      <div className={cn("mb-1", "flex items-center gap-2")}>
                        {/* title */}
                        <a href="/test" className={cn("text-accentColor font-semibold")}>
                          Test-name
                        </a>

                        {/* repo type */}
                        <span
                          className={cn(
                            "px-[6px]",
                            "text-mutedColor text-sm font-medium",
                            "border-borderColor rounded-full border"
                          )}
                        >
                          Public
                        </span>
                      </div>

                      {/* description */}
                      <p className={cn("text-mutedColor text-sm")}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec lobortis iaculis quam, sed
                        volutpat sapien molestie ut. Aenean velit magna, malesuada vel neque malesuada, facilisis
                        consequat nisl.
                      </p>
                    </div>

                    {/* right: graph placeholder */}
                    <div className={cn("h-auto w-[150px]", "bg-mutedColor")} aria-hidden="true"></div>
                  </div>

                  {/* metadata */}
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                    {/* stars */}
                    <a href="/test" aria-label="2102 stars" className="text-mutedColor text-xs whitespace-nowrap">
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
                      <span>2,102</span>
                    </a>

                    {/* license */}
                    <a href="/test" aria-label="2102 license" className="text-mutedColor text-xs whitespace-nowrap">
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
                      <span>2,102</span>
                    </a>

                    {/* forks */}
                    <a href="/test" aria-label="2102 forks" className="text-mutedColor text-xs whitespace-nowrap">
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
                      <span>2,102</span>
                    </a>

                    {/* issues */}
                    <a href="/test" aria-label="2102 issues" className="text-mutedColor text-xs whitespace-nowrap">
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
                      <span>2,102</span>
                    </a>

                    {/* pulls */}
                    <a href="/test" aria-label="2102 pulls" className="text-mutedColor text-xs whitespace-nowrap">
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
                          d="M1.5 3.25a2.25 2.25 0 1 1 3 2.122v5.256a2.251 2.251 0 1 1-1.5 0V5.372A2.25 2.25 0 0 1 1.5 3.25Zm5.677-.177L9.573.677A.25.25 0 0 1 10 .854V2.5h1A2.5 2.5 0 0 1 13.5 5v5.628a2.251 2.251 0 1 1-1.5 0V5a1 1 0 0 0-1-1h-1v1.646a.25.25 0 0 1-.427.177L7.177 3.427a.25.25 0 0 1 0-.354ZM3.75 2.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm0 9.5a.75.75 0 1 0 0 1.5.75.75 0 0 0 0-1.5Zm8.25.75a.75.75 0 1 0 1.5 0 .75.75 0 0 0-1.5 0Z"
                          fill="currentColor"
                        ></path>
                      </svg>
                      <span>2,102</span>
                    </a>

                    {/* updated */}
                    <a href="/test" aria-label="updated 2102 ago" className="text-mutedColor text-xs whitespace-nowrap">
                      <span>2,102</span>
                    </a>
                  </div>
                </li>
              ))}
          </ul>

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

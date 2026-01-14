import type { NextApiRequest, NextApiResponse } from "next"
import type { Repository } from "../../src/types/repository"

const GITHUB_API_VERSION = "2022-11-28"

export default async function handler(req: NextApiRequest, res: NextApiResponse<Repository[] | { error: string }>) {
  const { page = "1", perPage = "10" } = req.query
  const url = `https://api.github.com/orgs/github/repos?sort=name&per_page=${perPage}&page=${page}`

  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": GITHUB_API_VERSION,
  }

  if (process.env.GITHUB_TOKEN) {
    headers["Authorization"] = `Bearer ${process.env.GITHUB_TOKEN}`
  }

  try {
    const response = await fetch(url, { headers })
    if (!response.ok) {
      return res.status(response.status).json({ error: `GitHub API error: ${response.status}` })
    }
    const data = await response.json()
    return res.status(200).json(data)
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch repositories" })
  }
}

export type Repository = {
  id: number
  name: string
  full_name: string
  html_url: string
  description: string | null
  visibility: string
  language: string | null
  stargazers_count: number
  forks_count: number
  open_issues_count: number
  license: {
    key: string
    name: string
  } | null
  updated_at: string
  archived: boolean
  fork: boolean
}

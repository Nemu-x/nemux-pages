import stats from '~/content/stats.json'

export interface RepoStats {
  stars: number
  downloads: number
  /** Bytes of code per language, as reported by GitHub */
  languages: Record<string, number>
  /** Downloads per release, newest first */
  releases: { tag: string; date: string; downloads: number }[]
}

const repos = stats.repos as unknown as Record<string, RepoStats>
const mergedPullRequests: Record<string, number> = stats.mergedPullRequests

const repoName = (githubUrl: string) => new URL(githubUrl).pathname.slice(1)

export function getRepoStats(githubUrl: string): RepoStats {
  return repos[repoName(githubUrl)] ?? { stars: 0, downloads: 0, languages: {}, releases: [] }
}

export function getMergedPullRequests(repo: string): number {
  return mergedPullRequests[repo] ?? 0
}

export function getTotals() {
  const all = Object.values(repos)
  const languages: Record<string, number> = {}
  for (const repo of all) {
    for (const [name, bytes] of Object.entries(repo.languages)) languages[name] = (languages[name] ?? 0) + bytes
  }
  return {
    downloads: all.reduce((sum, repo) => sum + repo.downloads, 0),
    stars: all.reduce((sum, repo) => sum + repo.stars, 0),
    languages,
  }
}

/** 32325 -> "32K", 684 -> "684". Rounds down so the number is never overstated. */
export function compactNumber(value: number): string {
  return value < 1000 ? String(value) : `${Math.floor(value / 1000)}K`
}

/** GitHub's language colors; anything else is grouped as "Other". */
const LANGUAGE_COLORS: Record<string, string> = {
  Go: '#00add8',
  Kotlin: '#a97bff',
  TypeScript: '#3178c6',
  Lua: '#5b67d8',
  JavaScript: '#f1e05a',
  CSS: '#8f5fbf',
  C: '#8b8b8b',
  Rust: '#dea584',
}

export interface LanguageShare {
  name: string
  color: string
  percent: number
}

export function languageShares(languages: Record<string, number>, minPercent = 1): LanguageShare[] {
  const total = Object.values(languages).reduce((sum, bytes) => sum + bytes, 0)
  const shown = Object.entries(languages)
    .map(([name, bytes]) => ({ name, color: LANGUAGE_COLORS[name], percent: (bytes / total) * 100 }))
    .filter(({ color, percent }) => color && percent >= minPercent)
    .sort((a, b) => b.percent - a.percent)
  const other = 100 - shown.reduce((sum, { percent }) => sum + percent, 0)
  return other >= 0.5 ? [...shown, { name: 'Other', color: '#71717a', percent: other }] : shown
}

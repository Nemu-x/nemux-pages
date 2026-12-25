import { getCollection, type CollectionEntry } from 'astro:content'

// 文章按时间排序
export function postsSort(posts: CollectionEntry<'posts'>[]) {
  return posts.slice().sort((a, b) => {
    const dateA = a.data.updatedDate ?? a.data.pubDate
    const dateB = b.data.updatedDate ?? b.data.pubDate
    // Same-day releases: higher version first (ids look like "slothclash-0-10-1").
    return dateB.getTime() - dateA.getTime() || b.id.localeCompare(a.id, 'en', { numeric: true })
  })
}

// 获取所有非草稿文章，按时间排序
export async function getAllPosts(): Promise<CollectionEntry<'posts'>[]> {
  const allPosts = await getCollection('posts')
  return postsSort(allPosts.filter((post) => !post.data.draft))
}

// 获取所有置顶文章
export async function getPinnedPosts(): Promise<CollectionEntry<'posts'>[]> {
  const allPosts = await getCollection('posts')
  const pinnedPosts = allPosts.filter((post) => post.data.pinned)
  return postsSort(pinnedPosts)
}

// 获取最新的固定数量的文章
export async function getNumPosts(size: number): Promise<CollectionEntry<'posts'>[]> {
  const allPosts = await getCollection('posts')
  return postsSort(allPosts.filter((post) => !post.data.draft)).slice(0, size)
}

// 获取标签
export async function getAllTags(): Promise<Record<string, number>> {
  const allPosts = await getAllPosts()
  const tags = allPosts.flatMap((post) => post.data.tags || [])
  return tags.reduce(
    (acc, tag) => {
      acc[tag] = (acc[tag] || 0) + 1
      return acc
    },
    {} as Record<string, number>
  )
}

// 获取project
export async function getAllProjects(): Promise<CollectionEntry<'projects'>[]> {
  const allProjects = await getCollection('projects')
  return allProjects.filter((project) => !project.data.draft).sort((a, b) => a.data.order - b.data.order)
}

/** Release posts of a project, newest first. Project ids double as post tags. */
export async function getProjectReleases(projectId: string): Promise<CollectionEntry<'posts'>[]> {
  const posts = await getAllPosts()
  return posts.filter((post) => post.data.tags?.includes(projectId) && post.data.tags.includes('release'))
}

/** "slothclash-1-0-0" -> "1.0.0" */
export function releaseVersion(post: CollectionEntry<'posts'>, projectId: string): string {
  return post.id.slice(projectId.length + 1).replaceAll('-', '.')
}

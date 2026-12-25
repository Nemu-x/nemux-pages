import type { APIRoute, GetStaticPaths } from 'astro'
import { getAllPosts, getAllProjects } from '~/lib/data'
import { renderOgImage, type OgImageOptions } from '~/lib/og'

export const getStaticPaths = (async () => {
  const [posts, projects] = await Promise.all([getAllPosts(), getAllProjects()])
  const projectIds = projects.map((project) => project.id)
  const images: Record<string, OgImageOptions> = {
    default: { title: 'Nemux', subtitle: 'Open-source apps, releases and dev notes by Nemu-x', icons: projectIds },
  }
  for (const { id, data } of projects) {
    images[`projects/${id}`] = { title: data.name, subtitle: data.tagline, icons: [id] }
  }
  for (const { id, data } of posts) {
    images[id] = { title: data.title, subtitle: data.description, icons: projectIds.filter((p) => data.tags?.includes(p)) }
  }
  return Object.entries(images).map(([id, props]) => ({ params: { id }, props }))
}) satisfies GetStaticPaths

export const GET: APIRoute<OgImageOptions> = async ({ props }) =>
  new Response(await renderOgImage(props), { headers: { 'Content-Type': 'image/png' } })

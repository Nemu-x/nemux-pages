import type { APIRoute } from 'astro'
import { generateRSS20 } from '~/lib/feed'

export const GET: APIRoute = async () =>
  new Response(await generateRSS20(), { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })

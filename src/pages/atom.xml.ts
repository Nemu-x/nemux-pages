import type { APIRoute } from 'astro'
import { generateAtom10 } from '~/lib/feed'

export const GET: APIRoute = async () =>
  new Response(await generateAtom10(), { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } })

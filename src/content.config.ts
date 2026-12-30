import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'
import { z } from 'astro/zod'
import { POSTS_CONFIG } from '~/config'
import type { CoverLayout, PostType } from '~/types'

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/posts',
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string(),
        pubDate: z.date(),
        tags: z.array(z.string()).optional(),
        updatedDate: z.date().optional(),
        author: z.string().default(POSTS_CONFIG.author),
        cover: image().optional(),
        ogImage: image().optional(),
        recommend: z.boolean().default(false),
        postType: z.custom<PostType>().optional(),
        coverLayout: z.custom<CoverLayout>().optional(),
        pinned: z.boolean().default(false),
        draft: z.boolean().default(false),
        license: z.string().optional(),
      })
      .transform((data) => ({
        ...data,
        ogImage: POSTS_CONFIG.ogImageUseCover && data.cover ? data.cover : data.ogImage,
      })),
})

const projects = defineCollection({
  loader: glob({
    pattern: '**/*.{md,mdx}',
    base: './src/content/projects',
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      description: z.string(),
      platforms: z.array(z.string()),
      order: z.number(),
      githubUrl: z.string(),
      website: z.string(),
      icon: image(),
      /** Files of the latest GitHub release; none for a website. "detect" marks the default for a platform. */
      downloads: z
        .array(
          z.object({
            os: z.string(),
            files: z.array(
              z.object({
                label: z.string(),
                file: z.string(),
                detect: z.enum(['windows', 'windows-arm', 'macos', 'linux', 'android']).optional(),
              })
            ),
          })
        )
        .default([]),
      /** App listing at F-Droid */
      fdroid: z.string().optional(),
      install: z.array(z.object({ label: z.string(), command: z.string() })).default([]),
      features: z.array(z.object({ title: z.string(), text: z.string() })),
      screenshots: z.array(z.object({ src: image(), alt: z.string() })).default([]),
      /** Shown instead of screenshots; each one opens at `<website>#/<id>`. */
      games: z.array(z.object({ id: z.string(), name: z.string(), text: z.string(), image: image() })).default([]),
      links: z.array(z.object({ label: z.string(), url: z.string() })),
      draft: z.boolean().default(false),
    }),
})

export const collections = { posts, projects }

import type { CollectionEntry } from 'astro:content'
import { useTranslations, type Locale } from './index'

/** Wikis that have a page per language: Home, Home-ru, Home-zh. */
const TRANSLATED_WIKIS = ['slothclash', 'clashfest']

export function wikiPage(project: CollectionEntry<'projects'>, page: string, locale: Locale): string {
  const suffix = locale !== 'en' && TRANSLATED_WIKIS.includes(project.id) ? `-${locale}` : ''
  return `${project.data.githubUrl}/wiki/${page}${suffix}`
}

/** Project data with the texts, labels and wiki link of the given language. */
export function localizeProject(project: CollectionEntry<'projects'>, locale: Locale): CollectionEntry<'projects'>['data'] {
  const { data, id } = project
  if (locale === 'en') return data
  const { projectText, terms } = useTranslations(locale)
  const text = projectText[id]
  if (!text) return data
  const { screenshots = [], games = [] } = text
  if (
    text.features.length !== data.features.length ||
    screenshots.length !== data.screenshots.length ||
    games.length !== data.games.length
  ) {
    throw new Error(`Translation "${locale}" of project "${id}" does not match its features, screenshots or games`)
  }
  const label = (value: string) => terms[value] ?? value
  return {
    ...data,
    tagline: text.tagline,
    description: text.description,
    features: text.features,
    screenshots: data.screenshots.map(({ src }, i) => ({ src, alt: screenshots[i] })),
    games: data.games.map((game, i) => ({ ...game, ...games[i] })),
    platforms: data.platforms.map(label),
    downloads: data.downloads.map(({ os, files }) => ({ os, files: files.map((file) => ({ ...file, label: label(file.label) })) })),
    links: data.links.map((link) => ({
      label: label(link.label),
      url: link.label === 'Wiki' && TRANSLATED_WIKIS.includes(id) ? wikiPage(project, 'Home', locale) : link.url,
    })),
  }
}

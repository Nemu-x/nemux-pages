import { withBase } from '~/lib/utils'
import { en } from './en'
import { ru } from './ru'
import { zh } from './zh'

export type Dictionary = typeof en

export const LOCALES = ['en', 'ru', 'zh'] as const
export type Locale = (typeof LOCALES)[number]

export const LOCALE_INFO: Record<Locale, { name: string; short: string; lang: string }> = {
  en: { name: 'English', short: 'EN', lang: 'en' },
  ru: { name: 'Русский', short: 'RU', lang: 'ru' },
  zh: { name: '简体中文', short: '中文', lang: 'zh-CN' },
}

const DICTIONARIES: Record<Locale, Dictionary> = { en, ru, zh }

export const useTranslations = (locale: Locale): Dictionary => DICTIONARIES[locale]

/** English lives at the root, other languages under /ru and /zh. */
export function localize(path: string, locale: Locale): string {
  if (locale === 'en') return path
  return path === '/' ? `/${locale}/` : `/${locale}${path}`
}

/** The same with the site's base, ready for an href. */
export const localePath = (path: string, locale: Locale): string => withBase(localize(path, locale))

/** Split a pathname into its locale and the path shared by all languages. */
export function splitPath(pathname: string): { locale: Locale; path: string } {
  const base = withBase('/').replace(/\/$/, '')
  const [, first, ...rest] = pathname.slice(base.length).replace(/\/$/, '').split('/')
  if (first === 'ru' || first === 'zh') return { locale: first, path: `/${rest.join('/')}` }
  return { locale: 'en', path: `/${[first, ...rest].filter(Boolean).join('/')}` }
}

/** Posts and tags exist in English only. */
export const isTranslated = (path: string) => /^\/(projects(\/.*)?|start|desync)?$/.test(path)

/** Language of the current page. Usage: getLocale(Astro.url) */
export const getLocale = (url: URL): Locale => splitPath(url.pathname).locale

/** For the pages under src/pages/[...locale]. */
export const localeStaticPaths = () =>
  LOCALES.map((locale) => ({ params: { locale: locale === 'en' ? undefined : locale }, props: { locale } }))

/** Our own strings with **bold** marks to HTML. */
export const rich = (text: string) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')

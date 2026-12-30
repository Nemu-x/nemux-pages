import type { AnalyticsConfig, CommentConfig, GithubConfig, Link, PostConfig, Site, SocialLink, TagsConfig } from '~/types'

const SIGNAL_URL = 'https://signal.me/#eu/c3YCfUJcPYiBxGtZS9qHYkgGc97Dv19zGn5pUTJ_spA0rE1c1lJCpbwPBBXvnb6-'

const TELEGRAM_URL = 'https://t.me/nemux_dev'

export const SITE: Site = {
  title: 'Nemux',
  description:
    'Open-source apps by Nemu-x: SlothClash, ClashFest, SwissKnife for MS Graph and ZeroLuck. Downloads, releases and dev notes.',
  website: 'https://nemux.dev',
  lang: 'en',
  base: '/',
  author: 'Nemu-x',
  ogImage: '/og/default.png',
  transition: false,
  themeAnimation: true,
}

/** Internal links; the names are keys of `nav` in src/i18n. */
export const HEADER_LINKS = [
  { key: 'projects', url: '/projects' },
  { key: 'desync', url: '/desync' },
  { key: 'posts', url: '/posts' },
] as const

export const FOOTER_PAGES = [
  { key: 'home', url: '/' },
  { key: 'start', url: '/start' },
  { key: 'projects', url: '/projects' },
  { key: 'desync', url: '/desync' },
  { key: 'posts', url: '/posts' },
  { key: 'tags', url: '/tags' },
] as const

export const FOOTER_LINKS: Link[] = [
  { name: 'RSS', url: '/rss.xml' },
  { name: 'Telegram', url: TELEGRAM_URL },
  { name: 'Signal', url: SIGNAL_URL },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'github',
    url: 'https://github.com/Nemu-x',
    icon: 'icon-[ri--github-fill]',
  },
  {
    name: 'telegram',
    url: TELEGRAM_URL,
    icon: 'icon-[simple-icons--telegram]',
  },
  {
    name: 'signal',
    url: SIGNAL_URL,
    icon: 'icon-[simple-icons--signal]',
  },
]

export const GITHUB_CONFIG: GithubConfig = {
  ENABLED: true,
  GITHUB_USERNAME: 'Nemu-x',
  TOOLTIP_ENABLED: true,
}

export const POSTS_CONFIG: PostConfig = {
  title: 'Posts',
  description: 'Dev notes and release announcements by Nemu-x',
  introduce: 'Short updates on what ships.',
  author: 'Nemu-x',
  homePageConfig: {
    size: 6,
    type: 'compact',
  },
  postPageConfig: {
    size: 10,
    type: 'compact',
  },
  tagsPageConfig: {
    size: 10,
    type: 'time-line',
  },
  ogImageUseCover: false,
  postType: 'metaOnly',
  imageDarkenInDark: true,
  readMoreText: 'Read more',
  prevPageText: 'Previous',
  nextPageText: 'Next',
  tocText: 'On this page',
  backToPostsText: 'Back to Posts',
  nextPostText: 'Next Post',
  prevPostText: 'Previous Post',
  recommendText: 'REC',
  wordCountView: true,
}

export const COMMENT_CONFIG: CommentConfig = {
  enabled: false,
  system: 'gitalk',
  gitalk: {
    clientID: import.meta.env.PUBLIC_GITHUB_CLIENT_ID,
    clientSecret: import.meta.env.PUBLIC_GITHUB_CLIENT_SECRET,
    repo: 'gitalk-comment',
    owner: 'Nemu-x',
    admin: ['Nemu-x'],
    language: 'en-US',
    perPage: 5,
    pagerDirection: 'last',
    createIssueManually: false,
    distractionFreeMode: false,
    enableHotKey: true,
  },
}

export const TAGS_CONFIG: TagsConfig = {
  title: 'Tags',
  description: 'All post tags',
  introduce: 'Filter posts by topic — releases, dev notes, and more.',
}

export const ANALYTICS_CONFIG: AnalyticsConfig = {
  vercount: {
    enabled: false,
  },
  umami: {
    enabled: false,
    websiteId: '',
    serverUrl: '',
  },
}

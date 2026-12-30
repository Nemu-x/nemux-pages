export const en = {
  nav: { projects: 'Projects', desync: 'Desync', posts: 'Posts', home: 'Home', start: 'Get started', tags: 'Tags', language: 'Language' },
  home: {
    title: 'Open-source apps by Nemu-x',
    description:
      'Open-source apps by Nemu-x: SlothClash, ClashFest, SwissKnife for MS Graph and ZeroLuck. Downloads, releases and dev notes.',
    lead: 'Open-source apps for private networking and IT admin work, and a few board games. Built by Nemu-x.',
    start: 'Which app do I need?',
    desync: 'YouTube without a VPN',
    facts: { downloads: 'downloads', stars: 'GitHub stars', releases: 'releases since June 2026', merged: 'PRs merged upstream' },
    latest: 'Latest',
    allPosts: 'All posts',
    postsNote: '',
    more: 'Smaller things',
    languages: 'Languages',
    languagesLead: 'All the code above, measured by GitHub.',
    upstream: 'Work on other projects',
    mergedPrs: 'merged PRs',
    year: 'A year on GitHub',
    contributions: { none: 'Rest day 🪴', one: '1 contribution 💤', many: '{n} contributions' },
  },
  projects: {
    title: 'Projects',
    description: 'Open-source projects by Nemu-x',
    lead: 'Free, open-source, and actively maintained.',
    all: 'All projects',
    download: 'Download',
    play: 'Play',
    fdroid: 'Get it on F-Droid',
    games: 'Games',
    downloadFor: 'for',
    allDownloads: 'All downloads',
    downloads: 'downloads',
    stars: 'stars on GitHub',
    screenshots: 'Screenshots',
    features: 'What it does',
    downloadsTitle: 'Downloads',
    downloadsLead: 'Always the latest release, straight from GitHub.',
    chartTitle: 'Downloads by version',
    version: 'Version',
    code: 'Under the hood',
    runsOn: 'Runs on',
    releases: 'Releases',
    allReleases: 'All',
  },
  /** Labels stored in the project files; other languages map them by the English text. */
  terms: {} as Record<string, string>,
  /** Project texts live in src/content/projects; other languages override them here. */
  projectText: {} as Record<
    string,
    {
      tagline: string
      description: string
      features: { title: string; text: string }[]
      screenshots?: string[]
      games?: { name: string; text: string }[]
    }
  >,
  more: {
    'desync': {
      kind: 'Go library',
      text: 'Gets direct TLS and QUIC connections through networks with deep packet inspection. No driver, no admin rights.',
    },
    'clash-companion': {
      kind: 'Protocol and Go library',
      text: 'Pair with and remote-control mihomo clients over your own network. No cloud, no accounts.',
    },
    'nemux-ledger': {
      kind: 'World of Warcraft addon',
      text: 'A guild companion for WoW: Forever with a readiness HUD, recipe search, raid history and a loot log.',
    },
  } as Record<string, { kind: string; text: string }>,
  upstream: {
    'getmikan/Citrus': 'Performance and stability of the proxy core behind Mikan',
    'MetaCubeX/mihomo': 'XHTTP transport for VLESS',
    'clash-verge-rev/clash-verge-rev': 'Russian localization of the app and the Windows installer',
    'PasarGuard/panel': 'XHTTP in Clash Meta subscriptions, Hysteria2 SNI fix',
  } as Record<string, string>,
  start: {
    title: 'Which app do I need?',
    description: 'Two questions, one download, and the steps to your first connection.',
    device: 'Where do you want to use it?',
    devices: { computer: 'Computer', phone: 'Android phone', tv: 'Android TV', iphone: 'iPhone or iPad' },
    subscription: 'Do you have a subscription?',
    subscriptionHint: 'A link from a VPN provider or from a friend who runs a server. The apps are clients and come without servers.',
    yes: 'Yes, I have a link',
    no: 'No',
    use: 'You need',
    guide: 'Full guide in the wiki',
    install: 'Download and install',
    installTv: 'Install ClashFest on the TV and on your phone',
    steps: {
      'computer-yes': [
        'Open **Profiles**, press **＋ Add / Import** and paste your link.',
        'Click the new profile to make it active.',
        'Choose **TUN** to cover all apps, then press **Connect**. The first time, the system asks to install a small helper service.',
      ],
      'computer-no': [
        'On the empty Home screen choose **Unblock YouTube & Discord without VPN**.',
        'Pick the services and sites you need and press **Create profile**.',
        'Press **Connect**. The picked services open directly, everything else stays as it was.',
      ],
      'phone-yes': [
        'Open the **Profiles** tab, tap **＋ Add subscription** and paste your link.',
        'Tap the new profile to make it active.',
        'On **Home**, tap the big power button and allow the VPN connection.',
      ],
      'phone-no': [
        'Add a **Desync only (no VPN)** profile.',
        'Pick YouTube, Discord and the other services you need, then press **Create**.',
        'On **Home**, tap the big power button. Android asks about a VPN connection, but no VPN server is used.',
      ],
      'tv-yes': [
        'On the TV, open **Remote control** and turn on **Allow remote control**. A QR code appears.',
        'On your phone, open ClashFest, then **Remote control**, and scan the code. Both devices must be on the same Wi-Fi.',
        'Share your subscription to the TV and turn the connection on, all from the phone.',
      ],
      'tv-no': [
        'Add a **Desync only (no VPN)** profile.',
        'Pick YouTube and the other services you need, then press **Create**.',
        'On **Home**, press the big power button and allow the VPN connection. No VPN server is used.',
      ],
    } as Record<string, string[]>,
    noSubscription:
      'Without a subscription you can use Desync. It opens YouTube, Discord and similar sites directly, but it does not work on every network.',
    aboutDesync: 'How Desync works',
    iphone: 'There is no app for iPhone and iPad yet. SlothClash and ClashFest run on Windows, macOS, Linux and Android.',
    admin: 'Looking after Microsoft 365?',
    adminLink: 'Then you want SwissKnife for MS Graph.',
  },
  desync: {
    title: 'Blocked sites, opened directly',
    pageTitle: 'Desync',
    description:
      'Desync opens YouTube, Discord and other sites on networks that filter them, without a VPN server. Built into SlothClash and ClashFest.',
    lead: 'Desync opens YouTube, Discord and other sites on networks that filter them. No VPN server, no subscription, no extra hop.',
    experimental: 'Experimental. It does not work on every network.',
    demo: {
      pause: 'Pause',
      without: 'Without Desync',
      with: 'With Desync',
      you: 'You',
      filter: 'Filter',
      site: 'Site',
      blocked: 'The filter reads the name and drops the connection.',
      passed: 'The filter sees pieces. The site puts them back together.',
      note: 'Simplified. The real strategies cut, reorder and disguise the first packets in several ways.',
    },
    how: 'How it works',
    points: [
      {
        title: 'Only the first message changes',
        text: 'Many filters read just the opening message of a connection, where the site name is visible. Desync sends the same message in a different shape. The site receives exactly what it expects.',
      },
      {
        title: 'It finds its own settings',
        text: 'Networks block in different ways, so the app tries several strategies for each service, keeps one that works, remembers it for this network and checks again later.',
      },
      {
        title: 'Everything else is left alone',
        text: 'Only the services and sites you pick go through Desync. The rest connects as usual, or through your subscription if you have one.',
      },
    ],
    limits: 'What it can’t do',
    limitPoints: [
      'Open a site whose IP address is blocked.',
      'Get around a network that freezes connections to a whole hosting range.',
      'Hide your IP address. The site sees your real one, as with any direct connection.',
    ],
    get: 'Try it',
    apps: {
      slothclash:
        'On the empty Home screen choose **Unblock YouTube & Discord without VPN**. With a subscription, turn it on in **Settings → Desync**.',
      clashfest: 'Add a **Desync only (no VPN)** profile. With a subscription, open **Desync for services** in the profile menu.',
    } as Record<string, string>,
    library: 'For developers',
    libraryText: 'The engine is an open Go library with no dependencies outside the standard library.',
    libraryLink: 'desync on GitHub',
    more: 'More in the wiki',
  },
  notFound: {
    title: 'Page not found',
    text: 'Nothing here. Just a sloth, asleep.',
    awake: 'You woke it up.',
    home: 'Back to the home page',
  },
}

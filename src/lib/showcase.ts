/** Smaller projects and upstream work shown on the home page. */

export const MORE_PROJECTS = [
  {
    name: 'desync',
    kind: 'Go library',
    description: 'Gets direct TLS and QUIC connections through networks with deep packet inspection. No driver, no admin rights.',
    url: 'https://github.com/Nemu-x/desync',
    githubUrl: 'https://github.com/Nemu-x/desync',
    icon: 'icon-[mdi--content-cut]',
  },
  {
    name: 'clash-companion',
    kind: 'Protocol and Go library',
    description: 'Pair with and remote-control mihomo clients over your own network. No cloud, no accounts.',
    url: 'https://github.com/Nemu-x/clash-companion',
    githubUrl: 'https://github.com/Nemu-x/clash-companion',
    icon: 'icon-[mdi--remote]',
  },
  {
    name: 'Nemux Ledger',
    kind: 'World of Warcraft addon',
    description: 'A guild companion for WoW: Forever with a readiness HUD, recipe search, raid history and a loot log.',
    url: 'https://www.curseforge.com/wow/addons/nemux-ledger',
    githubUrl: 'https://github.com/Nemu-x/nemux-ledger',
    icon: 'icon-[mdi--sword-cross]',
  },
]

export const UPSTREAM = [
  { repo: 'getmikan/Citrus', text: 'Performance and stability of the proxy core behind Mikan' },
  { repo: 'MetaCubeX/mihomo', text: 'XHTTP transport for VLESS' },
  { repo: 'clash-verge-rev/clash-verge-rev', text: 'Russian localization of the app and the Windows installer' },
  { repo: 'PasarGuard/panel', text: 'XHTTP in Clash Meta subscriptions, Hysteria2 SNI fix' },
]

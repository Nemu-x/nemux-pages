---
title: "🦥 SlothClash v0.12.0"
description: "ℹ️ You may be asked once to reinstall the helper service after this update: the core changed. On Windows the installer handles it; on macOS and Linux click t..."
pubDate: 2026-12-13
author: 'Nemu-x'
tags: ['slothclash', 'release']
---

[🦥 SlothClash v0.12.0](https://github.com/Nemu-x/SlothClash/releases/tag/v0.12.0) is out.

> ℹ️ **You may be asked once to reinstall the helper service** after this update: the core changed. On Windows the installer handles it; on macOS and Linux click the banner and accept the prompt.

**🛰️ Mihomo core updated to `v1.19.35`**
- New in the core: `dns.fake-ip-disable-mapping` (turns off the redir-host mapping in fake-ip mode), a configurable HTTP/2 stream receive window for XHTTP, WebSocket for GOST relay, an optional `userkey` for Snell v6 nodes.
- Fixes: DIRECT UDP no longer loops back on itself when the outbound port matches the source port (macOS), IPv6 issues in TUN, `PROCESS-NAME` / `PROCESS-PATH` rules no longer miss on Linux when a process exits during the lookup, domains are always matched in lowercase, ShadowTLS v2 works with the X25519MLKEM768 key share, TUIC applies `ech-opts`, XHTTP no longer reuses expired connections or panics when the system clock is wrong, a connection that closes before sending anything no longer makes the sniffer skip that destination, Hysteria2 share links with port hopping on IPv6 and with encoded passwords import correctly, the DNS cache forgets lookups in flight when connections are reset. mieru 3.40.0, sing-tun 0.4.30.
- All Sloth Clash core changes (XDrive, Desync, REALITY, finalmask and the rest) carry over unchanged.

**🔒 Security updates**
- The app and the core are built with Go 1.26.12, which fixes GO-2026-7049, GO-2026-7051 and GO-2026-7052 in `net/http`. `golang.org/x/net` moves to v0.64.0.
- The script editor's HTML sanitizer (DOMPurify) moves to 3.5 (GHSA-hrxw-jjj6-2g2j).


## What's Changed
* fix(deps): go1.26.12, golang.org/x/net v0.64.0, dompurify 3.5 by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/168
* test(desync): pin the core features in TestMain by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/167
* chore(core): mihomo v1.19.35 by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/166
* chore(release): 0.12.0 by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/170


**Full Changelog**: https://github.com/Nemu-x/SlothClash/compare/v0.11.0...v0.12.0

---

Downloads and full notes on GitHub: [v0.12.0](https://github.com/Nemu-x/SlothClash/releases/tag/v0.12.0)

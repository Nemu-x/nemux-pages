---
title: "🦥 SlothClash v1.1.0"
description: "Desync picks strategies by what really works"
pubDate: 2026-12-29
author: 'Nemu-x'
tags: ['slothclash', 'release']
---

[🦥 SlothClash v1.1.0](https://github.com/Nemu-x/SlothClash/releases/tag/v1.1.0) is out.

> ℹ️ **You may be asked once to reinstall the helper service** after this update: the core changed. On Windows the installer handles it; on macOS and Linux click the banner and accept the prompt.

**🎯 Desync picks strategies by what really works**
- The automatic search checks more than the page: for YouTube also the player and a video server, for Discord also the gateway and files from its CDN. It sends the same handshake as a browser, and prefers strategies that also pass with a small one, as other programs send.
- New strategies for networks where the page opened but videos did not play.
- A network that is down, a core that reloads or a full queue of decoys no longer counts against a strategy that works.
- After this update the search runs once more on every network: results are kept per core build.
- Desync library 0.3.1. Linux: a decoy that reached the server no longer breaks the connection, the core connects once more.

**🛰️ Mihomo core updated to `v1.19.36`**
- All Sloth Clash core changes carry over.

**🦊 Modern browser fingerprints**
- `chrome` and `auto` now send Chrome 155, `firefox` sends Firefox 160. The TLS fingerprint card in Settings switches back to the older ones (Compatibility). Names with a version are never changed. In Modern mode the app tells your subscription provider so with a request header.

**🔎 Failed connections**
- The Connections screen has a new tab with the connections that did not succeed. They are kept in memory only.

**🗺️ Smaller installers**
- Geo databases are no longer inside the installer. The app downloads the ones your profile needs on the first connection, so that connection needs access to the download address.

**🔧 For profile authors**
- `fallback-urls` for HTTP proxy and rule providers: the next address is tried also when an answer is a web page, is broken or has nothing usable in it. An address on another host never gets the tokens of the main one, so a mirror that needs a token has to carry it in its own address.
- `tun.udp-session-limit` (4096 by default) keeps programs with thousands of UDP sockets from using up the ports of the system.
- Sudoku v2 with the HTTP mask over plain HTTP no longer loses connections now and then.
- Health checks accept `min-bytes` and `stall`, and then read a body instead of headers only.
- `finalmask`: stricter checks of the settings, port lists in `udphop`, separate length and delay per piece in `fragment`.

**⚠️ What behaves differently**
- `support-x25519mlkem768: false` now means never. A node with this line no longer connects to servers that require the hybrid key exchange; remove the line to let the core choose.
- The compact `xdns` spelling is an error: it could not carry a connection. The profile still loads, the node does not connect, and the core log shows the current spelling.
- `xmc` works with Xray up to 26.11.9: later versions changed its format.

**🔒 Privacy**
- Download errors no longer show the subscription address.
- Redirects of a provider to another site no longer carry the subscription address or its tokens.

**🩹 Connection fixes**
- After a network change, for example from Wi-Fi to a cable, the servers of `nameserver-policy` and `proxy-server-nameserver-policy` no longer hang on connections of the old network.
- XHTTP packet-up: when a part of the upload is lost on the way, the connection now ends after 30 seconds without data instead of hanging.
- VLESS Encryption with 0-RTT on macOS and Linux: the first connections after the computer wakes up no longer fail because of an expired ticket.
- A DNS query over plain UDP that got lost is sent again after a second instead of failing after five.
- Proxy groups: a connection the app itself canceled no longer counts against the server, and one outage starts one check of the group.
- XHTTP uses less memory: closed connections are released at once.
- XHTTP: the end of an upload no longer gets lost when the connection closes right after it.
- `mux.cool`: a paused download or a closed connection no longer holds up the others, and new connections skip a link that stopped answering.

**📌 Known limitations**
- Windows on ARM64: the app is native, the core inside it is the x64 build and runs through the x64 emulation of Windows 11, as in 1.0.0.
- Windows: Desync strategies with a TCP decoy fail now and then, the cause is not known yet ([#178](https://github.com/Nemu-x/SlothClash/issues/178)).

[Code signing policy](https://github.com/Nemu-x/SlothClash/blob/main/docs/CODE_SIGNING.md) · [Privacy policy](https://github.com/Nemu-x/SlothClash/blob/main/docs/PRIVACY.md)


## What's Changed
* Core v1.19.36, modern fingerprints, failed connections, GeoData on demand by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/175
* desync v0.3.0 by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/176
* fix(desync): choose a strategy by what the service needs by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/177
* feat(core): desync v0.3.1, busy fake queue and redial fixes by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/179
* feat(desync): prefer strategies that also hide a small ClientHello by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/180
* feat(core): stricter and sturdier finalmask by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/181
* feat(core): bound the UDP sessions of TUN by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/182
* fix(core): check what a fallback address answers and keep tokens from it by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/183
* fix(core): support-x25519mlkem768: false means never by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/184
* fix(core): the Sudoku HTTP mask keeps its connections by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/185
* chore(release): 1.1.0 by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/186
* fix(core): queue and health check history without races by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/187
* fix(core): one download per XHTTP session by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/188
* fix(core): a network change resets every DNS client by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/189
* fix(core): failed connections name the proxy of a load-balance group by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/190
* fix(core): the VLESS 0-RTT ticket ends by the wall clock by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/191
* fix(core): a lost packet-up upload ends the connection by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/192
* fix(core): group failures are counted without races by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/193
* fix(core): a lost UDP DNS query is sent again by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/194
* fix(core): a closed XHTTP connection frees its TLS state by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/195
* fix(core): mux.cool sessions do not hold each other up by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/196
* fix(core): XHTTP does not lose the last data before Close by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/197
* fix(core): the core's own connections and short datagrams by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/198


**Full Changelog**: https://github.com/Nemu-x/SlothClash/compare/v1.0.0...v1.1.0

---

Downloads and full notes on GitHub: [v1.1.0](https://github.com/Nemu-x/SlothClash/releases/tag/v1.1.0)

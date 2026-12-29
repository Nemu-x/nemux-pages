---
title: "🦥 ClashFest v1.6.0"
description: "Group icons, up-to-date browser fingerprints, a Desync that picks what really works, and a much smaller download."
pubDate: 2026-12-29
author: 'Nemu-x'
tags: ['clashfest', 'release']
---

[🦥 ClashFest v1.6.0](https://github.com/Nemu-x/ClashFest/releases/tag/v1.6.0) is out.

Group icons, up-to-date browser fingerprints, a Desync that picks what really works, and a much smaller download.

## 🎨 New: icons of proxy groups

- **Groups show the `icon` from your subscription:** an `http(s)` picture, a `data:image` one, or plain text or an emoji.
- **Everywhere groups are listed:** tabs, dropdowns, profile cards, groups inside groups, the TV and the TV remote, with the VPN on or off.
- **Careful with addresses.** Icons are cached on the device, private addresses are not opened, and your subscription's tokens and headers are never sent along. If a picture does not load, the group looks as before. Country flags of nodes are not touched.

## 🕶️ Browser fingerprints

- **Settings → Network → Browser fingerprints.** *Modern*, the default, sends `chrome` as Chrome 155 and `firefox` as Firefox 160. *Compatibility* brings back Chrome 133 and Firefox 148.
- **`auto` is Chrome 155 in both.** An exact name such as `chrome133` stays as written.
- **If a server stopped connecting after the update,** try *Compatibility* first.

## 🚀 Desync 0.3.1

- **Chosen by the data that arrives.** Automatic selection no longer trusts a finished handshake. A strategy has to deliver data from every server YouTube or Discord needs.
- **It remembers the choice for each network** and has new strategies to try.
- **First connections survive a decoy that reaches the server:** the app connects once more.

## 📦 Smaller download

- **Geodata is no longer inside the APK.** It is downloaded when a profile needs it, from the source you chose or a mirror. Databases already on the device stay.
- **`geo-auto-update: true` in a profile works now,** over unmetered networks unless you allow mobile data.

## 🔋 Power and connections

- **Fewer checks with the screen off.** Servers are checked at most every 30 minutes, and not at all while the device sleeps. Open connections are not affected. Switch in Settings → Network.
- **Failed connections:** a new filter on the Connections screen shows what could not be opened, and why.
- **Rejected UDP is answered at once,** so apps that try QUIC first move on to TCP without waiting.

## 🛠️ Core and fixes

- **Core updated to mihomo 1.19.36.**
- **A broken download no longer replaces a working provider,** and the provider's token does not follow a redirect to another host.
- **The number of UDP sessions is limited,** so one app cannot use up the VPN's resources.
- **Switching between Wi-Fi and mobile data:** every DNS server is contacted anew, including those of `nameserver-policy`. Some names could wait for a timeout before.
- **A lost DNS packet costs a second, not five:** a plain UDP query is sent again, twice at most.
- **XHTTP** no longer hangs when an upload is lost on the way, keeps the end of an upload when the connection is closed, and frees the memory of a closed connection at once.
- **mux.cool:** after a network change new connections no longer join a dead one, and one stuck stream does not stop the others.
- **Fewer needless server checks:** a connection the app itself gave up no longer counts as a failure of the server.
- **Failed connections** name the right server in `load-balance` groups.
- **VLESS with `0rtt`** connects right away after the phone has slept.
- **No crash** when several groups test the same server at once.
- **More stable Sudoku** with the v2 HTTP mask, and stricter checks of FinalMask options.
- **Security hardening** in the sniffer and in Shadowsocks UDP. Updating is recommended.

## ⚠️ Before you update

- **First start with geo rules needs the internet.** If GitHub and jsDelivr are both blocked for you, import the databases by hand: Settings → Geo Data Source.
- **`support-x25519mlkem768: false` now really means off.** Xray 26.9.8 and later ask for that key exchange, so remove the line if such a server stops connecting.

## 🏢 For operators

- Subscription requests carry `X-Client-Fingerprint-Policy: modern` while the setting is *Modern*, and no such header under *Compatibility*. It is information only: nothing in the answer changes the setting.
- Icons, limits and every header: [Operator API headers](https://github.com/Nemu-x/ClashFest/wiki/Operator-API-Headers).

---

🧪 Tested on-device, Moto razr 40 (Android 15): YouTube over Wi-Fi and mobile data, DNS after a network change, Discord without voice. The core fixes are covered by tests, also with the race detector. Not tested: battery over hours, a real Android TV, Discord voice.

⚠️ Known issue: with a Desync profile, a YouTube video that is playing while the phone switches between Wi-Fi and mobile data can stop. Open the video again and it plays.

📖 Request headers and icons are in the wiki: [Operator API headers](https://github.com/Nemu-x/ClashFest/wiki/Operator-API-Headers).

## What's Changed
* chore(core): bump mihomo to v1.19.36 by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/320
* feat(core): patches 0044-0057 by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/321
* feat(geodata): download geodata on demand instead of bundling it by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/322
* feat(tls): browser fingerprint policy, Modern by default by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/323
* feat(power): slow down background checks with the screen off by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/324
* feat(connections): list connections that could not be opened by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/325
* feat(desync): desync v0.3.0, with record-version and fake.hold by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/326
* fix(core): finalmask limits and the compact xdns form by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/327
* fix(core): limit UDP sessions of the TUN, check provider downloads by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/328
* fix(reality): support-x25519mlkem768: false means off by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/329
* feat(desync): choose strategies by the data that arrives by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/330
* docs(agents): geodata on demand, desync rules, external control off by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/331
* fix(core): answer rejected UDP on the TUN by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/332
* fix(geodata): download from the chosen source by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/333
* docs(desync): where the Shorts delay comes from by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/334
* feat(geodata): keep databases up to date when the profile asks for it by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/335
* feat(desync): v0.3.1, reconnect after a fake that reached the server by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/336
* fix(core): make the closed flag of the UDP listeners atomic by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/337
* fix(sudoku): keep connections of the v2 HTTP mask from the probe timeout by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/338
* feat(proxies): show the icons of proxy groups by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/339
* chore(release): 1.6.0 by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/340
* fix(core): keep the health check history free of races by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/341
* fix(xhttp): refuse a second download of a running session by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/342
* fix(dns): drop every DNS connection when the network changes by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/343
* fix(vless): end the 0-RTT ticket by the wall clock by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/344
* fix(xhttp): end a connection whose upload was lost by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/345
* fix(group): count only failures of the server by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/347
* fix(dns): send a lost UDP query again by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/348
* fix(dns): let an idle DNS server sleep by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/349
* fix(xhttp): free the memory of closed connections by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/350
* fix(statistic): name the proxy of a load-balance group by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/351
* fix(muxcool): leave dead and stuck connections by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/346
* fix(xhttp): keep the end of an upload on close by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/352
* fix(tun): do not dial a UDP session closed while it was sniffed by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/353


**Full Changelog**: https://github.com/Nemu-x/ClashFest/compare/v1.5.1...v1.6.0

---

Downloads and full notes on GitHub: [v1.6.0](https://github.com/Nemu-x/ClashFest/releases/tag/v1.6.0)

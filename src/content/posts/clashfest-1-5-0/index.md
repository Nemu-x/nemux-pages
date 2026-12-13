---
title: "🦥 ClashFest v1.5.0"
description: "Connects by itself on TVs, keeps subscriptions fresh, moves them to a new address, and runs on mihomo 1.19.35."
pubDate: 2026-12-13
author: 'Nemu-x'
tags: ['clashfest', 'release']
---

[🦥 ClashFest v1.5.0](https://github.com/Nemu-x/ClashFest/releases/tag/v1.5.0) is out.

Connects by itself on TVs, keeps subscriptions fresh, moves them to a new address, and runs on mihomo 1.19.35.

## ⚡ New — connect automatically

Two new switches in **Settings → App**:

- **Connect when the device starts.** Connects on every start. This differs from Auto Restart, which only brings back a VPN that was running at shutdown; a TV turned off from the remote always lost it.
- **Connect when the app opens.** Works exactly like tapping Connect, including the VPN prompt the first time.
- **For panels:** `X-Auto-Connect: boot, open` (also `always` or `none`) turns these on by default for your subscription. Once the user flips a switch, their choice wins.

## 🔄 Subscriptions update on time

- **Idle TVs too.** The update timer now fires in Doze. Before, a 3-hour interval could stretch past 10 hours on a box nobody touched.
- **A failed update is retried** after 30 minutes. Before, one failure stopped the timer until the app restarted.
- **Refresh on connect.** If the timer missed an update, connecting refetches the subscription in the background. The connect itself is not delayed.
- **Quota, expiry, branding and operator policies refresh on automatic updates too.** Before, they changed only after a manual update.
- **For panels:** `X-Update-On-Connect: always` refetches on every connect.

## 🚚 New — move a subscription to a new address

- **`X-Subscription-Url`:** the new address. The client tries it once. Only if that fetch works does it switch the profile to it and show the user a short notice; otherwise nothing changes and it tries again on the next update.
- **`X-Subscription-Fallback-Url`:** a spare address. When the main one stops answering, the client fetches the spare, and if it works, the profile switches to it.
- https only. The profile keeps its name, settings and edits. You can change domains without sending each user a new link.

## 🧱 Network stack

- **`X-Network-Stack: auto` now uses the stack declared in your config** (`tun.stack`). Before, it fell back to the app's `system` default, so a fresh install never used the config's stack.

## 🧠 Core

- **mihomo 1.19.35.** Includes the IPv6 fix for the system stack, case-insensitive domains in rules, and a DNS reset when the network changes. There are no breaking config changes, and our patch series is carried over.

## 🛠️ Fixes

- **No more crash on start on Android 6–9.** This affected older TVs and boxes (#288, #307).

---

🧪 Tested on-device:
- **Moto razr 40 (Android 15):** connect, traffic through nodes, desync, both new switches.
- **Android 9 emulator:**
  - starts without the crash;
  - auto-connect from the header on app open and after a reboot;
  - the move and fallback headers against a test server;
  - `X-Network-Stack: auto` picks the config's `mixed`.

📖 New headers are in the wiki: [Operator API headers](https://github.com/Nemu-x/ClashFest/wiki/Operator-API-Headers).

## What's Changed
* fix(ui): home canvas glow only on Android 10+, fixes crash on start below by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/308
* chore(core): mihomo v1.19.35 by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/309
* fix(subscription): auto-update survives failures and Doze, refetch on connect by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/310
* feat(behavior): connect on device start and on app open, X-Auto-Connect by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/311
* feat(subscription): operator can move a subscription to a new address by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/312
* fix(tun): X-Network-Stack: auto uses the subscription's tun.stack by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/313
* chore(release): 1.5.0 by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/314


**Full Changelog**: https://github.com/Nemu-x/ClashFest/compare/v1.4.2...v1.5.0

---

Downloads and full notes on GitHub: [v1.5.0](https://github.com/Nemu-x/ClashFest/releases/tag/v1.5.0)

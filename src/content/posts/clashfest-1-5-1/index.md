---
title: "🦥 ClashFest v1.5.1"
description: "TCP tuning for the MIPS stack, hidden groups that stay hidden, and a User-Agent more panels recognize."
pubDate: 2026-12-19
author: 'Nemu-x'
tags: ['clashfest', 'release']
---

[🦥 ClashFest v1.5.1](https://github.com/Nemu-x/ClashFest/releases/tag/v1.5.1) is out.

TCP tuning for the MIPS stack, hidden groups that stay hidden, and a User-Agent more panels recognize.

## ⚡ New — TCP congestion control for the MIPS stack

- **Settings → Network → TCP congestion control:** Auto, CUBIC, Reno, BBR or BBRv3. The row is shown only while the MIPS stack is in use.
- **Auto follows the config.** It uses `tun.congestion-controller` from your subscription, and CUBIC when there is none. Your own pick wins over the config.

## 🛰️ User-Agent

Subscriptions are now requested as

`clash.meta/v1.19.35 mihomo/v1.19.35 citrus/v1.0.0-beta.4 ClashFest/1.5.1`

- **More panels recognize the app,** including those that look only for `mihomo`.
- **Citrus is named by release** instead of a list of features in brackets.
- **For panels:** the string used to start with `mihomo/`. If you match it, look for `ClashFest/` and the core version wherever they stand.

## 🛠️ Fixes

- **Hidden groups stay hidden.** Some groups with `hidden: true` were still listed on their own. You can still pick them inside the groups that include them.
- **Profile cards no longer mix up** when the list refreshes twice in a row.
- **Deleting the active profile switches to the next one right away,** with no moment without an active profile.

---

🧪 Tested on-device, Moto razr 40 (Android 15): congestion control, hidden groups with the VPN on and off, deleting the active profile while connected, and the new User-Agent against a test server.

📖 Request headers are in the wiki: [Operator API headers](https://github.com/Nemu-x/ClashFest/wiki/Operator-API-Headers).

## What's Changed
* fix(groups): never list hidden proxy groups by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/316
* fix(profiles): profile list race and active profile on deletion by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/317
* feat(subscription): name mihomo and the Citrus release in the User-Agent by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/318
* feat(tun): TCP congestion control for the mips stack by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/315
* chore(release): 1.5.1 by @Nemu-x in https://github.com/Nemu-x/ClashFest/pull/319


**Full Changelog**: https://github.com/Nemu-x/ClashFest/compare/v1.5.0...v1.5.1

---

Downloads and full notes on GitHub: [v1.5.1](https://github.com/Nemu-x/ClashFest/releases/tag/v1.5.1)

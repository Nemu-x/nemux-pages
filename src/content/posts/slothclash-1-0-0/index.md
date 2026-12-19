---
title: "🦥 SlothClash v1.0.0"
description: "🔏 The Windows installer is now signed"
pubDate: 2026-12-18
author: 'Nemu-x'
tags: ['slothclash', 'release']
---

[🦥 SlothClash v1.0.0](https://github.com/Nemu-x/SlothClash/releases/tag/v1.0.0) is out.

**🔏 The Windows installer is now signed**
- The x64 and ARM64 installers carry a digital signature from SignPath Foundation, so Windows shows a verified publisher instead of "Unknown publisher". SmartScreen may still warn for a while after a new release.
- Free code signing provided by [SignPath.io](https://about.signpath.io), certificate by [SignPath Foundation](https://signpath.org). See the [code signing policy](https://github.com/Nemu-x/SlothClash/blob/main/docs/CODE_SIGNING.md).

**🔒 Privacy**
- New switch in Settings: **Show exit IP and country flags**. When it is off, the app makes no requests to ipify.org, ipwho.is or flagcdn.com. It is on by default, as before.
- The Windows installer shows what the app sends and to whom, and offers the same choice. Upgrades remember it.
- A [privacy policy](https://github.com/Nemu-x/SlothClash/blob/main/docs/PRIVACY.md) lists the requests the app makes and how to turn them off where that is possible.

[Code signing policy](https://github.com/Nemu-x/SlothClash/blob/main/docs/CODE_SIGNING.md) · [Privacy policy](https://github.com/Nemu-x/SlothClash/blob/main/docs/PRIVACY.md)


## What's Changed
* Prepare release signing and publish the code signing policy by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/171
* Let users turn off the exit IP and flag lookups by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/172
* chore(release): 1.0.0 by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/173
* docs: credit SignPath in the READMEs by @Nemu-x in https://github.com/Nemu-x/SlothClash/pull/174


**Full Changelog**: https://github.com/Nemu-x/SlothClash/compare/v0.12.0...v1.0.0

---

Downloads and full notes on GitHub: [v1.0.0](https://github.com/Nemu-x/SlothClash/releases/tag/v1.0.0)

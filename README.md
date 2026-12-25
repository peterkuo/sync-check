# SyncCheck

[Open SyncCheck](https://peterkuo.github.io/sync-check/) · [More web apps](https://peterkuo.github.io/webApps/)

**SyncCheck** is a serverless URL telepathy spectrum quiz (`v002 · Beta`) for iPhone, iPad, Android phones and tablets, and desktop browsers. Pick from 5 spicy 5-question packs—or hit **Mix 5** to draw randomly from all 25 questions—slide your real answers from 0 to 100, and pack everything into a tiny URL hash (`#s=...` or `#m=...`). Send the link to a partner or friend to blind-guess, reveal overlapping spectrum bars with playful roasts, export a **1080×1920 (9:16) IG Story PNG card**, and hit **Counter-Quiz Them** to swap roles instantly.

## Key features

- **Zero backend, zero sign-up**: Built-in packs bit-pack all 5 scores (7 bits each = 35 bits) into **6 Base64URL characters** (`#s=<pack><6chars>.<name>`). **Mix 5** packs 5 distinct question indices (25 bits) plus 5 scores (35 bits) into **11 Base64URL characters** (`#m=<5idx><6scores>.<name>`) and auto-translates for your friend's language. Custom edited questions switch seamlessly to `#c=<Base64URL-JSON>`.
- **5 built-in packs + Mix 5 + inline customization**: Couple Soul Quiz, Bestie Roast, Foodie & Quirks, Office Survival, and Travel Buddy Check—plus **Mix 5** random draw from all 25 questions. Tap `✏️` on any card to customize the question and both pole labels.
- **All 18 languages supported**: Full UI, packs, roasts, share text, and Canvas story card in `en`, `zh-TW`, `zh-CN`, `ja`, `ko`, `es`, `pt`, `fr`, `de`, `it`, `ru`, `tr`, `ar` (RTL layout), `hi`, `bn`, `id`, `vi`, and `th`. Unsupported browser languages fall back to English.
- **Try-as-Friend-B preview**: Test your own quiz in one tap right after generating the link.
- **Local 9:16 IG Story export**: Drawn entirely on device via HTML5 Canvas (`1080×1920` PNG) with zero external fonts or images, so it works offline and supports long-press save on iOS Safari.
- **Optional subtle sound effects**: WebAudio tones triggered only after a user gesture, with a one-tap mute toggle (no silent audio keepalive).

## Privacy and page views

Quiz answers and nicknames live **only inside the URL hash fragment (`#`)** and are never uploaded to a server. Language preference, sound toggle, and your current Creator A draft stay in local browser storage (`localStorage`).

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/sync-check/`. The request uses a fixed title and a random cache buster and **excludes URL parameters, hash fragments, nicknames, answers, and actions**. Local previews, offline launches, and downloaded HTML files skip counting.

## Updates and offline use

Browser tabs check for a new release each time you open or reload the page. An installed Home Screen app keeps a separate copy — use **? → Check for updates and install** to upgrade it. Both modes work offline using their last complete copy.

To keep a fixed snapshot, press **Ctrl+S**, **⌘S**, or use **? → Download offline HTML**. The saved HTML file never updates itself even when online; download it again for newer releases.

- **iPhone / iPad**: Open in Safari → Share → **Add to Home Screen**.
- **Android**: Open in Chrome → `⋮` menu → **Install** or **Add to Home screen**.

## Version history

Open **Help (?)** and expand **Version history** while online to open or download archived older releases (`history/index.json`). Previous published releases (starting from `v001`) are archived automatically during publication.

## Development

Requires Node.js 22.15+ (or 24+) and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```

`tools/prepare-preview.mjs` prepares the preview release number and rebuilds `offline.html`. `tools/preview.mjs` serves the app locally at `http://127.0.0.1:4173/`. After release authorization, publish from clean `main` with `node tools/publish.mjs` (verifies `tools/directory-names.json`, archives previous release when present, pushes `main`, and syncs the public directory).

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Rights](docs/RIGHTS.md) · [Handoff](docs/HANDOFF.md)

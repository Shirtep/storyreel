<p align="center">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-eb6834?style=flat-square">
  <img alt="runs in your browser" src="https://img.shields.io/badge/runs%20in-your%20browser-e7ed67?style=flat-square">
  <img alt="no install" src="https://img.shields.io/badge/install-none-3987e5?style=flat-square">
  <img alt="unofficial" src="https://img.shields.io/badge/unofficial-community-555?style=flat-square">
</p>

<p align="center">
  <a href="#how-to-use">Use</a> ·
  <a href="#exporting-video">Export</a> ·
  <a href="#what-is-supported">Supported</a> ·
  <a href="#languages">Languages</a> ·
  <a href="#support-the-project">Support</a> ·
  <a href="README.es.md">🇪🇸 Español</a>
</p>

# Storyreel

**Play osu! storyboards in your browser, and export them as video at the resolution you want.**

Drop a `.osz` beatmap on the page and its storyboard plays with the song: sprites, animations, the embedded video and the background. It shows no hit circles, notes or cursor, only the animation. When you like what you see, export it as an MP4 or WebM, from 720p to 8K, at up to 120 fps.

Nothing is uploaded. The beatmap is read, drawn and encoded on your own computer.

<p align="center"><b><a href="https://shirtep.github.io/storyreel/">▶ Open Storyreel in your browser</a></b></p>

<p align="center"><a href="https://ko-fi.com/shirtep"><img src="https://ko-fi.com/img/githubbutton_sm.svg" alt="Support me on Ko-fi"></a></p>

> [!NOTE]
> Storyreel is an **unofficial** fan project. It is not made, endorsed or reviewed by ppy. "osu!" is a trademark of ppy Pty Ltd, mentioned here only to say what Storyreel works with.

<p align="center">
  <img src="docs/home.png" alt="Start screen with a beatmap open: title, artist, sprite count, epilepsy warning and a Play button, with a box below to open another beatmap" width="49%">
  <img src="docs/export.png" alt="Export dialog: resolution, width and height, frames per second, format, quality, time range and audio" width="49%">
</p>

## Highlights

| Feature | What you get |
|---|---|
| 🎬 **Storyboard only** | The animation without the gameplay: no hit objects, keys or cursor. |
| 📼 **Export to video** | MP4 (H.264, H.265, AV1) or WebM (VP9), any size from 64 px to your GPU's limit, 24 to 120 fps, with the song's audio. |
| 🎯 **Frame-exact** | Exporting draws every frame at its exact time, however heavy the storyboard, so the video never drops or repeats a frame. |
| 🎞️ **Embedded video** | Beatmaps with an intro or background video play it in sync, and it ends up in the exported file too. |
| 🔒 **100% local** | Your beatmap never leaves your computer: no uploads, no analytics. Download it and it works offline too. |
| 🌐 **5 languages** | English, 日本語, 简体中文, 한국어 and Español. More are easy to add. |

## How to use

1. **Open it** at **[shirtep.github.io/storyreel](https://shirtep.github.io/storyreel/)** in Chrome, Edge, Brave, Opera or Firefox.
2. **Or use it offline.** On this page, click **Code → Download ZIP** and unzip it, or `git clone https://github.com/Shirtep/storyreel`, then open `index.html`. Keep the `locales/` and `vendor/` folders next to it.
3. **Open a beatmap.** Drop a `.osz` file on the page, or click **browse files…**. If the set has several difficulties, Storyreel picks the most complete one, and you can switch with the **Difficulty** menu.
4. **Play.** Press **Play** (or Enter). **← Home** (or Esc) takes you back to the start screen, where you can resume, change difficulty or open another beatmap.

### Keyboard

| Key | Action |
|---|---|
| Enter | Play, on the start screen |
| Space | Play / pause |
| ← / → | Back / forward 5 seconds |
| Esc | Back to the start screen |
| E | Export as video |
| F | Fullscreen |
| C | Show the storyboard commands running right now |

## Exporting video

Press **export** (or E) while playing. You choose:

- **Resolution:** presets from 1280×720 to 7680×4320, 4:3, vertical 1080×1920, or any custom size. 4:3 storyboards are centred in 16:9 the way osu! shows them.
- **Frames per second:** 24, 30, 60 or 120.
- **Format:** MP4 with H.264, H.265 or AV1, or WebM with VP9. The list only offers what your browser and graphics card can encode at that size.
- **Quality:** normal, high or maximum. The dialog estimates the file size before you start.
- **Range:** export the whole song or just a part. The range can start before 0:00 for storyboards with an intro.
- **Audio:** AAC in MP4, Opus in WebM.

On a mid-range desktop GPU, a 7:30 song exported at 1080p60 in about two minutes, faster than real time. In Chrome, Edge and Brave you choose where to save the file first and it is written to disk as it goes. In Firefox it downloads when it's done.

> [!IMPORTANT]
> Beatmaps belong to their mappers, and the songs to their artists. If you publish an exported video, credit them and respect their rights.

## What is supported

Storyreel follows osu!lazer's storyboard rules (its source code was the reference) and was tested on several large storyboards with tens of thousands of sprites.

**Supported**
- Sprites and animations, on the Background, Pass, Foreground and Overlay layers, in 16:9 (widescreen) and 4:3.
- Every command: `F`, `M`, `MX`, `MY`, `S`, `V`, `R`, `C` and `P` (additive blending and flips), with all 35 easings, `L` loops and `[Variables]`.
- osu!'s quirks that storyboards rely on: alpha above 1 wrapping around for flicker effects, start values holding before a command begins, negative scale flipping the sprite.
- `T` triggers fired by hit sounds (`HitSound…`) and `HitObjectHit`, as if the beatmap were played perfectly.
- Embedded video (`.mp4` and other formats your browser can open), including `F` and `S` commands on it.
- Old beatmaps: image paths without an extension, and SD videos with their original colours.

**Not supported**
- Videos the browser can't open: `.avi`, `.flv` and `.wmv` are common in old beatmaps. Storyreel says so and shows the background instead.
- Storyboard sound samples (`Sample` events). The song plays, but the extra sounds don't.
- The Fail layer and the `Passing` / `Failing` triggers: playback always counts as passing.
- `UseSkinSprites` (sprites taken from the player's skin).

Tested on Brave 159 and Firefox 162 on Linux. Playback needs WebGL 2; exporting needs WebCodecs (Chromium-based browsers from version 94, such as Chrome, Edge, Brave and Opera, or Firefox 130+). Safari is untested.

## Languages

The interface follows your browser's language, and the **Language** menu on the start screen changes it.

| Language | File | State |
|---|---|---|
| English | `locales/en.js` | Reference |
| 日本語 | `locales/ja.js` | Draft, needs a review by a native speaker |
| 简体中文 | `locales/zh.js` | Draft, needs a review by a native speaker |
| 한국어 | `locales/ko.js` | Draft, needs a review by a native speaker |
| Español | `locales/es.js` | Complete |

**To add or fix a language:** copy `locales/en.js` to `locales/<code>.js`, translate the values (keep every `{placeholder}`), and add a `<script src="locales/<code>.js">` line to the `<head>` of `index.html`. Missing keys fall back to English. Pull requests are welcome, especially reviews of the Japanese, Chinese and Korean drafts.

## How it works

Everything is plain HTML and JavaScript, with no build step:

- **`index.html`** holds the whole app: a small ZIP reader, the `.osu` / `.osb` parser, a WebGL 2 renderer that draws thousands of sprites per frame, the clock that keeps the picture in sync with the audio (the song is decoded whole with Web Audio, so jumping around the timeline stays exact), and the exporter.
- **`locales/`** holds one file per interface language.
- **`vendor/`** holds [Mediabunny](https://github.com/Vanilagy/mediabunny), which writes the MP4 and WebM files, and its AAC encoder. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

The picture depends only on the time, so the player and the exporter draw with the same code. While playing, the clock follows the audio. While exporting, it steps exactly one frame at a time and waits for any image that hasn't loaded yet. The browser's WebCodecs API encodes each frame, using the GPU when it can.

## Support the project

Storyreel is free. If it's useful to you, you can buy me a coffee on **[Ko-fi](https://ko-fi.com/shirtep)**. Reporting bugs, sharing beatmaps that don't look right, and reviewing translations help just as much.

## License

[MIT](LICENSE) © Shirtep. Third-party files keep their own licenses: see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

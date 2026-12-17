# Third-party notices

Storyreel's own code is under the [MIT License](LICENSE). It ships, unmodified, the following third-party files, each under its own license.

## Mediabunny 1.66.8

- **File:** `vendor/mediabunny.min.js`
- **Used for:** writing MP4 and WebM files (muxing) and reading embedded videos.
- **License:** Mozilla Public License 2.0, full text in [`vendor/LICENSE-mediabunny.txt`](vendor/LICENSE-mediabunny.txt).
- **Source:** <https://github.com/Vanilagy/mediabunny>. Copyright (c) 2026-present, Vanilagy and contributors.

## @mediabunny/aac-encoder 1.66.8

- **File:** `vendor/mediabunny-aac-encoder.min.js`
- **Used for:** AAC audio in MP4 exports, in browsers without a built-in AAC encoder (Chrome on Linux, Firefox).
- **License:** Mozilla Public License 2.0 (same text as above). It contains a WebAssembly build of FFmpeg's AAC encoder, licensed under the GNU Lesser General Public License 2.1 or later, with no GPL, version 3 or nonfree components. FFmpeg's license files are in [`vendor/ffmpeg/`](vendor/ffmpeg/).
- **Source:** <https://github.com/Vanilagy/mediabunny/tree/main/packages/aac-encoder>, with the build steps to rebuild it against a modified FFmpeg; FFmpeg itself at <https://ffmpeg.org>.

## osu! and osu!framework

Storyreel contains no osu! code, but its storyboard behaviour follows osu!lazer's implementation, and its easing curves are ported from osu!framework's `DefaultEasingFunction`.

- **Source:** <https://github.com/ppy/osu> and <https://github.com/ppy/osu-framework>
- **License:** MIT, Copyright (c) ppy Pty Ltd <contact@ppy.sh>

> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

"osu!" is a trademark of ppy Pty Ltd. Storyreel is an unofficial fan project, not made or endorsed by ppy.

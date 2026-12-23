<div align="center">

# Nebula

### A glass theme for Spotify that turns the album cover into light

Every color on screen comes from the song that is playing, and cross-fades when the track changes.

[![Spicetify](https://img.shields.io/badge/Spicetify-2.46%2B-1ed760?style=for-the-badge)](https://spicetify.app)
[![Spotify](https://img.shields.io/badge/Spotify-1.2.9x%20%E2%80%93%201.3.x-1db954?style=for-the-badge&logo=spotify&logoColor=white)](https://www.spotify.com/download)
[![Stars](https://img.shields.io/github/stars/nytrek/spicetify-nebula?style=for-the-badge&color=white)](https://github.com/nytrek/spicetify-nebula/stargazers)
[![License](https://img.shields.io/badge/license-MIT-white?style=for-the-badge)](LICENSE)

**[Install](#installation)** · **[Features](#features)** · **[Settings](#settings)** · **[Troubleshooting](#troubleshooting)**

<img src="assets/cover-light.webp" alt="Nebula changing its colors as the song changes" width="100%">

<sub>Three songs, three moods. Nothing here is a preset: the light comes from the cover, and so does the accent when <b>Accent color</b> is set to <i>From cover</i>.</sub>

</div>

<br>

## Why Nebula

- **It follows your music.** The artwork becomes a soft light behind the whole app, and bars, ring and highlights can take their color from it.
- **It has its own lyrics.** A full-screen karaoke view in the style of Apple Music, plus synced lyrics in the right panel.
- **It moves, but it stays light.** Snake progress bars, a morphing play button and a welcome screen, profiled so they still run on integrated GPUs.
- **Everything is optional.** One settings panel turns each effect on or off, in six languages.

<br>

## Features

### Karaoke lyrics

<img src="assets/lyrics.webp" alt="Full-screen karaoke lyrics" width="100%">

- The current line fills up **letter by letter** (or word by word), and held words grow and glow.
- **Click a line** to jump to it, or drag the seek bar under the cover.
- Press <kbd>F</kbd> for real full screen. The pointer and buttons fade away while you watch.
- Shuffle, repeat, like, volume and **what plays next** sit right under the cover, and <kbd>←</kbd> <kbd>→</kbd> jump five seconds.
- The view follows the tone: with *Frost* the stage is the same neutral frosted glass as the rest of the app.
- The same synced lyrics sit **under the cover in the right panel**.
- Three text sizes. Uses Spotify's own lyrics, and can be turned off if you prefer another lyrics extension.

### A player that moves

<img src="assets/player.webp" alt="Snake progress bar in the player dock" width="100%">

Snake progress and volume bars that flatten when the music pauses, a play button that morphs, and a cover shaped like a Material 3 "cookie" inside a progress ring.

### Welcome and Home

<table>
  <tr>
    <td width="50%"><img src="assets/welcome.webp" alt="Welcome screen"></td>
    <td width="50%"><img src="assets/settings.jpg" alt="Nebula settings"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Welcome</b>: a greeting with your name, in 18 languages</sub></td>
    <td align="center"><sub><b>Settings</b>: every effect has a switch</sub></td>
  </tr>
</table>

### Studio layout

<table>
  <tr>
    <td width="50%"><img src="assets/studio-home.jpg" alt="Studio layout: home"></td>
    <td width="50%"><img src="assets/studio-lyrics.jpg" alt="Full-screen lyrics with the Frost tone"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Studio</b> with the <i>Frost</i> tone: neutral frosted glass, whatever is playing</sub></td>
    <td align="center"><sub>Full-screen lyrics follow the tone</sub></td>
  </tr>
</table>

<img src="assets/studio-artist.jpg" alt="Studio layout: artist page with a round photo" width="100%">

Switch it on in settings under **Appearance → Layout**. Classic stays the default.

### Every page

<table>
  <tr>
    <td width="33%"><img src="assets/liked.jpg" alt="Playlist page"></td>
    <td width="33%"><img src="assets/artist.jpg" alt="Artist page"></td>
    <td width="33%"><img src="assets/album.jpg" alt="Album page"></td>
  </tr>
  <tr>
    <td align="center"><sub>Playlists</sub></td>
    <td align="center"><sub>Artists</sub></td>
    <td align="center"><sub>Albums</sub></td>
  </tr>
</table>

Home, playlists, albums, artist pages, search, the queue, the Marketplace and [Full App Display](https://github.com/spicetify/cli/wiki/Extensions#full-app-display) all get the same glass treatment.

### And also

- **Two layouts.** *Classic* keeps Spotify's shell. *Studio* rebuilds it: Home, Search, Liked Songs and Recents in a labelled sidebar, compact page headers with a round artist photo, pill buttons, glass browse tiles and a clean, classic player bar.
- **Two styles, four tones.** The clean *Nebula* look or the violet *Aurora v1*, in frost (neutral gray frosted glass that barely takes color from the cover), normal, dark or OLED black.
- **Smooth song changes.** The background cross-fades from one cover to the next, and a skip in the middle of a fade starts from what is on screen instead of jumping.
- **Less noise.** The Jam invite, the recommendations notice and upgrade or install buttons are hidden (one switch brings them back).
- **You always know where you are.** The playing track is highlighted in every list and the open playlist, album or artist is marked in the library.
- **Accent from the cover.** Keep bars, ring and highlights white, or let them take a color from the artwork.
- **Dynamic background.** Moving cover light, a breathing aurora, twinkling stars and the odd shooting star.
- **Home header.** Your profile photo inside a wavy ring, with a greeting for the time of day.

<br>

## Installation

> [!IMPORTANT]
> Nebula needs [Spicetify](https://spicetify.app) and Spotify **1.2.9x** or newer. Spotify 1.3.x needs Spicetify **2.46** or newer.

### Option 1: Marketplace

Open **Marketplace → Themes**, search for **Nebula** and click **Install**.

### Option 2: Manual

Clone the repository into your Spicetify `Themes` folder, then enable it.

<details open>
<summary><b>Linux / macOS</b></summary>

```bash
git clone https://github.com/nytrek/spicetify-nebula "$(spicetify path userdata)/Themes/Nebula"
spicetify config current_theme Nebula color_scheme Nebula inject_theme_js 1
spicetify apply
```

</details>

<details>
<summary><b>Windows (PowerShell)</b></summary>

```powershell
git clone https://github.com/nytrek/spicetify-nebula "$(spicetify path userdata)\Themes\Nebula"
spicetify config current_theme Nebula color_scheme Nebula inject_theme_js 1
spicetify apply
```

</details>

### Update

For a manual install (the same commands work in PowerShell):

```bash
git -C "$(spicetify path userdata)/Themes/Nebula" pull
spicetify apply
```

### Uninstall

```bash
spicetify config current_theme "" color_scheme ""
spicetify apply
```

<br>

## Settings

Open your **profile menu → Nebula settings** (or press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>N</kbd>). Changes apply instantly and are remembered, and **Reset to defaults** at the bottom brings everything back.

| Section | Option | Choices | Default |
| :-- | :-- | :-- | :-- |
| Appearance | Layout | Classic · Studio | Classic |
| | Style | Nebula · Aurora v1 | Nebula |
| | Tone | Frost · Normal · Dark · OLED | Normal |
| | Accent color | White · From cover | White |
| | Hide promotions | On · Off | On |
| | Respect reduced motion | On · Off | Off |
| Home | Welcome | On · Off | On |
| | Home header | On · Off | On |
| Background | Background | Static · Dynamic | Dynamic |
| | Shooting stars | On · Off | On |
| | Extra effects | On · Off | On |
| Right panel | Now playing | Cover + ring · Video / canvas | Cover + ring |
| | Lyrics in right panel | On · Off | On |
| | Focused panel | On · Off | On |
| Lyrics | Nebula lyrics | On · Off | On |
| | Karaoke | By letter · By word · Off | By letter |
| | Lyrics size | Small · Medium · Large | Medium |

Everything is on by default. **Dynamic** background adds the moving cover, breathing aurora and twinkling stars, and **Extra effects** adds a breathing halo under the player and a slow zoom on artist photos. On older or low-power machines, set Background to *Static* and turn Extra effects off.

### Shortcuts

| Where | Key | Action |
| :-- | :-- | :-- |
| Anywhere | <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>N</kbd> | Open Nebula settings |
| Lyrics | <kbd>F</kbd> | Real full screen |
| Lyrics | <kbd>←</kbd> <kbd>→</kbd> | Jump five seconds back or forward |
| Lyrics | <kbd>+</kbd> <kbd>-</kbd> | Bigger or smaller text |
| Lyrics | <kbd>Esc</kbd> | Close |
| Lyrics | Click a line | Jump to that line |
| Lyrics | Mouse wheel | Scroll freely (synced lyrics snap back after a few seconds) |

<br>

## Performance

Nebula was profiled inside Spotify with Chromium traces:

- **No live full-screen blur.** The cover arrives already blurred at 64 px and the browser upscales it.
- **Almost nothing loops.** A running `transform` animation makes Spotify recompute hundreds of `IntersectionObserver`s every frame, so shooting stars only animate while they fly.
- **Karaoke is handed to CSS once per line**, and only runs while lyrics are visible and music is playing.
- **Fixes a Spotify bug** where a hidden loading spinner spins forever and keeps the main thread busy while idle.
- **Quiet in the background.** The slow background loops stand still while another window has the focus.

On older or low-power machines, set **Background** to *Static* and turn **Extra effects** off.

<br>

## Compatibility

| | |
| :-- | :-- |
| Spotify | 1.2.9x to 1.3.x. Developed on 1.3.4; earlier versions of the theme were also tested on 1.2.96 and 1.3.8 |
| Spicetify | 2.40 or newer; 2.46 or newer for Spotify 1.3.x |
| Platforms | Linux, Windows, macOS |
| Languages | Greeting in 18 languages; settings and lyrics UI in English, Spanish, Portuguese, French, German and Italian |
| Works with | Full App Display |

Other lyrics extensions (Beautiful Lyrics, Spicy Lyrics, lyrics-plus) work too. Turn off **Nebula lyrics** to avoid two lyrics views.

<br>

## Troubleshooting

<details open>
<summary><b>Only part of the theme loads, or it stopped working (most common)</b></summary>

This almost always means Spotify updated and silently removed Spicetify's patches, or Spicetify is older than the Spotify build. On Windows especially, Spotify auto-updates in the background and un-patches itself.

Update Spicetify, then re-apply over the new Spotify:

```
spicetify update
spicetify backup apply
```

`spicetify -v` should report **2.46 or newer** (needed for Spotify 1.3.x). If Spotify keeps auto-updating and reverting, re-run `spicetify backup apply` after it does.
</details>

<details>
<summary><b>The theme loads but there is no ambient cover, welcome or lyrics</b></summary>

`theme.js` is not being injected. Run `spicetify config inject_theme_js 1` and `spicetify apply`.
</details>

<details>
<summary><b>An old snippet or theme is still visible</b></summary>

Remove any Marketplace snippet that styles the same elements, and make sure no other theme's `user.css` is active.
</details>

<details>
<summary><b>Spotify feels slow</b></summary>

Set **Background** to *Static* and turn off **Extra effects**. Heavy third-party extensions with animated backgrounds can also be the cause.
</details>

<details>
<summary><b>Something looks broken after a Spotify update</b></summary>

Spotify changes its class names from time to time. First `spicetify update`, then `spicetify backup apply`. If something is still off, open an issue with a screenshot and your Spotify and Spicetify versions (`spicetify -v`).
</details>

<br>

## Support the project

If Nebula made your Spotify a little nicer, **leave a star**. It is what makes the theme show up for other people.

<p>
  <a href="https://github.com/nytrek/spicetify-nebula"><img src="https://img.shields.io/github/stars/nytrek/spicetify-nebula?style=social" alt="Star on GitHub"></a>
  &nbsp;
  <a href="https://github.com/nytrek"><img src="https://img.shields.io/github/followers/nytrek?style=social&label=Follow%20%40nytrek" alt="Follow @nytrek"></a>
</p>

Found a bug or have an idea? [Open an issue](https://github.com/nytrek/spicetify-nebula/issues) with a screenshot and the output of `spicetify -v`.

## Contributing

Issues and pull requests are welcome. See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for the project layout, how to debug inside Spotify and the performance rules the theme follows.

## Credits

- The snake progress bar and cookie cover follow Google's **Material 3 Expressive** and the [caelestia](https://github.com/caelestia-dots) shell.
- The lyrics view is inspired by **Apple Music**.
- Typography: [Inter](https://rsms.me/inter/) by Rasmus Andersson.

## License

[MIT](LICENSE)

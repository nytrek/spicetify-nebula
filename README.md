<div align="center">

# Nebula

### A glass theme for Spotify that turns the album cover into light

Two layouts, four tones and its own karaoke lyrics. Every color on screen comes from the song that is playing.

[![Version](https://img.shields.io/badge/version-2.0.0-white?style=for-the-badge)](https://github.com/nytrek/spicetify-nebula/commits/main)
[![Spicetify](https://img.shields.io/badge/Spicetify-2.46%2B-1ed760?style=for-the-badge)](https://spicetify.app)
[![Spotify](https://img.shields.io/badge/Spotify-1.2.9x%20%E2%80%93%201.3.x-1db954?style=for-the-badge&logo=spotify&logoColor=white)](https://www.spotify.com/download)
[![Stars](https://img.shields.io/github/stars/nytrek/spicetify-nebula?style=for-the-badge&color=white)](https://github.com/nytrek/spicetify-nebula/stargazers)
[![License](https://img.shields.io/badge/license-MIT-white?style=for-the-badge)](LICENSE)

**[Install](#installation)** · **[Layouts](#two-layouts)** · **[Tones](#four-tones)** · **[Lyrics](#karaoke-lyrics)** · **[Settings](#settings)** · **[Troubleshooting](#troubleshooting)**

<img src="assets/hero.webp" alt="Nebula cross-fading its colors as three songs play one after another" width="100%">

<sub>Three songs in a row. Nothing here is a preset: the light behind the app is the cover of the track that is playing, and it cross-fades when the track changes.</sub>

</div>

<br>

## Why Nebula

- **It follows your music.** The artwork becomes a soft light behind the whole app, and bars, rings and highlights can take their color from it.
- **It does not have to look like Spotify.** The *Studio* layout moves navigation into a labelled sidebar and rebuilds headers, lists, cards and the player bar.
- **It has its own lyrics.** A full-screen karaoke view that fills each line as it is sung, plus synced lyrics under the cover in the right panel.
- **Everything is optional.** One settings panel switches every effect on or off, in six languages.

<br>

## Two layouts

<table>
  <tr>
    <td width="50%"><img src="assets/studio-artist.jpg" alt="Studio layout: artist page with a round photo, labelled sidebar and a straight player bar"></td>
    <td width="50%"><img src="assets/classic.jpg" alt="Classic layout: Spotify's own shell with Nebula's glass and snake progress bar"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Studio</b>: Home, Search, Liked Songs and Recents in the sidebar, round artist photos, pill buttons, a clean player bar</sub></td>
    <td align="center"><sub><b>Classic</b>: Spotify's own shell in glass, with the snake progress bar</sub></td>
  </tr>
</table>

Classic is the default. Switch in settings under **Appearance → Layout**.

<br>

## Four tones

<table>
  <tr>
    <td width="50%"><img src="assets/tone-normal.jpg" alt="Normal tone"></td>
    <td width="50%"><img src="assets/tone-frost.jpg" alt="Frost tone"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Normal</b>: the cover at full strength</sub></td>
    <td align="center"><sub><b>Frost</b>: neutral frosted glass that looks the same whatever is playing</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/tone-dark.jpg" alt="Dark tone"></td>
    <td width="50%"><img src="assets/tone-oled.jpg" alt="OLED tone"></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Dark</b>: the same light, dimmed</sub></td>
    <td align="center"><sub><b>OLED</b>: a black background for OLED screens</sub></td>
  </tr>
</table>

### Frost, page by page

<table>
  <tr>
    <td width="33%"><img src="assets/frost-artist.jpg" alt="Frost: artist page"></td>
    <td width="33%"><img src="assets/frost-album.jpg" alt="Frost: album page with the playing track highlighted"></td>
    <td width="33%"><img src="assets/frost-search.jpg" alt="Frost: browse tiles"></td>
  </tr>
  <tr>
    <td align="center"><sub>Artists</sub></td>
    <td align="center"><sub>Albums and playlists</sub></td>
    <td align="center"><sub>Search</sub></td>
  </tr>
</table>

<br>

## Karaoke lyrics

<img src="assets/lyrics.webp" alt="Full-screen karaoke lyrics filling each line letter by letter" width="100%">

- The current line fills up **letter by letter** (or word by word), and held words grow and glow.
- **Click a line** to jump to it, or drag the seek bar under the cover.
- Shuffle, repeat, like, volume and **what plays next** sit under the cover.
- Press <kbd>F</kbd> for real full screen. The pointer and corner buttons fade away while you watch.
- The same synced lyrics sit **under the cover in the right panel**.
- Three text sizes. It uses Spotify's own lyrics, and can be turned off if you prefer another lyrics extension.

<table>
  <tr>
    <td width="50%"><img src="assets/frost-lyrics.jpg" alt="Full-screen lyrics with the Frost tone"></td>
    <td width="50%"><img src="assets/settings.jpg" alt="Nebula settings panel"></td>
  </tr>
  <tr>
    <td align="center"><sub>The lyrics view follows the tone. This is <b>Frost</b></sub></td>
    <td align="center"><sub><b>Settings</b>: every effect has a switch</sub></td>
  </tr>
</table>

<br>

## A player that moves

<img src="assets/player.webp" alt="Snake progress bar that flattens when the music pauses" width="100%">

In the Classic layout the progress and volume bars are a moving wave that flattens when the music pauses. The play button morphs between its two shapes, and the cover in the right panel is a Material 3 "cookie" inside a progress ring.

<table>
  <tr>
    <td width="50%"><img src="assets/welcome.webp" alt="Welcome screen greeting the user by name"></td>
    <td width="50%" valign="middle">
      <b>Welcome.</b> A greeting with your name when Spotify opens, in 18 languages.<br><br>
      <b>Home header.</b> Your profile photo inside a wavy ring, with a greeting for the time of day.<br><br>
      <b>Shooting stars.</b> Now and then one crosses the background while music plays.
    </td>
  </tr>
</table>

<br>

## And also

- **Smooth song changes.** The background cross-fades from one cover to the next, and a skip in the middle of a fade starts from what is on screen instead of jumping.
- **Accent from the cover.** Keep bars, ring and highlights white, or let them take a color from the artwork.
- **You always know where you are.** The playing track is highlighted in every list, and the open playlist, album or artist is marked in the library.
- **Less noise.** The Jam invite, the recommendations notice and upgrade or install buttons are hidden. One switch brings them back.
- **A focused right panel.** Cover, lyrics and what plays next; related videos, artist bio and credits are tucked away.
- **Two styles.** The clean *Nebula* look, or the violet *Aurora v1* with gradient titles.
- **Every page.** Home, playlists, albums, artists, search, the queue, the Marketplace and [Full App Display](https://github.com/spicetify/cli/wiki/Extensions#full-app-display) get the same glass.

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

Open your **profile menu → Nebula settings**, press <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>N</kbd>, or use the entry at the bottom of the Studio sidebar. Changes apply instantly and are remembered. **Reset to defaults** at the bottom brings everything back.

| Section | Option | Choices | Default |
| :-- | :-- | :-- | :-- |
| Appearance | Layout | Classic · Studio | Classic |
| | Style | Nebula · Aurora v1 | Nebula |
| | Tone | Frost · Normal · Dark · OLED | Normal |
| | Accent color | White · From cover | White |
| | Respect reduced motion | On · Off | Off |
| | Hide promotions | On · Off | On |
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

**Dynamic** background adds the moving cover, a breathing aurora and twinkling stars. **Extra effects** adds a breathing halo under the player and a slow zoom on artist photos. *Frost* keeps the background still on purpose.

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

Nebula was profiled inside Spotify with Chromium traces, and the rules it follows came out of those traces:

- **No live full-screen blur.** The cover arrives already blurred at 64 px and the browser upscales it.
- **Almost nothing loops.** A running `transform` animation makes Spotify recompute hundreds of `IntersectionObserver`s every frame, so shooting stars only animate while they fly.
- **Karaoke is handed to CSS once per line**, and a line change only restyles the lines around it.
- **Fixes a Spotify bug** where a hidden loading spinner spins forever and keeps the main thread busy while idle.
- **Quiet in the background.** The slow background loops stand still while another window has the focus.

On older or low-power machines, set **Background** to *Static* and turn **Extra effects** off.

<br>

## Compatibility

| | |
| :-- | :-- |
| Spotify | 1.2.9x to 1.3.x. Developed on 1.3.4 for Linux; earlier versions of the theme were also tested on 1.2.96 and 1.3.8 |
| Spicetify | 2.40 or newer; 2.46 or newer for Spotify 1.3.x |
| Platforms | Linux, Windows, macOS |
| Languages | Greeting in 18 languages; settings and lyrics in English, Spanish, Portuguese, French, German and Italian |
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
- Screenshots show Spotify's *All Out 2010s* playlist and *After Hours* by The Weeknd. Album artwork belongs to its owners.

## License

[MIT](LICENSE)

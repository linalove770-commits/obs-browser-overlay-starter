# OBS Browser Overlay Starter

A lightweight local OBS Browser Source overlay with a separate control dock.
It includes a customizable countdown/count-up timer, persistent settings, and a no-server setup for streamers who want a simple starting point.

![OBS Browser Overlay Starter — countdown demo](screenshots/demo.gif)

> Code is licensed under MIT. Demo assets are included only as placeholders. Premium themes, artwork, music, and commercial overlay packs are not included in this repository.

## Why this exists

OBS overlays are often distributed as locked asset packs or require web hosting. This starter keeps the core pattern transparent and local: a browser-source overlay, a private control dock, and simple message passing between them. It is meant as an educational and reusable base for streamers, educators, and creators who want to understand or customize their own local overlays.

## Features

- Local OBS Browser Source overlay
- Separate OBS Custom Browser Dock control panel
- Countdown and count-up timer
- Start, pause, and reset controls
- Editable label, colors, and font size
- Settings persisted with localStorage
- No server, build step, or login required

## Preview

| Overlay (Browser Source) | Control dock |
|---|---|
| ![Overlay](screenshots/overlay-preview.png) | ![Control dock](screenshots/control-dock-preview.png) |

## Quick start

1. Download the repository as a ZIP (or `git clone` it).
2. Open `overlay/obs_control.html` in your browser — this is the control panel.
3. Open `overlay/obs_timer.html` in another tab or window — this is the overlay. The control panel status turns to **Overlay connected**.
4. Change the time and label, click **Save & Apply**, then **Start**. The overlay updates live.

Both pages talk to each other through the browser's `BroadcastChannel`, so they must run in the same browser (or the same OBS instance).

## OBS setup

See **[docs/obs-setup.md](docs/obs-setup.md)** for the full walkthrough. Short version:

- Add `overlay/obs_timer.html` as a **Browser Source** (Local file, 1920×1080).
- Add `overlay/obs_control.html` as a **Custom Browser Dock** (`View → Docks → Custom Browser Docks`).

## Customization

Colors, font size, label, and background are editable from the control dock. For CSS-level tweaks, see **[docs/customization.md](docs/customization.md)**.

## File structure

```text
obs-browser-overlay-starter/
├── overlay/
│   ├── obs_timer.html     # the on-stream overlay (Browser Source)
│   └── obs_control.html   # the private control dock
├── assets/sample-bg.svg   # optional demo background (our own)
├── docs/                  # setup, customization, architecture, roadmap
├── screenshots/           # preview images
└── scripts/validate.mjs   # repo sanity check (no dependencies)
```

## Roadmap

See **[docs/roadmap.md](docs/roadmap.md)**. Highlights: import/export settings as JSON, accessible color presets, keyboard shortcuts, a reduced-motion mode, and community theme examples.

## License

Code is licensed under the [MIT License](LICENSE). Demo assets are placeholders only.

## Themed packs

This repository is the free, code-focused starter. Polished themed scene packs (starting soon / BRB / ending screens, artwork, music, and presets) are maintained separately and are not part of this repository.

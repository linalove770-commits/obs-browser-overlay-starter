# Architecture

Two standalone HTML files, no backend, no build step.

## Components

- **`overlay/obs_timer.html`** — the viewer-visible layer. Transparent background;
  renders the timer and label. Added to OBS as a Browser Source.
- **`overlay/obs_control.html`** — the private control dock. Never shown on stream.
  Sends settings and commands.

## Communication

The two pages talk over the browser's **`BroadcastChannel`** (channel name
`obs-overlay-starter`). This is local to one browser/OBS instance — nothing goes
over the network.

Message shapes:

| Direction | `kind` | Payload |
|-----------|--------|---------|
| control → overlay | `settings` | `{ settings: {...} }` — appearance, label, mode, duration |
| control → overlay | `command` | `{ action: start / pause / reset }` |
| control ↔ overlay | `ping` / `pong` | connection check |
| overlay → control | `overlay-online` | announced on load |

The control dock pings periodically; the overlay replies with `pong`. The dock
shows **Overlay connected** while pongs keep arriving.

## Persistence

Settings are stored in **`localStorage`** under the key `obs-overlay-starter:v1`
as JSON. The control dock writes on **Save & Apply**; both pages read it on load,
so settings survive a refresh.

The running timer itself is **not** persisted across reloads — on load the overlay
shows the configured start value, paused. (Persisting a running timer across
reloads is a roadmap idea.)

## Why no backend

Everything a single streamer needs here fits in two local files: rendering, state,
and message passing are all built into the browser. No server means nothing to
host, secure, or keep running.

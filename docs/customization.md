# Customization

Most options are available in the control dock and saved automatically.

## From the control dock

- **Label** — text under the timer (for example, "Starting soon"). Leave it empty to hide it.
- **Mode** — countdown (from your start time to 0) or count up (from 0).
- **Minutes / Seconds** — the countdown start time.
- **Text color** — timer and label color.
- **Background** + **opacity** — the box behind the timer.
- **Font size** — timer size in pixels (the label scales with it).

Click **Save & Apply** to store settings (in `localStorage`) and push them to the overlay.

## In CSS

Open `overlay/obs_timer.html` and edit the `<style>` block:

- `#box` — padding, `border-radius`, and `box-shadow` of the background box.
- `#time` — `font-family`, `font-weight`, `letter-spacing`, and `text-shadow`.
- `#label` — label styling.

Values set from the control dock (color, font size, background) are applied at
runtime and override the matching CSS defaults.

## Optional background

`assets/sample-bg.svg` is a simple background we made for demos. The overlay
itself is transparent and does **not** require it — use it as a separate OBS
image source, or as a starting point for your own art.

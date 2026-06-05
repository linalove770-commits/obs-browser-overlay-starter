# OBS Setup

This overlay is two local HTML files: the **overlay** (visible on stream) and the
**control dock** (private — only you see it).

## 1. Get the files

Download the repository as a ZIP and unzip it, or `git clone` it to a folder you control.

## 2. Add the overlay as a Browser Source

1. In OBS, under **Sources**, click **+** → **Browser**.
2. Create a new source and check **Local file**.
3. Browse to `overlay/obs_timer.html`.
4. Set **Width** to `1920` and **Height** to `1080`.
5. Click **OK**.

## 3. Add the control dock

1. Go to **View → Docks → Custom Browser Docks…**
2. Add a dock with any name (for example, "Overlay Control").
3. For the URL, use the local path to `overlay/obs_control.html` as a `file:///` URL, for example:
   `file:///C:/path/to/obs-browser-overlay-starter/overlay/obs_control.html`
4. Click **Apply**, then dock the panel wherever you like.

## 4. Test it

1. The control dock should show **Overlay connected**.
2. Set a time and label, then click **Save & Apply**.
3. Click **Start**, **Pause**, and **Reset** — the overlay reacts immediately.

> The overlay and control dock communicate through the browser's local
> `BroadcastChannel`. They must run in the same OBS instance (OBS uses one shared
> browser for sources and docks).

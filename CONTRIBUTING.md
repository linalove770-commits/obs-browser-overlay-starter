# Contributing

Thanks for your interest in improving OBS Browser Overlay Starter.

## Run it locally

There is no build step and no dependencies.

1. Open `overlay/obs_control.html` and `overlay/obs_timer.html` in the same browser.
2. Edit the HTML/CSS/JS directly and refresh.

Optional sanity check (requires Node 18+):

```bash
npm run validate
```

## Guidelines

- Keep it dependency-free and runnable from `file:///` URLs.
- Keep demo assets small and license-safe — only assets we created, or that are clearly free to redistribute.
- Do not commit credentials, cookies, private URLs, or personal file paths.
- Match the existing style and keep changes focused.

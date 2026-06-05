# Security

This project runs entirely as local HTML files. There is no server, account, or
network backend.

## Good practices

- Do not paste credentials, cookies, or private URLs into the overlay or control files.
- Use local files only; do not host the control dock publicly.
- The control dock and overlay communicate only through the browser's local `BroadcastChannel`.

## Reporting

If you find a security issue, please open a GitHub issue (omit any sensitive
details) or contact the maintainer directly.

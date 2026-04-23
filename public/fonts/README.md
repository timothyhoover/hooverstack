# Fonts

Self-hosted fonts for hooverstack.com. Drop the following `.woff2` files into this directory:

## Clash Display (Fontshare)

Download from https://www.fontshare.com/fonts/clash-display — need weights 700 and 900.

Rename to:
- `clash-display-700.woff2`
- `clash-display-900.woff2`

## DM Sans (google-webfonts-helper)

Download from https://gwfh.mranftl.com/fonts/dm-sans?subsets=latin — need weights 300, 400, 500 and italic 300, woff2 format.

Rename to:
- `dm-sans-300.woff2`
- `dm-sans-400.woff2`
- `dm-sans-500.woff2`
- `dm-sans-300-italic.woff2`

Until the files are present, the site falls back to the system-font stack defined in `src/styles/tokens.css`. `@font-face` declarations in `src/styles/global.css` will match the files as soon as they're dropped here.

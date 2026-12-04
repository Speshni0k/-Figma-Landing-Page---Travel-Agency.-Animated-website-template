# Deployment

The site is static, so any static host works. It is published with **GitHub Pages** straight from the `main` branch.

**Live site:** https://speshni0k.github.io/Figma-Landing-Page---Travel-Agency.-Animated-website-template/

## GitHub Pages

1. In the repository, open **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch** (not "GitHub Actions": there is nothing to build).
3. Pick the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute or two the page shows "Your site is live at …".

Every push to `main` republishes the site within a couple of minutes.

**Seeing an old version after a push?** Press **Ctrl+F5** (Cmd+Shift+R on a Mac) to reload without the browser cache. This matters most after files are renamed or removed, because the cached page may still ask for the old ones.

## Run it locally

Double-click `index.html`. Everything works from disk, because the scripts are plain `<script>` files and not ES modules.

Or serve the folder, which is closer to how GitHub Pages serves it:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

Fonts and Anime.js come from CDNs, so the page needs an internet connection to look and move exactly as intended. Without it, it falls back to a system font and no animations.

## Updating photos

Keep large photos at most **1920px wide** and save them as JPEG at about 80% quality. The page never shows them wider than 1600px, so anything bigger only slows it down.

## Updating Anime.js

The script tag in `index.html` pins an exact version and carries an SRI hash, so the browser refuses the file if the CDN ever serves something different. To move to a newer version, change the version in the URL and recompute the hash:

```bash
curl -sL "https://cdn.jsdelivr.net/npm/animejs@<version>/dist/bundles/anime.umd.min.js" \
  | openssl dgst -sha384 -binary | openssl base64 -A
```

Put the result in `integrity="sha384-…"`, then check the site with animations on (see [interactions](interactions.md#reduced-motion-and-fallbacks)).

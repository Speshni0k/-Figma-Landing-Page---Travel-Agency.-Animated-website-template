# Architecture

A static site: one HTML page, plain CSS and plain JavaScript. No framework, no build step and no package manager. The only outside code is [Anime.js](https://animejs.com/) v4 from a CDN, and the Inter font from Google Fonts.

## Project layout

```
index.html        the whole page
css/
  base.css        colours, reset, buttons, framed pictures, the shared × icon
  menu.css        logo, nav pill, phone burger menu
  hero.css        hero photo and title
  search.css      search bar, Location / Date / Guest dropdowns
  about.css       "Best Way to Travel"
  trip.css        trip cards carousel
  memories.css    "Travel Memories" grid
  reviews.css     "Our Happy Clients" carousel
  cta.css         "Let Us Show You the World" banner
  footer.css      footer
js/
  core.js         shared helpers (window.App), loaded first
  animations.js   hero intro, parallax, reveal on scroll
  menu.js         nav pill, active section, phone menu
  search.js       dropdowns, calendar, guests, search button
  trips.js        drag the trip cards with the mouse
  reviews.js      reviews carousel
  footer.js       subscribe form
assets/img/       photos from the design (JPEG) and review avatars (PNG)
assets/icons/     SVG icons exported from the Figma file
docs/             these guides and the README screenshots
```

## CSS

- **One file per section.** Each file has its desktop rules first, then a tablet block (`max-width: 1239px`) and a phone block (`max-width: 767px`). To change the reviews on phones, you only open `reviews.css`.
- **Order matters.** `index.html` links the files in page order, starting with `base.css`. Some section rules override the shared ones in `base.css` with the same weight, so keep `base.css` first.
- **Desktop uses the Figma coordinates.** The desktop page is a 1160px column, as in the 1600px Figma frame. Text blocks that Figma centres on a point use `top: Y; translate: 0 -50%`, so the numbers in the CSS match the numbers in Figma.
- **Tablet and phone use normal flow.** At 1239px and below, those absolute positions become `position: static` and the sections stack into one column.
- **`translate` and `scale` instead of `transform`** where a block is also animated. Anime.js writes `transform` on the element, so a centring done with `transform` would be overwritten.

### Breakpoints

| Width | Layout |
|---|---|
| 1240px and wider | Figma desktop frame |
| 768–1239px | desktop hero and search bar; sections below in one centred column (no Figma frame, our own layout) |
| up to 767px | Figma mobile frame: burger menu, vertical search card, full-screen pickers |
| up to 392px | the reviews block is scaled to 90% so its frame fits the screen |

### Layering (z-index)

| Element | z-index | Why |
|---|---|---|
| `.menu` | 20 | above the hero photo |
| `.menu` with the phone menu open | 200 | the full-screen menu must cover the search card |
| `.search` (desktop) | 10 | its dropdowns hang over the About section |
| `.search` (phone) | 30 | above the menu, so the full-screen pickers cover the logo and burger |
| `.panel`, `.nav.is-open` (phone) | 100 | full-screen pages |

The hero is not `overflow: hidden`. Only the photo inside `.hero-clip` is clipped, so the date dropdown can hang below the hero without being cut off.

## JavaScript

- **Plain `<script>` files, not ES modules.** Browsers block modules on pages opened from disk (`file://`), and the page should still work with a double-click on `index.html`.
- **`core.js` loads first.** It puts the shared helpers on `window.App`. Every other script is wrapped in its own function and takes what it needs from there:

  | Helper | What it does |
  |---|---|
  | `A` | the Anime.js object, or `null` if the CDN failed |
  | `motion` | `true` when Anime.js loaded and the visitor has not asked for reduced motion |
  | `$`, `$$` | `querySelector` and `querySelectorAll` (as an array) |
  | `tween(targets, params)` | animates with Anime.js, or jumps straight to the end values when `motion` is off |
  | `clearIntroTransforms()` | removes the intro `transform` from `.menu` and `.search` |
  | `phone` | the `(max-width: 767px)` media query |
  | `lockScroll(on)` | stops the page from scrolling under a full-screen menu or picker |

- **Why `clearIntroTransforms` exists.** The intro animation leaves a `transform` on `.menu` and `.search`. An element with a `transform` becomes the reference box for `position: fixed` children, so the full-screen phone menu and pickers would be stuck inside the menu bar or the search card. The transform is cleared when the intro ends, and again before any full-screen page opens.

## Images

- The hero and CTA photos are CSS backgrounds, resized to 1920px wide (the page never shows them wider than 1600px).
- The trip cards and review avatars load straight away. They sit in sideways carousels, and with `loading="lazy"` the cards off to the right (Indonesia, Peru) stayed blank until scrolled to.
- The video preview and the four Travel Memories photos use `loading="lazy"`, because they sit in a normal vertical layout further down the page.

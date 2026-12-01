# Turistoe — Travel Agency Landing Page

A desktop landing page for a travel agency, coded by hand from a Figma template.
I did not create the design. My part was the markup: turning the Figma layout into HTML, CSS and JavaScript and making the interactive parts work.

**Design:** [Landing Page – Travel Agency. Animated website template](https://www.figma.com/community/file/1265710608042052524/landing-page-travel-agency-animated-website-template) by **VEHA** on Figma Community, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

## What's inside

- **Hero** with the search bar from the design:
  - **Location**: pick a country from the list.
  - **Date**: a working calendar. It shows real months, past days are disabled, and you can switch between months.
  - **Guest**: adults and children counters.
  - **Search** button that scrolls to the matching trip card.
- **About** section with count-up numbers and a hover state on the photo.
- **Trips** carousel. Drag it with the mouse or scroll it sideways. On hover, the picture fills the card.
- **Travel Memories** grid with hover effects.
- **Our Happy Clients**: a looping reviews carousel with ← → arrows (also swipe and keyboard arrows).
- **Footer** with a subscribe form and social icons with hover states from the UI kit.
- Menu with an animated highlight that follows the hovered item and the section in view.

## Tech

- Plain **HTML, CSS and JavaScript**. No frameworks and no build step.
- [Anime.js v4](https://animejs.com/) for the animations, loaded from a CDN. The page still works without it, just without motion.
- [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts.
- Animations respect the system "reduce motion" setting.

## Responsive

- **Desktop (1240px and wider):** the Figma desktop frame (1600px).
- **Tablet (768–1239px):** the desktop hero and search bar; the sections below stack into one centred column. The Figma file has no tablet frame, so this layout is my own adaptation.
- **Phone (up to 767px):** the Figma mobile frame (393px): burger menu, a vertical search card, and full-screen Location / Date / Guest pages with a close button.

## Run it

Open `index.html` in a browser. That's it.

Or serve the folder locally:

```bash
python -m http.server 8000
# open http://localhost:8000
```

## Project structure

```
index.html
css/
  base.css        colours, reset, buttons, framed pictures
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
assets/img/       photos from the design
assets/icons/     SVG icons from the design
```

Each CSS file has the desktop styles first, then its tablet (max 1239px) and phone (max 767px) overrides.
The scripts are plain `<script>` files rather than ES modules, so `index.html` also works when opened straight from disk.

## Credits

- UI design: **VEHA**, Figma Community, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes from the original: coded as a web page, plus working dropdowns, calendar and carousels.
- Photos: [Unsplash](https://unsplash.com/) (used in the original design), under the [Unsplash License](https://unsplash.com/license).
- Icons: from the same Figma file.

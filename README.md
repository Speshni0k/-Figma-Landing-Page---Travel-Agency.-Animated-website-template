# Turistoe — Travel Agency Landing Page

**A responsive travel agency landing page, coded by hand from a Figma template.** The design is not mine: I turned the Figma layouts into HTML, CSS and JavaScript, built the interactive parts from scratch and added the animations.

**Live site:** https://speshni0k.github.io/Figma-Landing-Page---Travel-Agency.-Animated-website-template/

**Design:** [Landing Page – Travel Agency. Animated website template](https://www.figma.com/community/file/1265710608042052524/landing-page-travel-agency-animated-website-template) by **VEHA** on Figma Community, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

![The hero with the search bar](docs/images/hero.jpg)

## What's on the page

### Search that actually works

Pick a country, a date and the number of guests, then press search: the page scrolls to the trips and slides straight to that country's card. The calendar shows real months, starts weeks on Monday and disables days in the past.

![Search bar with the calendar open](docs/images/search.jpg)

### Trips, memories and reviews

Drag the trip cards sideways with the mouse, or swipe them on a phone. Hover a card and its photo grows to fill the frame. The reviews carousel loops endlessly in both directions with the arrows, a swipe or the keyboard.

| Trip cards | Travel Memories |
|---|---|
| ![Trip cards carousel](docs/images/trips.jpg) | ![Travel Memories grid](docs/images/memories.jpg) |

![Our Happy Clients reviews carousel](docs/images/reviews.jpg)

### On phones and tablets

The phone layout follows the Figma mobile frame: a burger menu, a vertical search card, and full-screen pages for Location, Date and Guest. The Figma file has no tablet frame, so the tablet layout is my own: the desktop hero above sections stacked in one column.

| Home | Date picker | Menu |
|---|---|---|
| ![Phone home screen](docs/images/phone-home.jpg) | ![Full-screen date picker](docs/images/phone-date.jpg) | ![Full-screen menu](docs/images/phone-menu.jpg) |

## What makes it special

- **No frameworks and no build step.** Plain HTML, CSS and JavaScript: open `index.html` and it runs, even straight from disk.
- **Close to the design.** The desktop page uses the coordinates from the 1600px Figma frame, and the hover states come from the file's UI kit.
- **Animated with [Anime.js](https://animejs.com/).** The title rises word by word, sections appear as you scroll, numbers count up, cards slide in, and the menu highlight follows you down the page.
- **Respects the visitor.** With "reduce motion" switched on in the system settings, every animation is turned off. Keyboard users can reach every control, and the page still works if the animation library fails to load.
- **Light.** Big photos are resized to what the page needs, and images further down load only when you scroll to them.

## Built with

HTML, CSS, JavaScript, Anime.js v4 and the Inter font. Hosted on GitHub Pages.

## Run it yourself

Double-click `index.html`. That's it.

Or serve the folder, which is closer to how GitHub Pages serves it:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

## Documentation

More in [`docs`](docs/README.md): [architecture](docs/architecture.md), [from Figma to code](docs/figma-to-code.md), [interactions and animations](docs/interactions.md) and [deployment](docs/deployment.md).

## Credits

- UI design: **VEHA**, Figma Community, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes from the original: coded as a web page, a tablet layout, a working calendar, guest counter, search and carousels. Details in [From Figma to code](docs/figma-to-code.md).
- Photos: [Unsplash](https://unsplash.com/), used in the original design, under the [Unsplash License](https://unsplash.com/license).
- Icons: from the same Figma file.

# Interactions and animations

Everything interactive on the page, where its code lives, and how it behaves.

## Search bar (`js/search.js`)

The search bar has three pickers. On desktop and tablet they open as dropdowns under the bar. On phones they open as full-screen pages with a title and a close button, and the page underneath stops scrolling.

| Picker | Behaviour |
|---|---|
| **Location** | Six countries: Canada, Italy, China, Africa, Peru, Indonesia. Click or press Enter / Space. The chosen one is highlighted. |
| **Date** | A real calendar. Starts on the current month, weeks start on Monday, past days are disabled, and you can't page back before this month. Months with six weeks make the dropdown one row taller. |
| **Guest** | Adults 1–9 and children 0–9. The − and + buttons switch off at the limits. The field shows the total, e.g. "3 guests". |

Close a picker by clicking outside it, pressing **Esc**, or using its close button on phones.

**Search** with no location opens the Location picker. With a location, it scrolls to the trips, slides the carousel to that country's card and outlines it.

## Trip cards (`js/trips.js`)

The cards scroll sideways. With a mouse you can drag them; touch screens and trackpads scroll natively. A drag never counts as a click on "Book Now". On tablets and phones the cards snap into place.

## Reviews (`js/reviews.js`)

Eleven reviews sit in a ring, so the carousel never runs out in either direction. The active review stays in the framed box in the middle, with the person's name underneath.

- **Arrows**, a **swipe** of more than 50px, or the **← →** keys (with an arrow button focused) move one step.
- Cards are 397px apart (326px card + 71px gap), as in the Figma strip.
- A card that wraps from one end of the ring to the other jumps there instantly, off screen, so you never see it fly across.

## Menu (`js/menu.js`)

- **Desktop and tablet:** a white pill slides under the link you hover. When you're not hovering, it sits under the section you're looking at (About, Trip, Blog for Travel Memories, Reviews), and it disappears back on the hero.
- **Phones:** the burger opens a full-screen menu with four buttons. It closes with the × button, **Esc**, or by choosing a link.

## Footer (`js/footer.js`)

The subscribe form has no backend. It checks that the email looks valid, says "Thanks!" for 2.5 seconds and clears the field.

## Animations (`js/animations.js`)

All motion uses [Anime.js v4](https://animejs.com/).

| When | What moves |
|---|---|
| Page load | the hero photo zooms out from 115%, the menu drops in, the title rises word by word, then the search bar fades up |
| Scrolling the hero | the photo moves at 30% of the scroll speed (parallax) |
| A block enters the screen | it fades in and rises 50px; blocks that enter together follow each other |
| About section appears | 1000+ and 500+ count up from 0 |
| Trips section appears | the cards slide in from the right one after another |
| A picker opens | it drops and grows in (rises up on phones); its items appear one by one |
| Month changes | the days slide in from the side you moved to |
| A value is picked | the field's label slides in; the guest number pops |
| Reviews change | the cards slide, the name swaps, the new avatar pops |
| Phone menu opens | the buttons rise in one by one |

Hover effects (cards, buttons, icons, video) are CSS transitions, not Anime.js.

## Reduced motion and fallbacks

- If the visitor's system asks for **reduced motion**, the site turns all of this off: blocks appear at once, carousels jump instead of sliding, and CSS transitions are set to zero. On Windows this happens when **Settings → Accessibility → Visual effects → Animation effects** is off; on macOS and iOS with **Reduce motion** on.
- If the Anime.js CDN fails to load, the page works the same way, only without motion. `tween()` in `core.js` sets the final values directly.
- Content is only hidden for the reveal animation after the script has confirmed that animations will run (the `js-anim` class on `<html>`), so nothing stays invisible if a script fails.

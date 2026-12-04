# From Figma to code

The page is coded by hand from the Figma Community file [Landing Page – Travel Agency. Animated website template](https://www.figma.com/community/file/1265710608042052524/landing-page-travel-agency-animated-website-template) by **VEHA**, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The licence lets anyone copy and change the design, as long as the author is credited, which the README and the footer of this guide do.

## Frames used

| Figma page | Frame | Used for |
|---|---|---|
| Desktop | `desktop` (1600 × 6005) | the desktop layout, every section |
| Desktop | `UI_kit` | hover states: buttons, cards, video, social icons, menu items; the dropdown and calendar designs; all 11 review variants |
| Mobile | `mobile` (393 × 6921) | the phone layout |
| Mobile | `location`, `date`, `guest`, `menu` (393 × 852) | the full-screen pickers and the burger menu on phones |
| Mobile | `UI_kit` | phone buttons, the circled close button, video without a frame |

There is **no tablet frame** in the file. The tablet layout (768–1239px) is our own: the desktop hero and search bar, with the sections below stacked in one column.

## Colours and type

| Token | Value | Where |
|---|---|---|
| `--blue` | `#003C82` | frames, buttons, footer, calendar |
| `--blue-30` | `#003C82` at 30% | dividers in the search bar |
| `--bubble` | `#ECF5FF` | review bubbles |
| text | `#000`, white on photos | |
| hint text | `#999` | guest picker hints |

All text is **Inter** (Google Fonts) at the Figma sizes: 128px hero title on desktop, 48px section titles (40px tablet, 32px phone), 32px card titles, 24px stats and footer headings, 20px buttons, 14px body.

## Hover states from the UI kit

| Element | Default | Hover |
|---|---|---|
| Trip card, memory card | photo inset 19px inside a blue frame | photo fills the whole frame |
| Video preview | photo inset 19px | photo fills the frame, blue 50% overlay, white play button |
| Blue outline button | blue text and border | blue fill, white text |
| White outline button | white text and border | white fill, black text |
| Social icon | white outline circle | white filled circle, blue icon |
| Menu link | white text | white pill slides under it, blue text |

## Where the code differs from the design

| In Figma | On the site | Why |
|---|---|---|
| Calendar shows "Januari 2022" with Indonesian weekday labels | the real current month, English labels, weeks starting on Monday, past days disabled | a working date picker for an English page |
| Search fields always show "Location", "Date", "Guest" | they show the chosen value, e.g. "Italy", "Jan 14", "2 guests" | the visitor sees what they picked |
| The close × on phone pages is a vector | drawn with CSS | the vector could not be exported (Figma API limit reached) |
| Play button on the video | appears on hover, does nothing on click | the design has no video to play |
| No tablet frame | our own tablet layout | see above |

## Assets

- **Photos** come from the Figma file. They are Unsplash photos (each file keeps its Unsplash link in its metadata), used under the [Unsplash License](https://unsplash.com/license). The hero and CTA photos were resized from 3200px to 1920px.
- **Review avatars** (85px circles, stored at 170px for sharp screens) come from the `rev` component in the UI kit.
- **Icons** (search, chevron, pin, play, plus, arrows, calendar arrows, social icons and their hover versions, the speech-bubble tail) are SVGs exported from the file.

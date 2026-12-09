# Redesign changes

1. Colours: dark "night garden" theme with soft pastels (mint, peach, lavender, sky, butter). All tokens live in `src/styles/global.css` under `:root`.
2. Logo: the official CliDemy logo now sits top-left in the navbar and footer, and it's also the browser-tab icon (`index.html`). Set in `brand.logoSrc` in `src/data/content.js`.
3. Hero: full-screen dark hero. CliDemy's header video plays muted behind it at 42% opacity, under a dark scrim. To change visibility, edit `.hero__video { opacity }` in `Hero.css`.
4. Elephant: removed from the hero.
5. Nav: hovering a link shows a pastel oval pill, with a different colour per link.
6. Hero buttons: the aurora gradient CTA has a glow, shine and arrow, and the glass "Watch Shorts" button has a pulsing play icon.
7. Meet Riya: her intro video plays with a "tap for sound" button. The 5 cards tilt toward the cursor, pop up and fill with a pastel gradient spotlight on hover.
8. Realms: the carousel is replaced by `RealmBook` (a storybook). The left page has a video and description, and the right page lists that realm's episodes with real thumbnails. Visitors move between realms with a 3D page turn. Bookmark tabs, stacked page edges, a peeling corner, a pulsing "Turn page" button and a "Chapter x of 3" counter all show there's more. Arrow keys work. On phones it becomes a single page that slides.
9. Shorts: an endless, slow, full-width reel of vertical video cards that pauses on hover. Clicking a card opens a pop-up player.
10. Mission: a glowing card with stats, a big pulsing CTA and 3 clickable action tiles.
11. Footer: always pinned to the bottom (flex layout on `#root`). It has a brand column, 3 link columns and a bottom bar.

## To-do (values only)
- `shorts.items[].id` in `content.js`: paste each YouTube Short's ID. Cards then show the real thumbnail and play inline. Until then they show illustrated covers and link to the channel's Shorts page.
- `realms.items[].href`: full playlist URLs.
- Optional: download `hero.mp4`, `assets/hero.mp4` and the logo into `/public` and switch the URLs to local paths for faster loading.

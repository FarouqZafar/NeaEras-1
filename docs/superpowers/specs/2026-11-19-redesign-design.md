# NeaEras redesign — design notes (version 2)

Version 1 (dark, gold, giant headline) was rejected by Farouq on 2026-11-19:
it did not look like the reference sites. Version 2 follows each reference closely.

## What each part copies in spirit

| Part | Reference | What we take |
|---|---|---|
| Hero | yourcreative.com.au | Off-white page, giant wordmark across the top, drifting colour shapes, thin vertical guide lines, centred one-line statement, grey floating menu pill, contact pill top-right. |
| Hero | dirtverse.co | A moving row of round project pictures. Small mono section labels with hairlines (used in the studio rows). |
| Hero | forthepeople.agency | Full-screen black block with a giant centred headline and a small ticker line, then a pastel gradient block with a serif question and an arrow, then work pictures with bold uppercase captions. |
| Client pills | yourcreative.com.au | Tilted colour pills with client names and a "**Our clients** — …" caption. |
| Services | rockagency.com.au/services | White band with a small line and a giant uppercase line. Black block with heading and star, pill tabs, text left and picture right, a row of white cards with "Learn more →". |
| Project page | buffmotion.com (Frontify case) | Warm paper top, small label, large serif title, "Client | …" facts, picture that sits half on light and half on dark, dark body with serif "The Challenge / The Solution / The Impact", picture pairs, "Next Project", light serif closing line, arrow to next project. |
| Footer | forthepeople.agency | Full-height black footer, small link columns on top, giant wordmark edge to edge at the bottom. |
| Contact block | yourcreative.com.au | Big question on the left, pill button and round colour buttons, picture in a soft moving shape. |

## Build facts

- Fonts: Inter (display and text), Newsreader (serif), Space Mono (labels). The reference fonts are commercial, so these are free stand-ins.
- Colours: paper `#F7F6F3`, warm `#F2ECE7`, ink `#151515`, black sections.
- Pictures: captured from the live or locally built project sites into `public/work/<slug>/`. Pullokiska also uses brand pictures from the old site.
- RingLink and Ostim have no pictures yet. They show a colour block.

## Draft content to review

- `data/projects.ts`: caption, headline, statement, challenge, solution, solutionPoints, impact.
- `data/serviceCards.ts`: tab names, lead lines, card titles and card texts.
- Home page lines in `components/Hero.tsx`, `Statement.tsx`, `ClientPills.tsx`, `Services.tsx`, `ContactCta.tsx`.
- No client quotes were invented. The reference has a quote block; add one only with a real quote.

## Not done

- About, contact and service detail pages only got the new colours and fonts.
- No production build. No deploy. `neaeras.com` is not touched.

## Final touches (added later on 2026-11-19)

- Fonts: Bricolage Grotesque (display), Instrument Serif (project pages), Inter (text), Space Mono (labels).
- One accent colour: `#FF5A36`. Neutrals: paper, warm, clay, blush, ink. The round pictures row was removed.
- Logo: `components/Logo.tsx` holds the real wordmark paths from `old-site/Neaeras-logo-balck.svg`. It is used in the menu and as the giant footer wordmark. `app/icon.svg` and `app/apple-icon.png` use the N from the same file.
- Inner pages (About, Contact, service pages) use `PageHeader` and `Row`, the same parts as the home page.
- Motion: page fade (`app/template.tsx`), headline line reveal, "View" badge that follows the mouse over work pictures, smooth anchor scroll. All respect reduced-motion.
- Basics: share picture, sitemap, robots, not-found page, focus styles, skip link, form labels.
- A production build passes (24 pages).

## Languages (added later on 2026-11-19)

- Three languages: English (no prefix), Finnish (`/fi`), Turkish (`/tr`). No automatic language detection.
- Pages live in `app/[lang]/`. `middleware.ts` sends unprefixed addresses to the English pages.
- Interface texts: `i18n/en.ts`, `i18n/fi.ts`, `i18n/tr.ts`. Data texts: `data/translations/fi.ts` and `tr.ts`, merged in `data/localized.ts`.
- Giant heading sizes are per language (`sizes` in each `i18n` file). Tailwind scans `i18n/`.
- Finnish and Turkish texts are machine-written DRAFTS. A native speaker must review them.
- The language switch (EN / FI / TR) is in the menu. Each page has `hreflang` links, and the sitemap lists all three languages.

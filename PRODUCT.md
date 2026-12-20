# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Two audiences, weighted equally:
- **Clients:** small businesses and tradespeople looking for someone to make or run their website. They skim, look at real work, and decide whether to write.
- **Employers:** companies and recruiters looking for a frontend developer. They check what was built and how well.

Both arrive mostly from a link (LinkedIn, GitHub, a referral) and spend seconds, not minutes.

## Product Purpose
Personal site of Maxim Krynyckyj (krynyckyj.dev) plus its hardware side (lab.krynyckyj.dev). It shows what he builds and makes it easy to get in touch. Success = a client or employer writes via the contact form or email.

## Positioning
- **End to end, by one person:** design, build, hosting, domain and running it afterwards (Noizlee, Kuchyně Srubař).
- **Own products, not only client work:** Noizlee is his own live product.
- **Builds things beyond the web:** electronics and hardware projects on lab.krynyckyj.dev.

## Operating Context
- krynyckyj.dev: React 18 + Vite + Tailwind, bilingual CS/EN (toggle, stored in localStorage), contact form via EmailJS, deployed to GitHub Pages (`gh-pages` branch) behind Cloudflare. Repo `krynyckyj/moje-portfolio`.
- lab.krynyckyj.dev: plain static HTML/CSS, Czech only, separate repo (`~/lab-krynyckyj`), GitHub Pages with CNAME. Linked from the main site footer ("Hardware ↗").
- Both read as one personal brand.

## Capabilities and Constraints
- Sections on the main site: hero, projects, contact, footer. No services list, no blog.
- Projects: one consistent entry each (optional screenshot, name + year, one line, what he did, link). No before/after sliders.
- Kuchyně Srubař: his work there is hosting, hosting migration, CMS and domain. The site's current look is not his design; never present it as such.
- Hardware page has no projects yet; empty state is intentional until the first one ships.

## Brand Commitments
- Name: Krynyckyj / MK. Domain krynyckyj.dev.
- **Voice: nonchalant, minimal, plain.** "I build websites and stuff." Short sentences, no marketing phrases, no superlatives, never over-informing. Easy to understand at a glance.
- Location: Mladá Boleslav, CZ.

## Evidence on Hand
- Noizlee (https://noizlee.com, 2026): screenshots `public/noizlee*.webp`.
- Kuchyně Srubař (https://www.kuchyne-srubar.cz/, 2025): no screenshot by design.
- Contact: maximkportfolio@gmail.com, LinkedIn, GitHub (see `src/content.js`).
- No testimonials, client logos, metrics or prices exist. Do not invent any.

## Product Principles
1. The work speaks; chrome and copy stay out of its way.
2. Say less. If a line can be cut without losing meaning, cut it.
3. Only claim what he actually did.
4. One way to do each thing: one project layout, one button style, one contact path.
5. Web and hardware feel like the same person.

## Accessibility & Inclusion
Keep what exists: semantic HTML, keyboard focus states, skip link, `prefers-reduced-motion` respected, 44px tap targets on mobile.

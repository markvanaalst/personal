# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Peers in developer experience, documentation and AI:** engineers and platform leads who come to read Mark's thinking on AI-first developer experience, documentation platforms and automation.
- **Recruiters and hiring managers:** they check his background, track record and résumé, usually skimming and often on a phone.
- **Sitecore community:** developers who arrive from search on older Sitecore, SXA, Content Hub and ASP.NET posts. Many land deep on a post rather than on the homepage.

## Product Purpose

This is Mark van Aalst's personal site: a homepage, About, Blog (MDX) and Résumé. Its job is to **move his reputation from "Sitecore person" to AI-first developer experience and platform leadership**. A visit succeeds when a peer or recruiter leaves seeing him as someone who builds AI-assisted developer and documentation platforms at a global scale.

## Positioning

He has more than 20 years in content management, 13 of them at Sitecore, growing from solution architect to Director, Developer and Documentation Platforms. He currently leads a rebuild of the documentation platform for AI-assisted authoring. Before that he shipped a central developer portal, a global changelog across products and a public product roadmap. The claim is built on platforms he actually ran in production, not on commentary.

## Operating Context

- Content comes from the filesystem: `content/blog/<category>/<slug>.mdx`, `content/resume.json` (the source for profile and work history) and `content/settings.json` (navigation).
- People reach the site through search (the legacy posts), LinkedIn and GitHub, and direct links shared by recruiters and peers.
- RSS, `llms.txt`, a sitemap and JSON-LD are generated from the same content, so AI agents and search engines are readers too.

## Capabilities and Constraints

- Next.js 16 App Router, React 19, Tailwind v4, shadcn/ui. Light and dark themes.
- Blog posts are grouped into categories in `content/blog/categories.json`. All current categories are legacy Sitecore or .NET topics, and there is no AI or DevEx category yet. *Open:* how to bring the new writing forward while keeping the archive.
- **Legacy Sitecore posts stay online at their current URLs** (`/blog/<category>/<slug>`). They get search traffic and inbound links.

## Brand Commitments

- **Voice:** personal and first person, written by Mark himself: calm, understated, specific. Not a marketing tone.
- Name and monogram: "Mark van Aalst" with the LogoIcon mark (used as the favicon).

## Evidence on Hand

- Work history, role descriptions and skills: `content/resume.json`.
- Profile photos: `public/mva_profile.webp`, `public/me.png`.
- About-page narrative: `app/about/page.tsx`.
- Blog archive, mostly Sitecore from earlier years: `content/blog/`.
- **Not on hand:** testimonials, metrics, case studies, press quotes. Do not invent them.

## Product Principles

1. **Lead with the current direction.** AI and DevEx work comes first, and the Sitecore past is supporting proof of depth, not the headline.
2. **Show, don't claim.** Use real platforms shipped and roles held, never superlatives.
3. **Respect the archive.** Legacy posts stay readable and findable, and they point readers toward the current work.
4. **His own voice.** Every word should sound like Mark wrote it.

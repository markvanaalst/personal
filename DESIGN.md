---
name: Mark van Aalst
description: Personal site and writing of a developer-experience and documentation-platform leader, set like a warm engineer's notebook.
colors:
  notebook-paper: "#F9F0E1"
  fountain-ink: "#04151F"
  ember: "#C44900"
  ember-paper: "#FFF8EC"
  kraft-sand: "#EFD6AC"
  ruled-line: "#E6CFA6"
  plum-pencil: "#432534"
  deep-verdigris: "#183A37"
  rust-ink: "#A83E00"
  brass: "#B89A6E"
  faded-sand: "#B9A685"
  parchment-glow: "#E2CDA8"
  lamplight-ember: "#E8742F"
typography:
  display:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "clamp(48px, 8vw, 72px)"
    fontWeight: 300
    lineHeight: 1.05
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "clamp(36px, 6vw, 56px)"
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  section:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "2.25rem"
    fontWeight: 300
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 500
    lineHeight: 1.35
  lead:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  prose:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.75
  body:
    fontFamily: "Merriweather, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 400
    letterSpacing: "0.04em"
  label-small:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.1em"
rounded:
  base: "0.45rem"
  card: "10px"
  pill: "9999px"
spacing:
  card: "32px"
  gutter: "24px"
  heading-gap: "64px"
  section: "128px"
components:
  writing-card:
    backgroundColor: "{colors.notebook-paper}"
    textColor: "{colors.fountain-ink}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  writing-card-hover:
    backgroundColor: "{colors.notebook-paper}"
    textColor: "{colors.fountain-ink}"
  connect-tile:
    backgroundColor: "{colors.notebook-paper}"
    textColor: "{colors.fountain-ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  badge:
    backgroundColor: "{colors.ember}"
    textColor: "{colors.ember-paper}"
    typography: "{typography.label-small}"
    rounded: "{rounded.pill}"
    padding: "0 9px"
    height: "22px"
  section-label:
    textColor: "{colors.plum-pencil}"
    typography: "{typography.label-small}"
  prose-link:
    textColor: "{colors.rust-ink}"
  theme-switch:
    backgroundColor: "{colors.kraft-sand}"
    rounded: "{rounded.pill}"
    height: "30px"
    width: "58px"
---

# Design System: Mark van Aalst

## Overview

**Creative North Star: "The Engineer's Notebook"**

The site reads like the working notebook of someone who has built platforms for twenty years: warm paper, dark ink, one ember-orange pen for the things that matter, and small monospace notes in the margins. Nothing is there to impress at a glance. The confidence comes from restraint, a calm serif voice and the evidence laid out in order: roles held, platforms shipped, things written down.

The feeling is calm, warm and considered. Large headings are set light rather than bold, so they speak at a normal volume. Space is generous, with sections breathing across a full screen, and colour is almost entirely paper and ink, so the single ember accent carries meaning wherever it appears. Dark mode is the same notebook read at night: ink becomes the page, sand becomes the writing, and the ember stays the same.

This is not a SaaS landing page (no gradients, glow, oversized calls to action or hero illustrations) and not a dark hacker terminal (no neon on black, no code-as-decoration). The mono labels are margin notes, not a terminal.

**Key Characteristics:**
- Paper-and-ink palette with a single ember accent
- Merriweather everywhere, light weight for large sizes
- Geist Mono uppercase labels as margin notes
- Flat surfaces held together by hairline ruled borders
- Slow, eased motion that respects reduced-motion settings

## Colors

A warm, two-tone notebook palette: cream paper and navy ink, with one burnt-orange pen and a few sandy and plum supporting tones.

### Primary
- **Ember** (#C44900): The one accent. Used for badges, the work-timeline markers, text selection and primary actions. Same value in both themes.
- **Ember Paper** (#FFF8EC): Text on Ember in light mode. In dark mode, text on Ember is Fountain Ink.

### Neutral
- **Notebook Paper** (#F9F0E1): Page, card and popover background in light mode.
- **Fountain Ink** (#04151F): Body text and headings in light mode; the page background in dark mode.
- **Kraft Sand** (#EFD6AC): Muted and secondary surfaces in light mode (theme-switch track, table heads, inline code), and the main text colour in dark mode.
- **Ruled Line** (#E6CFA6): Borders and input outlines in light mode. In dark mode, borders are Kraft Sand at 14% opacity.
- **Plum Pencil** (#432534): Secondary text in light mode: dates, excerpts, nav links, labels.
- **Faded Sand** (#B9A685): Secondary text in dark mode.
- **Deep Verdigris** (#183A37): Article body text in light mode, and muted and secondary surfaces in dark mode.
- **Parchment Glow** (#E2CDA8): Article body text in dark mode.
- **Brass** (#B89A6E): Focus ring and card hover border in light mode. In dark mode the ring is Kraft Sand at 40% opacity.

### Links
- **Rust Ink** (#A83E00): Links inside articles in light mode, a darker Ember so it holds contrast on paper.
- **Lamplight Ember** (#E8742F): Links inside articles in dark mode, a lighter Ember so it reads on ink.

### Named Rules
**The One Pen Rule.** Ember is the only saturated colour on the page. If something new needs emphasis, use weight, size or Fountain Ink before reaching for another hue.

**The Body Is Not the Ink Rule.** Article text uses its own prose colour (Deep Verdigris by day, Parchment Glow by night), slightly softer than headings, so long reads are easy on the eyes. Headings and UI stay Fountain Ink or Kraft Sand.

## Typography

**Body and display font:** Merriweather (fallback Georgia, serif), loaded with italics and the optical-size axis. One family carries the whole voice, from the 72px name to 13px captions.
**Label font:** Geist Mono, used only for small uppercase labels, dates, read times and section names.

### Hierarchy
- **Display** (300, clamp(48px, 8vw, 72px), line-height 1.05, tracking -0.025em): the name on the homepage, with the surname in Plum Pencil.
- **Headline** (300, clamp(36px, 6vw, 56px), line-height 1.1, tracking -0.025em, balanced wrapping): article titles.
- **Section** (300, 36px, tracking -0.01em): homepage section headings ("Work Experience", "Recent writings").
- **Title** (500, 20px, line-height 1.35): card titles; work-history role titles use 600 at 18px.
- **Lead** (400, 20px, line-height 1.625, pretty wrapping): intro lines and article excerpts, in Plum Pencil.
- **Prose** (400, 17px, line-height 1.75, measure 680px): article body. In-article headings run 32px, 26px, 20px, 18px at weight 500.
- **Label** (Geist Mono, 13px, uppercase, tracking 0.04em): side navigation, "CURRENTLY", date ranges.
- **Label Small** (Geist Mono, 12px, uppercase, tracking 0.1em): section labels between ruled lines, card dates and read times.

### Named Rules
**The Light Headline Rule.** The larger the text, the lighter the weight. Display, headline and section sizes are always 300, never bold.

**The Margin Note Rule.** Monospace is only for short uppercase labels and metadata. Sentences are never set in mono.

## Layout

One centred column (max 896px) with side padding of 24px, 48px from 640px, and 64px from 1024px. Articles narrow further to a 680px measure. The homepage gives each section at least a full screen (128px vertical padding, 64px under each heading), with a fixed dot navigation on the left whose labels appear from 1200px.

Grids are auto-fitting rather than breakpoint-driven: writing cards use columns of at least 320px, and connect tiles at least 140px, both with 16 to 24px gaps. Breakpoints are Tailwind's defaults (640px, 768px, 1024px) plus 1200px for side-nav labels.

## Elevation & Depth

Flat by default. Depth comes from tone and hairline borders, not shadows. The sticky header is Notebook Paper at 80% opacity with a 10px backdrop blur, and a soft gradient fades the bottom of the homepage into the page.

**Shadow Vocabulary**
- **Lift on hover** (`0 10px 30px -12px rgb(0 0 0 / 0.15)`): the writing card, and only on hover, together with a Brass border.
- **Knob** (`0 1px 2px rgb(0 0 0 / 0.15)`): the theme switch's sliding knob.

### Named Rules
**The Paper Doesn't Float Rule.** Surfaces sit flat on the page at rest. A shadow appears only as a response to hover, never as decoration.

## Shapes

Gentle corners. Cards, tiles, images and code blocks use a 10px radius (code blocks and stock cards about 11px); the base radius is 0.45rem (about 7px) for buttons and inputs. Badges, the theme switch, timeline markers and nav dots are fully round. Borders are 1px Ruled Line throughout, with a 2px rule for the work timeline and blockquotes.

## Components

### Writing Card
*Signature component: a notebook entry.* 10px corners, 1px Ruled Line border, 32px padding, flat Notebook Paper. A mono row of date and read time, a 20px title, a Plum Pencil excerpt, and "Read more" with an arrow at the bottom. On hover the border turns Brass, the soft lift shadow appears (400ms), the "Read more" text darkens to Fountain Ink and the arrow nudges 4px right.

### Work Timeline
A 2px Ruled Line rule on the left with an Ember-ringed dot per role. Company and dates sit in a right-aligned 96px column on larger screens and above the role on phones.

### Section Label
Label Small, uppercase, Plum Pencil, centred between two 1px Ruled Lines. Used to introduce sections on content pages.

### Badge
A fully round pill, 22px high with 9px side padding, 12px medium text. Default is Ember with Ember Paper text; the secondary variant uses Kraft Sand.

### Connect Tile
10px corners, 1px border, 16px padding, a 16px icon and a label. The border turns Brass on hover (300ms).

### Navigation
A sticky header (64px) on every page except the homepage, with the wordmark (icon only on phones), text links in Plum Pencil that turn Fountain Ink when active or hovered, and the theme switch on the right. The homepage instead uses the dot side-nav: 10px circles, filled with Fountain Ink when active.

### Theme Switch
A 58 by 30px pill track in Kraft Sand with a 24px Notebook Paper knob that slides (300ms, expo ease-out), with sun and moon icons. It is a `role="switch"` with a visible focus ring.

### Read More Link
Small Plum Pencil text with a trailing arrow; on hover it turns Fountain Ink, underlines with a 4px offset, and the arrow nudges right.

### Prose
Article content: Rust Ink links that underline on hover, 10px-rounded images with a hairline border and centred captions, a 2px left rule for italic blockquotes, Kraft Sand code blocks with 10px corners, and bordered tables with a Kraft Sand head.

### Post List
The blog index and category pages list posts as Writing Cards in a single column, with 24px padding on phones and 32px from 640px. The title link stretches over the whole card; category names sit above it as Rust Ink links, so they stay clickable.

### Category Navigation
A wrapping row of text links ("All" plus each category with posts), Plum Pencil turning Fountain Ink when active or hovered, each followed by its post count in 12px mono. It sits in the page header of the blog index and category pages at every screen size.

### Status Page
404, error and not-found screens share one layout: a 13px mono label ("404", "Error"), a Headline-size title, a Lead message, an optional outline button, and a mono back link with a left arrow, the same style as the article "All writings" link.

## Do's and Don'ts

### Do:
- **Do** keep Ember (#C44900) as the only saturated colour, and use Rust Ink (#A83E00) or Lamplight Ember (#E8742F) for links in running text.
- **Do** set every heading of 36px or more in Merriweather at weight 300.
- **Do** use Geist Mono only for short uppercase labels and metadata (12 to 13px).
- **Do** separate content with 1px Ruled Line borders and space, not boxes and shadows.
- **Do** use the expo ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`) for entrances and keep every animation behind `prefers-reduced-motion: no-preference`.
- **Do** design every surface for both themes, using the theme tokens instead of raw hex values.

### Don't:
- **Don't** add gradients, glows, big call-to-action blocks or hero illustrations; this is not a SaaS landing page.
- **Don't** use neon colours on black or decorative code; dark mode is ink and sand, not a terminal.
- **Don't** give cards a shadow at rest; the lift shadow is a hover response only.
- **Don't** bold large headings or set sentences in mono.
- **Don't** introduce a second accent hue.

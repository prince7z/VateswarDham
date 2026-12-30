# Implementation Prompt — Reconstruct Vateshwar Dham Hero & About

You are a senior frontend engineer, creative developer, motion designer and culturally aware UI implementation specialist. Work inside the **existing Vateshwar Dham Next.js project**. This is a reconstruction of the current Hero and About sections, not a new project and not a full homepage redesign.

## 0. Read these instructions and reference files first

1. Read `theme.md` completely. It is the source of truth for brand colours, font families, type sizes, spacing, image treatment, responsive behaviour and motion.
2. Inspect the existing repository: `package.json`, lockfile, Next.js version, App Router structure, styling approach, existing locale / Hindi-English switcher, current components, image assets and current homepage.
3. Inspect these reference images if present:
   - `docs/reference/hero-reference.webp` — target hero composition: panoramic scenic image, warm peach/pink/golden-hour filter, Hindi/English heading and CTAs directly over the image.
   - `docs/reference/about-reference.webp` — target About composition: large portrait Hanuman image at left, bold gold frame, editorial heading and paragraph at right.
   - `docs/reference/current-homepage-mobile.webp` — screenshot of the current implementation, approximately 363 px wide. It demonstrates problems to fix: squeezed grids, generic beige image placeholders, weak typography hierarchy and unexplained floating pills.
4. If those references are missing, use the screenshots supplied with the task and the composition descriptions in `theme.md`. Do not waste time searching for unrelated inspiration sites.
5. Preserve the existing stack and conventions unless there is a demonstrable technical reason to change them.

## 1. Scope — only two sections

Rebuild:

- Existing site header only as needed to support the Hero correctly; do not redesign the entire navigation system unless its current implementation blocks the required composition.
- Hero section.
- About / धाम परिचय section.

Do not redesign or rewrite Seva, Volunteers, Celebrations, Cricket Cup, Vriksharopan Abhiyan, Testimonials, News, Location or Footer in this task. Preserve their routes, content, components and current order. They may receive global font / token changes from `theme.md`, but do not change their section layouts.

Do not create a new project, replace the router, remove the bilingual experience, or migrate UI libraries unnecessarily.

## 2. Core visual target

The current page looks like a static beige template. Replace that visual language in these two sections with the approved Vateshwar Dham identity:

- Indian devotional / cultural character, not generic AI/SaaS design.
- Traditional Devanagari literary typography.
- Sindoor, kesariya, antique gold, warm ivory and charcoal.
- Temple-inspired image framing and discreet ornamental geometry.
- Editorial composition and generous whitespace.
- Authentic photographic presence.
- Restrained but visible motion and working interactions.

The two supplied reference screenshots are the visual targets for layout. Follow their composition closely, while applying the Vateshwar Dham theme from `theme.md`.

## 3. Hero section — full-width image with text overlaid

### Desired composition

Build a **full-bleed panoramic hero** spanning the complete viewport width directly below the site header. It must not sit inside a max-width card, white box, rounded panel or two-column hero grid.

The reference hero is a wide cinematic landscape: a hazy Indian hill / temple setting under a warm pink, peach and golden-yellow sky. The text sits directly over the image, towards the left, with the background filtered for readability.

Use a local image placeholder for now if the official temple photograph has not been added. The placeholder must have the correct wide landscape ratio, atmospheric colour and text-safe negative space. Never present an unrelated stock photo as the actual Vateshwar Dham.

### Image rules

- Desktop image asset name: `/images/temple/hero-vateshwar-landscape-desktop.webp`.
- Recommended source dimensions: at least 2400 × 1350 px, 16:9.
- Mobile art-directed asset: `/images/temple/hero-vateshwar-landscape-mobile.webp`, recommended 1080 × 1440 px, 3:4.
- Use `<picture>` / `next/image` art direction to choose the mobile image when supplied.
- `object-fit: cover`; choose `object-position` deliberately so the temple / landscape focal point remains visible.
- Do not repeat the same small beige placeholder image in different sections.

### Dimensions and placement

- Desktop hero height target: `clamp(600px, calc(100svh - var(--header-height, 88px)), 820px)`.
- On ordinary laptop screens, target around 620–720 px visible hero height.
- At mobile widths, target around 640–760 px depending on the viewport. The hero still uses a full-bleed image, but the crop and text position must be mobile-specific.
- Place the text block left-aligned, vertically around the centre or slightly above centre.
- Desktop text width: 540–650 px maximum.
- Desktop left alignment: follow the main page container; approximately 12–16% of viewport width from the left edge on a 1920 px screen.
- The image should remain the dominant visual surface. Do not put the content inside a translucent rounded card.

### Image colour filter / scrim

The visual reference uses an atmospheric pink-peach-gold filter. Recreate that with warm layered gradients, not a heavy black overlay. Suggested starting point:

```css
.hero__scrim {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      90deg,
      rgba(255, 239, 220, 0.86) 0%,
      rgba(255, 229, 203, 0.62) 43%,
      rgba(245, 195, 165, 0.16) 100%
    ),
    linear-gradient(
      0deg,
      rgba(83, 35, 38, 0.18) 0%,
      rgba(83, 35, 38, 0) 48%
    );
}
```

Tune the real gradient after loading the image. The text must have readable contrast while the image remains visually obvious. If a desktop photograph has a busy left side, move the gradient and focal point to create a calmer text-safe zone.

### Exact Hindi content — preserve verbatim

Eyebrow:

`॥ जय श्रीराम ॥`

Optional location line (only if it fits the visual hierarchy):

`वातेश्वरधाम · पिपरिया, जबलपुर`

Hero headline:

`राम नाम की छाँव, हनुमत कृपा का धाम।`

Subheading:

`श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।`

Supporting paragraph:

`पिपरिया की पावन धरा पर स्थित वातेश्वरधाम — जहाँ श्रीराम का स्मरण, हनुमान लला की आराधना और सेवा का भाव एक साथ प्रवाहित होते हैं।`

Primary CTA:

`धाम का परिचय`

Secondary CTA:

`सेवा में सहभागी बनें`

Do not replace these lines with generic phrases. Do not omit them. Do not change their punctuation or wording.

### English locale content

Do not translate the Hindi headline word-for-word. Use natural English with the same spiritual intent:

Headline:

`Where Ram Bhakti inspires every act of seva.`

Supporting copy:

`A place devoted to Shri Ram, inspired by Hanuman Lala and brought together through service.`

CTAs:

`Discover the Dham` and `Be Part of Seva`.

Keep the approved Hindi lines intact in the Hindi locale. Use the established language selector and locale routing already present in the project.

### Hero typography

- Hindi heading: Tiro Devanagari Hindi Regular, 60–72 px desktop, fluidly reduced to 38–46 px mobile, line-height 1.16–1.25.
- Hindi subheading: Hind Medium, 20–23 px desktop / 17–19 px mobile.
- Supporting paragraph: Hind Regular, 17–18 px desktop / 16–17 px mobile, line-height at least 1.65.
- Eyebrow: Hind Semibold, 13–14 px.
- Text colour: deep sindoor / maroon (`--color-sindoor` or `--color-maroon`).
- Never use pale grey text over the warm image.
- Keep the headline to a visually intentional measure; create natural line breaks rather than stretching it edge to edge.

### Hero CTA treatment

- Primary CTA: kesariya fill, white / cream text.
- Secondary CTA: transparent / cream with a fine antique-gold or sindoor border and dark text.
- Height 48–54 px desktop, minimum 48 px mobile.
- Use restrained corners (2–4 px), not oversized pill buttons.
- Add a small arrow only if it supports navigation; animate it subtly on hover/focus.
- Both buttons must have real destinations. Use existing routes and do not invent routes without checking the app.

### Hero motion

Use Motion for React (`motion` package, `motion/react` imports) if it is not already installed. Check the current project before adding dependencies.

- Image: gentle reveal / clip-path transition, approximately 900–1200 ms.
- Eyebrow: fade + 8–12 px upward movement.
- Heading: reveal by whole lines / blocks, not individual characters; 700–900 ms.
- Supporting copy: subtle stagger after the heading.
- CTAs: fade / move in last.
- Optional very subtle background parallax on desktop only. Do not make the photo drift enough to distract from the text.
- No auto-rotating hero carousel. The task has a single hero concept and no supplied multi-slide content. Do not add fake left/right slider arrows.
- On reduced-motion preference, remove parallax and use minimal opacity transitions or no animation.

## 4. About / धाम परिचय — reference-matched editorial split

### Desired composition

Match the second supplied reference screenshot's composition:

- Clean near-white / warm cream section surface.
- Large portrait devotional photograph on the left.
- Strong ceremonial gold frame around the photograph.
- Text on the right, vertically centred or slightly above centre.
- Generous open whitespace around both columns.
- A small orange / sindoor eyebrow with a short decorative horizontal rule.
- Prominent Hindi heading, clear paragraphs and a separate scriptural quotation.

The photograph should feel like a framed devotional image, not an ordinary product card. Do not replace the composition with a small rounded image beside a stack of UI cards.

### Image rules

- Asset name: `/images/temple/hanuman-lala-about-portrait.webp`.
- Recommended source dimensions: 1200 × 1600 px, 3:4 (or 4:5).
- Use a placeholder with the same portrait ratio and framing if the real Hanuman Lala photograph is not yet available.
- Do not represent an unrelated stock Hanuman image as the actual deity at Vateshwar Dham.
- Do not crop the face, folded hands, feet or important arch / shrine context.
- Use `object-fit: cover` and tune `object-position` after inspecting the image.

### Frame treatment

The second reference uses a bold yellow / gold frame. Translate this into the approved theme without losing its visual strength:

- Outer frame: 8–12 px antique or ceremonial gold (`--color-ceremonial-gold` / `--color-antique-gold`).
- Inner mat: 5–8 px warm ivory.
- Optional fine inner sindoor line: 1–2 px.
- Square corners.
- Optional small corner ornament only if it is understated and does not compete with the photograph.
- Do not use a thin 1 px border only; the frame must visibly read as a framed sacred image.
- Do not make the whole image container rounded.

### Desktop dimensions and layout

At 1440 px viewport:

- Content max width: approximately 1240–1320 px.
- Two columns: image 460–500 px wide; copy 460–540 px wide.
- Image target height: 600–670 px.
- Column gap: 80–104 px.
- Section vertical padding: 104–128 px.
- Text vertically centred or slightly above the centre of the image.

At 1920 px, retain a centred content container; do not stretch the image and paragraph to opposite screen edges.

### Exact Hindi content — preserve verbatim

Eyebrow:

`हमारी आस्था · हमारी परम्परा`

Heading:

`श्रीराम-भक्ति से आलोकित, हनुमान लला का पावन धाम`

Paragraph 1:

`वातेश्वरधाम में श्रीराम का नाम हमारी भक्ति का आधार है और हनुमान लला का स्मरण हमें सेवा, समर्पण और विनम्रता का मार्ग दिखाता है।`

Paragraph 2:

`श्री हनुमान जी का जीवन हमें यह भाव सिखाता है कि सच्ची शक्ति अहंकार में नहीं, बल्कि प्रभु के प्रति अनन्य निष्ठा में है। इसी रामभक्ति और सेवाभाव से प्रेरित होकर यहाँ श्रद्धालु सामूहिक आराधना, पाठ, पूजन और विभिन्न आयोजनों से जुड़ते हैं।`

Scripture:

`मंगल भवन अमंगल हारी।`

`द्रवउ सो दसरथ अजिर-बिहारी॥`

Attribution:

`श्रीरामचरितमानस · बालकाण्ड · चौपाई`

Optional CTA:

`धाम की परम्परा जानें`

Do not invent temple founding dates, founders, miracles, origin stories or unverified historical claims.

### About typography

- Heading: Tiro Devanagari Hindi Regular, 38–46 px desktop / 29–35 px mobile, line-height around 1.25.
- Eyebrow: Hind Semibold, 13–14 px, sindoor / kesariya accent.
- Body: Hind Regular, 17–18 px desktop / 16–17 px mobile; line-height 1.7–1.85.
- Scripture: Tiro Devanagari Hindi Regular, 25–30 px desktop / 21–25 px mobile; line-height 1.65.
- Attribution: Hind Regular, 13–14 px.
- Do not squeeze the body into a narrow column to make the image larger. Maintain comfortable line length.

### Scripture quotation styling

Place the quote after the two paragraphs, or at the lower edge of the text column:

- A fine vertical antique-gold or sindoor rule.
- Generous left padding.
- Tiro Devanagari Hindi for the chaupai.
- Small, clear attribution below.
- No oversized rounded background panel.
- Avoid decorative quotation marks if they collide with the Devanagari glyphs.

### Mobile About layout

- Stack image first, text below.
- The portrait image uses the full available content width while preserving its ratio.
- Reduce frame thickness to 6–8 px if needed, but retain a visible gold mat.
- Text is full-width with readable paragraph line lengths.
- Keep a clear gap between image and text.
- Do not retain a two-column arrangement at 360–430 px by shrinking both columns.
- Verify no heading, matra or quotation overflows the viewport.

### About motion

- Image: one-time reveal using clip-path or opacity + transform, 700–1000 ms.
- Eyebrow then heading then paragraphs appear with a subtle stagger (80–120 ms between groups).
- The scripture rule may animate its height / scaleY before the quote appears.
- Keep all text in the document and accessible before / without animation.
- No parallax on the portrait image if it affects reading or mobile performance.

## 5. Shared design details

Use the design tokens from `theme.md`. Do not define competing component-specific colours or spacing values unless there is a clear reason.

- Main backgrounds: alternate `--color-ivory` and `--color-cream`.
- Headings: `--color-sindoor` or `--color-charcoal` depending on the photographic background.
- Body: `--color-charcoal`.
- Eyebrows: kesariya / sindoor with a small horizontal gold or orange rule.
- Decorative frame: antique / ceremonial gold.
- No generic beige blocks as a substitute for images.
- No excessive rounded corners, glassmorphism, floating blobs, neon gradients or generic dashboard UI.

## 6. Technical implementation requirements

1. Use the existing Next.js App Router / React / TypeScript setup. Do not scaffold a new project.
2. Inspect the existing code before editing. Identify the actual files rendering the current hero and about components.
3. Preserve routes, language switching, all other homepage sections, content and footer.
4. Create / reuse small components where appropriate:
   - `HeroSection`
   - `AboutSection`
   - `SectionEyebrow`
   - `PrimaryButton`
   - `SecondaryButton`
   - `FramedDevotionalImage`
   - `ScriptureQuote`
   - `Reveal` / motion wrapper
5. Keep components modular and content separate from JSX. Use the current project's established directory conventions.
6. Use CSS variables from `theme.md` as the source of truth.
7. Use Next.js `next/font` to self-host the fonts. Prefer `next/font/google` for supported fonts; otherwise use official local WOFF2 assets with `next/font/local`. Do not use remote CSS imports.
8. Verify actual loaded fonts in browser devtools, especially Tiro Devanagari Hindi and Hind. The Hindi and Latin subsets must both be included where required.
9. Use Next.js Image for local images with correct `sizes`, `alt`, `priority` / lazy-loading choices. The hero image should be prioritised; do not lazy-load the LCP image.
10. Use Motion for React only where required. Keep server/client component boundaries small. Sections remain Server Components unless animation or interaction requires a Client Component.
11. Keep the hero image / overlay / text separate so the scrim can be tuned without editing the photograph.
12. Use semantic landmarks and headings. There must be one primary H1 for the page. Do not create multiple H1s inside the Hero and About.
13. The header remains above the Hero. Keep the Hero full-bleed, but do not overlap the header's click targets.
14. Buttons must be functional and point to existing routes / sections.
15. Remove any debug tools, theme-editor pills, floating badges, buy-template artefacts or unexplained fixed-position controls visible in the current screenshot, unless the project intentionally uses one as a user-facing feature.

## 7. Responsive QA requirements

Test at these viewport widths:

- 360 × 800
- 375 × 812
- 390 × 844
- 768 × 1024
- 1024 × 768
- 1280 × 800
- 1440 × 900
- 1920 × 1080

For each viewport check:

- No horizontal overflow.
- Header navigation works and remains legible.
- Hero text stays within the safe area of the image.
- Hero CTAs remain visible and tappable.
- Image focal point is not cropped incorrectly.
- About photo frame stays intact.
- About text does not become a narrow unreadable column.
- Devanagari conjuncts / matras are not clipped.
- All decorative borders remain aligned.
- No excessive blank space or overlapping content.

Do not treat a 363 px screenshot as a miniaturised desktop screenshot. Mobile must use a real stacked composition and art-directed image crop.

## 8. Motion and accessibility QA

- Test scroll reveal in a real browser.
- Test keyboard focus on both CTAs.
- Test touch and pointer behaviour where relevant.
- Honour `prefers-reduced-motion: reduce`.
- No auto-playing carousel.
- Avoid large scroll-linked animations that cause jank.
- Do not make text invisible until JavaScript animation has completed.
- Use meaningful alt text for actual temple images; for purely decorative ornament SVGs, use empty alt / `aria-hidden="true"`.

## 9. Required implementation workflow

Follow this exact sequence:

1. Inspect project files, package versions, current Hero and About implementation, existing design tokens, and locale system.
2. Report briefly which existing files will be reused or changed. Do not ask for approval; proceed with the implementation.
3. Implement the global tokens / font loading from `theme.md` only where needed, without restyling unrelated sections.
4. Rebuild the Hero to match the full-width reference composition.
5. Rebuild About to match the gold-framed portrait + editorial split reference.
6. Add the specified motion and functional CTAs.
7. Run lint, TypeScript checks and a production build using the project's scripts.
8. Run the site and capture screenshots at minimum 390 px, 768 px, 1440 px and 1920 px widths if browser tooling is available.
9. Inspect the screenshots and correct any mismatch before claiming completion.
10. Provide a concise summary of changed files, any missing real images, checks run, and any remaining issues.

Do not claim visual verification if no browser screenshot was captured. If browser tooling is unavailable, state that clearly and still complete the code and build checks available in the environment.

## 10. Acceptance criteria — do not finish until these are met

- [ ] Hero is a wide panoramic full-bleed background under the header.
- [ ] Hero image has a warm peach / rose / golden-hour filter, not a dark black wash.
- [ ] Hindi title, approved subheading, paragraph and CTAs are directly overlaid on the image.
- [ ] All three approved Hindi expressions remain unchanged in the relevant experience.
- [ ] The hero is not boxed, card-based, rounded or constrained to a content column.
- [ ] About uses a large portrait image on the left and text on the right at desktop sizes.
- [ ] About image has a substantial ceremonial gold frame and square corners.
- [ ] About content uses the approved Hindi heading, paragraphs and Ramcharitmanas chaupai.
- [ ] Tiro Devanagari Hindi and Hind are loaded and visibly used; English fonts are retained for the English locale.
- [ ] Mobile is properly stacked and art-directed, not squeezed into two columns.
- [ ] Animations are graceful, functional and reduced-motion aware.
- [ ] Existing sections / routes are preserved.
- [ ] No debug / demo floating pills remain.
- [ ] Lint / type check / production build pass, or any failures are explicitly reported.
- [ ] Screenshots have been inspected at desktop and mobile widths, if browser tooling is available.

**Final reminder:** We are not building a generic landing page. Reconstruct the target visual language from the two supplied screenshots and implement it faithfully within the Vateshwar Dham identity defined in `theme.md`. The Hero and About sections must establish the quality bar for the rest of the website.

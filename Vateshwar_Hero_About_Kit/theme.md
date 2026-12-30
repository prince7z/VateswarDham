# Vateshwar Dham — Design System & Theme

> **Status:** Source of truth for the Vateshwar Dham website  
> **Scope:** Global visual foundations, typography, colour, spacing, responsive rules, imagery and motion. The first implementation milestone applies this system to the **Hero** and **About / धाम परिचय** sections.  
> **Brand:** वातेश्वरधाम मंदिर · श्री हनुमान लला  
> **Location:** पिपरिया, जबलपुर, मध्यप्रदेश  
> **Core idea:** A digital temple courtyard rooted in Ram Bhakti, Hanuman devotion, seva, Indian cultural heritage and community.

---

## 1. Design philosophy

The website must feel like an Indian devotional and cultural experience built with modern web technology. It must **not** look like a generic AI-generated landing page with saffron colours applied to it.

The visual direction combines:

1. **Indian temple architecture:** ceremonial frames, arch-inspired geometry, carved-line details, restrained floral or lotus motifs, and considered use of antique gold.
2. **Traditional Hindi literary character:** expressive Devanagari typography, thoughtful line breaks, scriptural quotations with correct attribution, and naturally written Hindi.
3. **Ram Bhakti and Hanuman devotion:** sindoor, kesariya, marigold, warm light, devotional photographs and a calm sense of reverence.
4. **Contemporary editorial composition:** large photography, asymmetrical image/text layouts, generous whitespace, precise typography and intentional motion.

### Design principles

- Lead with **real temple photography**, not gradients, icons or generic religious stock imagery.
- Use Hindi as a first-class visual language on the Hindi experience. Do not shrink Hindi copy into a secondary caption style.
- Do not translate English sentence-by-sentence. The Hindi and English versions should express the same intent in natural writing for each language.
- Vary section compositions. Do not repeat the same three-card grid throughout the homepage.
- Prefer square or sharp-cornered geometry, editorial framing and thin ornamental borders over excessive rounded cards.
- Keep decorative elements purposeful and subtle. Avoid clutter, random mandalas, emoji decoration, excessive gold, or ornamental patterns behind long paragraphs.
- Motion should feel graceful and deliberate, never bouncy, noisy or gimmicky.
- The website should remain readable, accessible, quick to load and calm to use.

## 2. Brand language — approved expressions

These expressions are approved and must remain exactly as written wherever they are used:

> **राम नाम की छाँव, हनुमत कृपा का धाम।**

> **श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।**

> **श्रद्धा, समर्पण और सद्भाव**

Do not rewrite, shorten, transliterate or alter punctuation in these three approved expressions.

### Preferred Hindi vocabulary

Use naturally and sparingly where relevant:

- आराधना
- वंदना
- अर्चना
- सेवाभाव
- अनन्य भक्ति
- मंगलमय
- पावन
- संकीर्तन
- अखण्ड पाठ
- भक्त-वृन्द
- लोकमंगल
- समर्पण
- कृपादृष्टि
- श्रद्धा-सुमन

Avoid making every sentence highly Sanskritised. The website must remain understandable to ordinary devotees and younger visitors.

### Scripture handling

A quotation must preserve its exact wording, correct classification (दोहा / चौपाई / श्लोक), and attribution. Never fabricate a verse or present a paraphrase as scripture.

Approved example for the About section:

> मंगल भवन अमंगल हारी।  
> द्रवउ सो दसरथ अजिर-बिहारी॥

Attribution: **श्रीरामचरितमानस · बालकाण्ड · चौपाई**.

## 3. Colour system

Use warm, temple-inspired colours with enough contrast for accessible text. The brand should feel rich and devotional, not uniformly beige.

### Core palette

| Token | Hex | Purpose |
|---|---|---|
| `--color-ivory` | `#FAF4E9` | Main warm page background |
| `--color-cream` | `#FFFDF8` | Clean reading surfaces and About background |
| `--color-parchment` | `#F2E6D3` | Soft section alternation and quotations |
| `--color-sand` | `#E7D5B8` | Subtle separators and muted surfaces |
| `--color-sindoor` | `#A7352D` | Main devotional brand colour, headings and emphasis |
| `--color-vermilion` | `#C94A35` | Secondary red accent and active states |
| `--color-kesariya` | `#E77929` | Primary CTA accents and small highlights |
| `--color-antique-gold` | `#C49A4D` | Borders, decorative rules and frames |
| `--color-ceremonial-gold` | `#D6AA28` | Strong photo frame / ceremonial highlight, used sparingly |
| `--color-maroon` | `#652720` | Deep devotional surface and footer accents |
| `--color-charcoal` | `#29251F` | Primary body text and dark footer |
| `--color-muted` | `#71675D` | Secondary text |
| `--color-border` | `#DDCEB7` | Subtle borders |
| `--color-white` | `#FFFFFF` | Pure white only where useful |

### Colour use rules

- Main pages alternate between `ivory` and `cream`; do not make every section the same beige.
- Use `sindoor` for important Hindi headings and selected emphasis.
- Use `kesariya` for primary CTA fills, small eyebrow accents and active indicators.
- Use `antique-gold` for ornamental rules and fine borders.
- Reserve `ceremonial-gold` for prominent image framing or a few ceremonial details. Never use it as a large page background.
- Use `maroon` for a small number of strong devotional moments, not every section.
- Use `charcoal` for body text. Do not use pale grey for essential text.
- The hero's warm photo filter may use soft peach, saffron and warm ivory tints, but the image must remain visible.

### Hero colour overlay reference

The Hero reference uses a warm peach / rose / golden-hour wash. Recreate the feeling with an overlay similar to:

```css
.hero__scrim {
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
      rgba(83, 35, 38, 0.00) 48%
    );
}
```

This is a starting treatment, not a fixed filter. Tune it against the actual hero photograph so the headline remains readable and the landscape is still visible. Do not put a dark black overlay across the entire image.

## 4. Typography system

### Font families

| Role | Typeface | Use |
|---|---|---|
| Hindi display / literary | **Tiro Devanagari Hindi** | Hindi hero headline, section headings where literary character matters, scripture and devotional quotations |
| Hindi UI / body | **Hind** | Hindi paragraphs, navigation, buttons, labels and practical details |
| English display | **Libre Baskerville** | English headings and editorial titles |
| English UI / body | **Inter** | English paragraphs, navigation, buttons and utility text |

### Font-source rules

- Prefer the official font sources and their Open Font License terms.
- Use `next/font` to self-host fonts at build time. Prefer `next/font/google` where supported by the installed Next.js version; otherwise download the official WOFF2 files and use `next/font/local`.
- Do not use CSS `@import` to load fonts from a third-party server at runtime.
- Include the required Devanagari and Latin subsets for Hindi/English switching.
- Tiro Devanagari Hindi is available in Regular and Italic styles. Do not pretend it has a true 600/700 bold. Use its Regular face at the appropriate size and colour; use Hind Semibold/Bold when a heavier UI-weight is needed.
- Hind supports Devanagari and Latin and has weights 300, 400, 500, 600 and 700.
- Verify that conjuncts, मात्रा, रेफ, half forms and punctuation render correctly. Inspect actual browser-computed styles; do not assume a font loaded just because it is declared in CSS.

### CSS font tokens

```css
:root {
  --font-hi-display: "Tiro Devanagari Hindi", "Noto Serif Devanagari", serif;
  --font-hi-ui: "Hind", "Noto Sans Devanagari", sans-serif;
  --font-en-display: "Libre Baskerville", Georgia, serif;
  --font-en-ui: "Inter", Arial, sans-serif;
}
```

For the Hindi locale, set `lang="hi"` on the document root and apply the Hindi family intentionally. For English, set `lang="en"` and use the English families. Do not depend on one global Latin font for both languages.

### Type scale

Values are CSS pixels at desktop unless noted. Use responsive `clamp()` values where appropriate.

| Token | Desktop | Mobile | Weight / line-height |
|---|---:|---:|---|
| `--text-hero` | 60–72 px | 38–46 px | Tiro 400; 1.16–1.25 |
| `--text-h1` | 48–56 px | 34–40 px | Tiro 400; 1.2 |
| `--text-h2` | 38–46 px | 29–35 px | Tiro 400; 1.25 |
| `--text-h3` | 28–34 px | 24–29 px | Tiro 400 / Hind 600; 1.3 |
| `--text-h4` | 22–26 px | 20–23 px | Hind 600; 1.35 |
| `--text-lead` | 19–21 px | 17–19 px | Hind 400; 1.65 |
| `--text-body` | 17–18 px | 16–17 px | Hind 400; 1.7–1.85 |
| `--text-ui` | 15–16 px | 15–16 px | Hind 500 / Inter 500; 1.45 |
| `--text-caption` | 13–14 px | 13–14 px | Hind 400 / Inter 400; 1.5 |
| `--text-scripture` | 25–30 px | 21–25 px | Tiro 400; 1.65 |
| `--text-eyebrow` | 13–14 px | 12–13 px | Hind 600; 1.5 |

### Type rules

- Do not use letter spacing on Hindi paragraphs or headings. Devanagari glyphs and vowel signs should remain naturally shaped.
- Use mild tracking only for Latin uppercase labels where needed.
- Use a line length of approximately 55–75 Latin characters or a visually comfortable Hindi measure.
- Hero heading should not span the full screen width; constrain it to roughly 11–13 Hindi words per visual line depending on font size.
- Use paragraph line-height of at least 1.65 for Devanagari.
- Avoid all-caps Latin labels as the dominant visual language.
- Never use Yatra One or other decorative display faces for body copy.

## 5. Layout and spacing system

Use a 4 px base spacing unit. Prefer generous editorial spacing over dense dashboard spacing.

### Spacing tokens

```css
:root {
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;  /* 24px */
  --space-8: 2rem;     /* 32px */
  --space-10: 2.5rem; /* 40px */
  --space-12: 3rem;   /* 48px */
  --space-16: 4rem;   /* 64px */
  --space-20: 5rem;   /* 80px */
  --space-24: 6rem;   /* 96px */
  --space-28: 7rem;   /* 112px */
  --space-32: 8rem;   /* 128px */
}
```

### Container and gutters

| Viewport | Max content width | Horizontal gutter |
|---|---:|---:|
| Wide desktop | 1320 px | 56–72 px |
| Standard desktop | 1240 px | 40–56 px |
| Laptop | 1120 px | 32–40 px |
| Tablet | 100% | 28–32 px |
| Mobile | 100% | 20–22 px |
| Small mobile | 100% | 16–18 px |

Use a centred `.container` with `width: min(100% - 2 * var(--page-gutter), var(--container-max))`.

### Section spacing

- Desktop section padding: 104–128 px vertical.
- Laptop section padding: 88–104 px vertical.
- Tablet section padding: 72–88 px vertical.
- Mobile section padding: 60–76 px vertical.
- Small feature gaps: 16–24 px.
- Editorial image/text gaps: 64–104 px desktop, 24–36 px tablet, 24 px mobile.

### Geometry and surfaces

| Token | Value | Usage |
|---|---|---|
| `--radius-none` | `0` | Hero, editorial images, feature layouts |
| `--radius-sm` | `2px` | Small input / utility control only |
| `--radius-md` | `4px` | Restrained UI surfaces |
| `--radius-lg` | `8px` | Rare utility panel, not every card |
| `--radius-pill` | `999px` | Only compact tags if unavoidable; not primary buttons |
| `--border-thin` | `1px solid var(--color-border)` | Dividers and subtle surfaces |
| `--shadow-image` | `0 12px 36px rgba(60, 35, 25, .12)` | Optional image depth |

Avoid applying `border-radius: 16px` or `24px` to every image and card. Avoid pill-shaped buttons as the default.

## 6. Header and navigation foundation

- Header height: approximately 82–92 px desktop, 66–72 px mobile.
- Use an ivory or clean white surface with a fine lower border or restrained shadow.
- The logo must be legible and have sufficient clear space.
- Desktop navigation should be calm, horizontally aligned and not crowded.
- Keep the language selector accessible and obvious without competing with the temple identity.
- Mobile navigation must collapse into a clear, accessible menu button and a full-width or drawer menu. Do not shrink desktop navigation to fit a phone.
- Header may be sticky only if it does not obscure the hero or create a large visual bar while scrolling.
- Do not include template-demo controls, purchase badges, debug pills or unexplained floating widgets.

## 7. Hero section — canonical visual treatment

### Composition

- Full viewport-width, full-bleed panoramic photograph.
- The hero begins directly beneath the normal site header; it is not a rounded card inside the page container.
- Desktop height target: `min-height: clamp(600px, calc(100svh - 88px), 820px)`; adjust if the header height differs.
- Use `background-size: cover` / `object-fit: cover`, with a carefully selected focal point.
- Place all text directly over the photograph, aligned to the left in a controlled content width.
- Desktop text block: approximately 540–650 px max width, vertically centred, positioned about 13–16% from the left edge of the container.
- The background should evoke the supplied reference: a wide Indian landscape / temple scene with warm mist, a peach-pink-golden-hour atmosphere and a temple or cultural landmark visible in the composition.
- Apply a warm peach / saffron / ivory scrim to harmonise the photo and protect text contrast. Preserve visible photographic detail.
- Use sindoor / deep maroon for the headline, not pale grey.
- A small devotional eyebrow may appear above the heading, e.g. `॥ जय श्रीराम ॥` or `वातेश्वरधाम · पिपरिया, जबलपुर`.
- Add the approved hero title, approved subheading, a short supporting paragraph and two Hindi CTAs.
- Do not add an automatic carousel unless the temple supplies multiple approved hero photographs. No fake arrows or slider controls for a single static hero image.

### Approved Hero content

**Eyebrow:** `॥ जय श्रीराम ॥`  
**Headline:** `राम नाम की छाँव, हनुमत कृपा का धाम।`  
**Subheading:** `श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।`  
**Supporting copy:** `पिपरिया की पावन धरा पर स्थित वातेश्वरधाम — जहाँ श्रीराम का स्मरण, हनुमान लला की आराधना और सेवा का भाव एक साथ प्रवाहित होते हैं।`  
**Primary CTA:** `धाम का परिचय`  
**Secondary CTA:** `सेवा में सहभागी बनें`

The English experience must be independently written. Suggested direction (do not literal-translate):

**Headline:** `Where Ram Bhakti inspires every act of seva.`  
**Supporting idea:** `A place devoted to Shri Ram, inspired by Hanuman Lala and brought together through service.`  
**CTAs:** `Discover the Dham` / `Be Part of Seva`.

### Mobile Hero

- Use a separate art-directed mobile image when available, ideally portrait 4:5 or 3:4.
- Do not crop the desktop image automatically if it removes the temple, deity or important focal point.
- Target a 640–760 px tall hero on common phones, adjusted for actual viewport and header height.
- Text must remain over the image, usually in the lower-left or lower third where the overlay is strongest.
- Use a stronger lower warm scrim on mobile if needed; never place text over a visually noisy region.
- Keep headline at 38–46 px where space permits, and never let it collide with the CTA.
- Buttons stack on narrow screens or sit side by side only if each remains comfortably tappable.

## 8. About / धाम परिचय section — canonical visual treatment

### Composition

- Use a clean cream / ivory / near-white section surface.
- Place a large vertical photograph of **Hanuman Lala** on the left and the Hindi editorial content on the right on desktop.
- The image should be the visual anchor: target aspect ratio 4:5 or 3:4, approximately 460–500 px wide and 600–670 px tall at a 1440 px desktop viewport.
- Use a visually substantial ceremonial frame inspired by the provided screenshot: an outer antique-gold or ceremonial-gold border around 8–12 px, a thin inner ivory mat, and optionally a very thin sindoor line. It should feel like a framed devotional image, not a generic UI card.
- Keep image corners square. No rounded image card.
- Text column target width: 460–540 px. Align its vertical centre with the main image or slightly above centre.
- Add a small orange / sindoor eyebrow with a short horizontal rule, e.g. `हमारी आस्था · हमारी परम्परा`.
- Use a large Tiro Devanagari Hindi heading, readable paragraphs in Hind and a scripture quotation as a distinct typographic block.
- The scripture block may use a fine gold or sindoor vertical rule, generous padding and a small attribution. Do not put the quote inside a large rounded coloured card.
- Desktop layout should have strong whitespace around the image and text, matching the supplied About reference composition.

### Approved About content

**Eyebrow:** `हमारी आस्था · हमारी परम्परा`  
**Heading:** `श्रीराम-भक्ति से आलोकित, हनुमान लला का पावन धाम`  

**Paragraph 1:**  
`वातेश्वरधाम में श्रीराम का नाम हमारी भक्ति का आधार है और हनुमान लला का स्मरण हमें सेवा, समर्पण और विनम्रता का मार्ग दिखाता है।`

**Paragraph 2:**  
`श्री हनुमान जी का जीवन हमें यह भाव सिखाता है कि सच्ची शक्ति अहंकार में नहीं, बल्कि प्रभु के प्रति अनन्य निष्ठा में है। इसी रामभक्ति और सेवाभाव से प्रेरित होकर यहाँ श्रद्धालु सामूहिक आराधना, पाठ, पूजन और विभिन्न आयोजनों से जुड़ते हैं।`

**Scripture quotation:**  
`मंगल भवन अमंगल हारी।`  
`द्रवउ सो दसरथ अजिर-बिहारी॥`  
**Attribution:** `श्रीरामचरितमानस · बालकाण्ड · चौपाई`

**CTA (if required):** `धाम की परम्परा जानें`

Do not invent the temple's founding date, founder, historical events, miracles, origin story or other unverified facts. The About section should speak to the devotion and community, not claim a specific history that has not been supplied.

### Mobile About

- Stack image first and text second.
- Image should use the full available content width while preserving the 4:5 portrait ratio.
- Keep its ceremonial border visible at mobile width; reduce frame thickness to 6–8 px if necessary.
- The text column becomes full width, with heading and paragraph line lengths kept readable.
- Scripture quote remains a distinct block with enough vertical breathing room.
- Do not keep the two-column desktop layout on mobile by shrinking both columns.

## 9. Buttons and controls

- Primary CTA: kesariya or sindoor fill, cream/white text, square-to-lightly-rounded corners (2–4 px), clear hover/focus state.
- Secondary CTA: transparent / cream surface with a 1 px antique-gold or sindoor border and dark text.
- Button height: 48–54 px desktop, at least 48 px mobile.
- Horizontal padding: 22–30 px.
- Use a small arrow icon only where it clarifies navigation; animate it by a few pixels on hover.
- Avoid oversized pill buttons, neon gradients, glassmorphism and floating CTA bubbles.
- Every CTA must have a real destination or action. Remove non-functional buttons.

## 10. Motion and interaction language

Primary animation library: **Motion for React** (`motion` package, imported from `motion/react`). Confirm the installed package/version before implementation.

### Motion principles

- Slow enough to feel graceful; fast enough not to delay content.
- Animate opacity and transform where possible; avoid expensive layout animation on large image areas.
- Do not animate every element. Establish a few repeated motion signatures and use them consistently.
- Use scroll-triggered animation once per element or section, not repeatedly on every small scroll.
- Avoid character-by-character Devanagari animation. Reveal words or whole text blocks so matras and conjuncts are never separated.

### Motion tokens

```css
:root {
  --motion-fast: 180ms;
  --motion-ui: 240ms;
  --motion-standard: 420ms;
  --motion-reveal: 720ms;
  --motion-image: 1000ms;
  --ease-standard: cubic-bezier(.22, 1, .36, 1);
  --ease-image: cubic-bezier(.16, 1, .3, 1);
}
```

### Hero motion

1. Background image is already present; reveal it with a restrained clip-path or opacity/scale transition.
2. Eyebrow enters first.
3. Headline enters as two natural line/block groups (not glyph-by-glyph).
4. Supporting copy follows with a subtle stagger.
5. CTAs enter last.
6. Optional very subtle background parallax on desktop only; disable on mobile if performance or readability suffers.

### About motion

- Image enters with a gentle mask / clip-path reveal, 700–1000 ms.
- Text eyebrow, heading and paragraphs use a small upward fade, staggered by 80–120 ms.
- Scripture quote may draw in its vertical border before the text appears.
- Motion must not hide text from screen readers or cause content to be unavailable when JavaScript is disabled.

### Accessibility and performance

- Respect `prefers-reduced-motion: reduce`; provide reduced or no movement.
- Avoid auto-advancing carousels and automatic hero slides unless the user explicitly requests them.
- If carousels are added later, support keyboard arrows, buttons, touch gestures, visible focus, and reduced-motion behaviour.
- No forced smooth scrolling by default.
- Keep animation on the compositor where possible (`transform`, `opacity`, clip-path used carefully).

## 11. Responsive breakpoints

Use the project's existing breakpoint system if one is established. Otherwise, start with:

```css
:root {
  --bp-sm: 390px;
  --bp-md: 768px;
  --bp-lg: 1024px;
  --bp-xl: 1280px;
  --bp-2xl: 1440px;
}
```

| Range | Behaviour |
|---|---|
| 1440 px and above | Full editorial composition, generous outer gutters |
| 1280–1439 px | Slightly narrower container; retain two-column About |
| 1024–1279 px | Reduce image width and column gap; preserve visual hierarchy |
| 768–1023 px | Compact two-column About only where both columns remain readable; otherwise stack |
| 390–767 px | Stack Hero/ About as art-directed mobile compositions |
| 360–389 px | Reduce gutters and type fluidly; never introduce horizontal overflow |

At minimum, verify 360, 375, 390, 768, 1024, 1280 and 1440 px widths.

## 12. Photography and asset requirements

All image placeholders must preserve the intended crop and composition. Do not use the same beige placeholder rectangle for every image.

### Required assets for Hero and About

| Filename | Subject | Desktop dimensions | Mobile dimensions | Aspect ratio / notes |
|---|---|---:|---:|---|
| `hero-vateshwar-landscape-desktop.webp` | Wide temple / landscape / approach image with atmospheric golden-hour or warm morning light | 2400 × 1350 px minimum | — | 16:9; keep text-safe negative space on left |
| `hero-vateshwar-landscape-mobile.webp` | Art-directed crop or separate portrait view of the same place | — | 1080 × 1440 px | 3:4; leave lower-left or lower-third text-safe region |
| `hanuman-lala-about-portrait.webp` | Actual Hanuman Lala murti / devotional image | 1200 × 1600 px | Same asset, responsive crop | 3:4 or 4:5; full subject and ornate arch must remain visible |
| `vateshwar-logo.svg` | Official logo / temple mark | Vector | Vector | Transparent background, sufficient padding |
| `temple-ornament-divider.svg` | Custom subtle temple / floral horizontal separator | SVG | SVG | Monochrome or antique gold; optional |

### Asset rules

- Until the temple supplies approved photographs, use clearly labelled local placeholders that preserve the correct aspect ratio, image focal point and intended colour treatment.
- Do not invent or generate an image that is presented as the actual temple or actual Hanuman Lala.
- Do not use a random Hanuman stock image as a representation of the deity at this specific temple.
- Do not place placeholder text visibly on the public UI. In development, use a neutral local placeholder with an unobtrusive `IMAGE PLACEHOLDER` label only if the team needs to identify missing assets.
- Use `next/image` with appropriate `sizes`, dimensions and priority. Prioritise the hero; lazy-load the About image if it is below the initial viewport.
- Use WebP or AVIF for photographs where supported. Keep SVG for the logo and ornament line art.
- Preserve correct crop with `object-position`. Do not crop the deity's face, hands, feet or important shrine details.

### Reference screenshots to keep with the project

Save the user-provided screenshots in a project folder so the coding agent can inspect them:

```text
docs/reference/
  hero-reference.webp          # User screenshot: wide pink/peach/golden-hour landscape hero with text overlay
  about-reference.webp         # User screenshot: tall Hanuman image in a gold frame at left, editorial text at right
  current-homepage-mobile.webp # Current 363px-wide page screenshot showing the existing implementation
```

These are design references, not production image assets. Do not ship screenshots containing browser chrome or external-site branding.

## 13. Technical implementation preferences

- Framework: Next.js App Router, React and TypeScript.
- Use the existing project's package manager, dependencies, lint and build conventions. Do not replace the stack without a concrete reason.
- Keep reusable components for `HeroSection`, `AboutSection`, `SectionEyebrow`, `PrimaryButton`, `SecondaryButton`, `ScriptureQuote`, `Reveal` and `FramedImage`.
- Use CSS variables from this file as the single source of truth; do not scatter one-off hex values through components.
- Server Components by default. Use Client Components only for motion, menus and real interactions.
- Use `next/font` for local/self-hosted fonts.
- Avoid adding a large UI component library for two editorial sections. Use existing project dependencies first; create custom components where the visual design requires it.
- Keep copy in a content file / locale dictionary, not scattered across JSX.
- Keep images in `/public/images/` with the naming specified above.
- Maintain semantic headings in order and meaningful image alt text.
- Make the Hindi and English content independently authored and selectable without losing the selected language on navigation.

## 14. Do-not-use list

Do not introduce the following visual patterns:

- Generic AI/SaaS landing-page templates.
- Repeated identical beige rectangles as image placeholders.
- Excessively rounded cards or pill-shaped primary buttons.
- Glassmorphism, neon gradients, random glow effects or floating blobs.
- Excessive shadows around every component.
- Tiny Hindi text combined with dominant English headings on the Hindi version.
- Emoji in place of real devotional imagery or temple motifs.
- Random stock temple images presented as Vateshwar Dham.
- Auto-rotating hero sliders without supplied content and a real reason.
- Fake carousel arrows that do not work.
- Decorative animation that harms reading or mobile performance.
- Debug widgets, template purchase badges, theme-demo controls or unexplained floating pills.

## 15. Quality gates

Before any section is considered complete, verify:

- The Hindi fonts are actually loaded and rendered in the browser.
- All approved Hindi expressions remain exact.
- Hero is full-bleed and its heading is directly over the photograph.
- The hero filter looks warm peach / saffron / pink-gold, not a dark black overlay.
- Hero text remains readable over every part of its responsive image crop.
- About matches the two-column reference: large gold-framed vertical Hanuman image at left, editorial text at right.
- Image frame has square corners and meaningful ornamental weight.
- Mobile layout reflows deliberately; it does not squeeze desktop columns.
- There is no horizontal overflow at 360 px.
- CTAs navigate to real routes or perform real actions.
- Animations work, are restrained and respect reduced motion.
- No external-site demo artefacts or unexplained floating controls remain.
- `npm run lint` (or the project's equivalent) passes.
- Production build passes.

## 16. Official design / technical references

- Tiro Devanagari Hindi — official typeface and licence information: https://www.tiro.com/fonts/tiro-devanagari-hindi
- Hind typeface — design description and Devanagari / Latin support: https://github.com/itfoundry/hind
- Libre Baskerville — official project: https://github.com/impallari/libre-baskerville
- Next.js App Router — Server and Client Components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Next.js font optimisation: https://nextjs.org/docs/app/getting-started/fonts
- Motion for React: https://motion.dev/docs/react
- Motion `useScroll`: https://motion.dev/docs/react-use-scroll
- Motion `useInView`: https://motion.dev/docs/react-use-in-view
- Motion gestures: https://motion.dev/docs/react-gestures

---

## 17. Current implementation milestone

**Implement only the Hero and About / धाम परिचय sections first.**

Do not redesign every other homepage section in the same pass. Establish these two sections as the visual benchmark for the rest of the website. Once they have been reviewed and accepted, the same design system can be applied to Seva, Volunteers, Celebrations, Cricket Cup, Vriksharopan Abhiyan, Testimonials, News and Location.

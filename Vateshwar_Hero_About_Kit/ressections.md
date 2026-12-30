# Implementation Prompt — Reconstruct the Remaining Vateshwar Dham Website

> **Project:** वातेश्वरधाम मंदिर · श्री हनुमान लला  
> **Location:** पिपरिया, जबलपुर, मध्यप्रदेश  
> **Framework:** Existing Next.js App Router project, React and TypeScript  
> **Scope:** Reconstruct every homepage section after the already-approved Hero and About sections, plus the related detail/archive pages, interactions, footer and responsive behaviour.

---

## MASTER PROMPT — COPY FROM HERE

You are a senior creative director, Indian cultural and devotional editorial designer, motion designer, UX engineer and expert Next.js / React / TypeScript developer.

Work inside the **existing Vateshwar Dham Next.js repository**. The Hero and About sections have been handled in a separate implementation milestone. Your task now is to reconstruct the remaining homepage experience and the connected detail pages so that the complete website feels coherent with the approved Vateshwar Dham identity.

This is not a generic landing-page build. It is a culturally rooted digital experience for a real temple and its community.

## 0. Read the project references before changing code

Read these files completely:

1. `theme.md` — mandatory global design-system source of truth. Follow its colour, typography, spacing, geometry, imagery, motion, responsive and accessibility rules.
2. `reconstruction-prompt.md` or the earlier Hero/About implementation prompt, if present — use it to understand the approved Hero and About components and preserve their visual language.
3. The current project README and existing content / locale files.

Inspect the repository before implementation:

- `package.json`, lockfile and installed versions.
- App Router routes and layouts.
- Existing Hindi / English locale strategy and language switcher.
- Current Hero and About components and the global CSS variables.
- Existing section components, shared UI, animation utilities and image assets.
- Current homepage screenshot at desktop and mobile sizes, if available.

Do not start a new project. Do not replace the router, styling system or package manager without a concrete technical reason. Extend the existing architecture. Reuse existing components when they are sound; create purpose-built components when existing generic components cannot achieve the design.

## 1. Scope and preservation rules

### Reconstruct these remaining homepage sections

1. Seva / सेवा-सहभागिता — three activity features.
2. Volunteers / सेवक — two profile previews, a wide group photograph and CTA.
3. Celebrations / पर्वोत्सव — four festival previews and CTA.
4. Cricket Cup / वातेश्वरधाम क्रिकेट कप — one editorial feature and CTA.
5. Vriksharopan Abhiyan / वृक्षारोपण अभियान — dedicated editorial feature, mission and swipeable gallery.
6. Testimonials / भक्त-वृन्द के अनुभव.
7. News and media / समाचार एवं झाँकियाँ — mixed article, photo and video feed.
8. Location / धाम तक पहुँचें — destination photograph/address panel that swipes to a map panel.
9. Closing devotional statement.
10. Footer and all relevant navigation / social / contact links.

### Create or complete these detail/archive routes

- `/seva`
- `/volunteers` (or preserve the existing route name, if one is already established)
- `/utsav`
- `/cricket-cup`
- `/vriksharopan`
- `/samachar`
- `/sampark` if contact is not already implemented

Use the existing locale routing convention. If the project uses `[locale]`, preserve it. Do not introduce a competing routing system.

### Important architectural decisions

- **Do not create twenty Cricket Cup season pages.** There is exactly one Cricket Cup detail page. All Seasons 01–20 live inside one archive / selector / timeline on that page.
- Do not create one route per volunteer or per festival for the initial release.
- Volunteers live in one directory/detail page.
- The four celebrations live in one Celebrations page with sections, anchors or filters.
- News uses one archive page. Individual article routes may be created later only for genuine article content with a real slug and body.
- Vriksharopan has one campaign page with one year-wise timeline/gallery, not a route for every year.
- Keep the homepage concise. It introduces each subject and sends visitors to its relevant detail page.
- Do not rebuild or regress the already-approved Hero and About sections. Keep their markup, visual composition and copy intact unless a shared component needs a non-breaking integration fix. Do not restyle them as part of this milestone.

## 2. Non-negotiable creative direction

The site must feel like a thoughtfully designed Indian devotional and cultural publication with a living community behind it.

It must **not** look like:

- A generic AI-generated landing page.
- A SaaS dashboard or startup marketing template.
- A sequence of identical beige cards.
- A modern template with saffron colours merely applied to it.
- A grid of tiny cards squeezed onto mobile.

It should feel:

- Rooted in Shri Ram Bhakti and Hanuman Lala's ideal of selfless seva.
- Literary and expressive in Devanagari.
- Rich, warm and authentic without being gaudy.
- Photographic and editorial, with different compositions for different stories.
- Contemporary in its interactions and performance, but traditional in its visual soul.

### Approved brand lines — preserve exactly

Use these expressions exactly wherever they appear. Do not rewrite, shorten or alter punctuation:

> **राम नाम की छाँव, हनुमत कृपा का धाम।**

> **श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।**

> **श्रद्धा, समर्पण और सद्भाव**

### Other approved homepage headings

- Seva: `आइए, श्रद्धा को सेवा का रूप दें।`
- Volunteers: `जो सेवा में जुटे हैं, वही इस धाम की शक्ति हैं।`
- Celebrations: `भक्ति के रंग, उत्सव की उमंग।`
- Cricket Cup: `मैदान से समुदाय तक — क्रिकेट कप के 20 सीज़न।`
- Vriksharopan: use the campaign heading `एक पौधा, आने वाली पीढ़ियों के नाम।`
- Testimonials: `श्रद्धा के अनुभव, अपनेपन की बातें।`
- News: `धाम की गतिविधियाँ, आपके साथ।`
- Location: `धाम तक पहुँचें।`
- Closing: `श्रीराम का स्मरण, हनुमत कृपा का वरण।`
- Closing supporting line: `आइए, श्रद्धा और सेवा के इस पावन भाव से जुड़ें।`

Do not use excessive Sanskrit vocabulary just to make the website appear traditional. The Hindi should sound natural, dignified, emotionally warm and understandable to ordinary devotees and younger visitors.

## 3. Language and cultural writing rules

The website is bilingual: Hindi and English. English must not be a word-for-word translation of Hindi.

- Hindi should be the primary literary voice on the Hindi experience.
- Use Tiro Devanagari Hindi for expressive headings and scripture, Hind for body text, interface, captions and navigation.
- Use Libre Baskerville for English editorial headings and Inter for English body / UI.
- Write English independently while preserving the same meaning and emotional intent.
- Keep the copy from the earlier approved content where it is repeated. Do not invent new temple history or claims.
- Keep all user-facing content in content dictionaries / locale files, not embedded throughout JSX.
- Switching language must update navigation, content, CTAs, metadata and accessible labels, and preserve the selected language while navigating.

### Scripture and quotation rules

- Preserve exact wording, classification and attribution.
- Never write a paraphrase and label it a doha, chaupai or shloka.
- Do not introduce extra quotations unless their text and source have been verified.
- The already-approved About quotation remains in the About section; do not duplicate it in every section.

## 4. Apply `theme.md` exactly

`theme.md` is the global source of truth. Do not define a second palette or typography system in this task.

Key palette reminders:

- Ivory `#FAF4E9`
- Cream `#FFFDF8`
- Parchment `#F2E6D3`
- Sand `#E7D5B8`
- Sindoor `#A7352D`
- Vermilion `#C94A35`
- Kesariya `#E77929`
- Antique gold `#C49A4D`
- Ceremonial gold `#D6AA28` (very sparing)
- Maroon `#652720`
- Charcoal `#29251F`
- Muted `#71675D`

### Font roles

- Hindi display: Tiro Devanagari Hindi.
- Hindi body / UI: Hind.
- English display: Libre Baskerville.
- English body / UI: Inter.

### Layout reminders

- Wide desktop content width: approximately 1320 px.
- Standard desktop: approximately 1240 px.
- Mobile gutters: approximately 20–22 px; small mobile 16–18 px.
- Desktop section vertical padding: 104–128 px.
- Mobile section vertical padding: 60–76 px.
- Editorial image/text gap: 64–104 px desktop, 24–36 px tablet, around 24 px mobile.
- Use square-cornered editorial images, light borders and a restrained 2–8 px radius only when appropriate. Do not put every image in a large rounded card.

Do not copy token values into dozens of components. Use the project's central CSS variables / design tokens.

## 5. Homepage order and visual rhythm

Use this order unless the current approved Hero/About page already establishes a slightly different order that should be preserved:

1. Header (keep existing approved header; only integrate links if needed).
2. Existing Hero (preserve).
3. Existing About (preserve).
4. Seva.
5. Volunteers.
6. Celebrations.
7. Cricket Cup.
8. Vriksharopan Abhiyan.
9. Testimonials.
10. News and media.
11. Location.
12. Closing devotional statement.
13. Footer.

The page must have visual rhythm. Alternate cream / ivory surfaces and one or two distinctive deep-colour sections. Do not use the same layout for every section. Use a mix of:

- Three-image activity panels.
- Asymmetric editorial feature layouts.
- Large landscape photographs.
- Full-width group-photo strips.
- Horizontal galleries with real swipe affordance.
- Typographic testimonial panels.
- Mixed-media news rails.
- A two-slide destination / map interaction.

Every section should have its own composition while remaining recognisably part of the same visual system.

## 6. Section A — Seva / सेवा-सहभागिता

### Purpose

Explain how devotees can participate in the Dham's regular worship and activities. The three activities must be presented as offerings and opportunities for participation, not commercial service packages.

### Exact Hindi copy

Eyebrow: `सेवा ही साधना है`

Heading:

`आइए, श्रद्धा को सेवा का रूप दें।`

Introduction:

`धाम की प्रत्येक गतिविधि में भक्तों का सहयोग और सहभागिता ही इसकी सामूहिक शक्ति है। आप अपनी श्रद्धा, समय और सामर्थ्य के अनुसार सेवा से जुड़ सकते हैं।`

### Three activities

#### 1. मंगलवार की सामूहिक आराधना

`प्रत्येक मंगलवार हनुमान लला की आराधना, आरती और श्रीराम नाम के स्मरण में सहभागी बनें।`

English title: `Tuesday Prayer Gathering`

English description:

`Join the weekly gathering for prayer, aarti and remembrance of Hanuman Lala.`

Image: actual Tuesday prayer / aarti gathering.

Asset: `seva-tuesday-prayer.webp` — 1200 × 900 px, 4:3.

#### 2. अखण्ड रामायण पाठ

`श्रीरामचरितमानस के अखण्ड पाठ में पाठ, श्रवण और सेवा के माध्यम से अपनी सहभागिता अर्पित करें।`

English title: `Akhand Ramayan`

English description:

`Participate in the continuous recitation of the Ramcharitmanas through reading, listening or supporting the arrangements.`

Image: actual Ramcharitmanas recitation / scripture in the temple.

Asset: `seva-akhand-ramayan.webp` — 1200 × 900 px, 4:3.

#### 3. पूजन एवं अर्चना

`विभिन्न पूजन एवं विशेष अवसरों पर श्रद्धापूर्वक भाग लेकर अपनी भक्ति अर्पित करें।`

English title: `Puja and Worship`

English description:

`Learn about special pujas and observances, and take part with reverence.`

Image: actual puja / archana / puja thali in the Dham.

Asset: `seva-puja-archana.webp` — 1200 × 900 px, 4:3.

### Homepage design

Desktop:

- Make this a refined three-column composition, with three substantial landscape images and clear editorial text beneath or beside them.
- Do not make tiny service tiles. At a 1440 px viewport each item must have enough width for a 2-line title and a short readable description.
- Use a small numbered marker or thin ornamental rule to distinguish the three offerings. Avoid decorative icon overload.
- Keep card corners square or minimally rounded.
- Include one section-level CTA: `सेवा की जानकारी देखें` / `Explore Seva`.

Tablet:

- Use two columns if the available width supports readable card widths; let the third item move to the next row, or use a horizontal carousel.

Mobile:

- Use a real swipeable carousel with one large card visible and a small portion of the next card to signal horizontal movement, OR stack the three items vertically if that gives better reading flow.
- Never squeeze three cards into a 360–390 px viewport.
- Include arrow buttons on larger mobile / desktop, drag / touch support, keyboard navigation and visible focus states.
- Do not auto-advance the cards.

### Motion

- Section heading and introductory copy reveal as one coherent group.
- Each activity image uses a restrained image-mask reveal when it enters the viewport.
- On hover, image scale is subtle (around 1.02–1.035), and the CTA arrow may shift a few pixels.
- Do not animate the three cards as if they are floating UI tiles.

### CTA

`सेवा की जानकारी देखें` / `Explore Seva` → `/seva`.

## 7. Section B — Volunteers / सेवक

### Purpose

Introduce the actual people who contribute time and effort to the Dham. The experience must feel human, appreciative and community-led.

### Exact Hindi copy

Eyebrow: `सेवा-पथ के साथी`

Heading:

`जो सेवा में जुटे हैं, वही इस धाम की शक्ति हैं।`

Introduction:

`किसी भी सामूहिक आयोजन के पीछे अनेक हाथों का सहयोग, समय और समर्पण होता है। धाम की व्यवस्थाओं और गतिविधियों में योगदान देने वाले हमारे सेवक इस सामूहिक प्रयास की महत्वपूर्ण कड़ी हैं।`

English heading: `The people behind the seva`

English description:

`The Dham is sustained by people who offer their time, effort and care. Meet the volunteers who help bring its activities and gatherings together.`

### Homepage layout

- Use an editorial two-person profile composition, not two generic equal cards.
- Show two large portrait photographs side by side on wide desktop, with each person's supplied name and role clearly typeset.
- Consider a slight asymmetry in image proportions / text placement to make the layout feel editorial, while preserving alignment and balance.
- Below the profiles, show one wide group photograph as a full-width visual strip. This is a major emotional moment; it should not be a tiny thumbnail.
- Give the group photograph a short caption: `एक धाम, अनेक सेवक — एक ही श्रद्धा का परिवार।`
- Add a CTA: `सभी सेवकों से परिचय` / `Meet Our Volunteers`.

### Placeholder data and consent

Until real names and photos are supplied, use clear development placeholders:

- `[सेवक का नाम]`
- `[सेवा-दायित्व / भूमिका]`
- `[संक्षिप्त परिचय]`

Do not invent names, titles, bios or identities. Do not use random portraits as if they represent actual volunteers. Use local designed placeholders or neutral silhouettes that clearly indicate an image is pending. Do not publish an identifiable volunteer portrait without permission.

Assets:

- `volunteer-01.webp` — 900 × 1200 px, 3:4.
- `volunteer-02.webp` — 900 × 1200 px, 3:4.
- `volunteer-group-wide.webp` — 1920 × 1080 px, 16:9.
- `volunteer-gallery-01.webp`, etc. — 1600 × 1000 px, 16:10.

### Group-photo gallery interaction

- Use a horizontal carousel / filmstrip below or immediately after the group feature.
- Support touch swipe, mouse drag, arrows and keyboard focus.
- On mobile, show one wide image at a time with a peek of the next image.
- Use real captions only when provided; otherwise use neutral labels such as `धाम की सामूहिक सेवा` without fabricated dates.

### Detail page `/volunteers`

Create one complete volunteer page with:

- A strong group-photo banner.
- Introduction to volunteer participation.
- Responsive profile collection driven by typed data, so more volunteers can be added later without changing component code.
- Name, role and short bio fields.
- Group photo and event gallery.
- Optional CTA for people who wish to enquire about volunteering, linked to the verified official contact / WhatsApp route.

Do not create an individual page for each volunteer.

## 8. Section C — Celebrations / पर्वोत्सव

### Purpose

Show the annual celebrations as a visual expression of faith, tradition and community. This section should feel festive and photographic, with restrained colour rather than a set of generic boxed cards.

### Exact Hindi copy

Eyebrow: `उत्सव एवं पर्व`

Heading:

`भक्ति के रंग, उत्सव की उमंग।`

Introduction:

`वर्ष भर आने वाले पावन पर्व हमारी परम्पराओं, आराधना और सामूहिक उल्लास को एक साथ जोड़ते हैं। हर उत्सव अपने साथ एक नई स्मृति और नई ऊर्जा लेकर आता है।`

English heading: `Celebrating faith through the year`

English description:

`Our festivals bring traditions, worship and community together. Each celebration creates new memories and gives us another reason to gather in faith.`

### Four festival entries

1. **महाशिवरात्रि** — `भगवान शिव की आराधना, श्रद्धा और साधना की पावन रात्रि।`  
   English: `Maha Shivratri` — `A sacred night devoted to the worship of Lord Shiva.`
2. **श्री हनुमान जन्मोत्सव** — `पवनपुत्र के प्राकट्य-पर्व पर भक्ति, वंदन और उत्सव का मंगल अवसर।`  
   English: `Hanuman Janmotsav` — `A celebration of devotion and reverence for Hanuman Lala.`
3. **श्रीकृष्ण जन्माष्टमी** — `नन्दलाल के जन्मोत्सव का उल्लास, भजन और भक्तिमय वातावरण।`  
   English: `Krishna Janmashtami` — `Celebrating the birth of Shri Krishna through devotion, bhajans and festive gatherings.`
4. **नववर्ष उत्सव** — `नव आरम्भ, मंगलकामनाओं और नए संकल्पों का सामूहिक स्वागत।`  
   English: `New Year Celebration` — `Welcoming a new beginning with good wishes and shared hopes.`

**Important:** Confirm whether `नववर्ष` means Hindu New Year (चैत्र शुक्ल प्रतिपदा) or Gregorian New Year before publishing a date or a detailed explanation. Until confirmed, retain the neutral title `नववर्ष उत्सव` and do not assign a date.

### Homepage composition

- Start with one featured festival image in a large editorial split composition (large landscape image on one side; heading, intro and CTA on the other) OR a full-width image with text below. Do not use a generic four-card grid as the only visual treatment.
- Beneath the feature, show four festival previews in a horizontal swipe rail with substantial image crops.
- On desktop, use a visually balanced gallery, not four tiny thumbnails. The featured image should remain dominant.
- Each preview should show title, one concise description and an optional `झलक देखें` link / equivalent accessible action.
- CTA: `सभी उत्सव देखें` / `Explore All Celebrations` → `/utsav`.

### Detail page `/utsav`

One page contains all four festival sections. Do not create four separate routes.

Each festival block can contain:

- Festival name and short cultural description.
- Verified event date / schedule if supplied.
- Past photographs grouped by year only when the year is known.
- Actual video links / embedded videos if supplied.
- Upcoming event information when confirmed.

Do not fabricate festival dates, programme times, rituals or claims about a particular year's event.

Assets:

- `celebrations-feature.webp` — 1600 × 1100 px, approximately 16:11.
- `festival-mahashivratri.webp` — 1200 × 900 px, 4:3.
- `festival-hanuman-janmotsav.webp` — 1200 × 900 px, 4:3.
- `festival-krishna-janmashtami.webp` — 1200 × 900 px, 4:3.
- `festival-new-year.webp` — 1200 × 900 px, 4:3.

## 9. Section D — Cricket Cup / वातेश्वरधाम क्रिकेट कप

### Purpose

Celebrate the tournament as a community story. Its place on the homepage should be distinctive, confident and energetic while remaining within the temple's cultural identity.

### Exact Hindi copy

Eyebrow: `हमारी सामूहिक यात्रा`

Heading:

`मैदान से समुदाय तक — क्रिकेट कप के 20 सीज़न।`

Paragraph:

`सीज़न 1 से सीज़न 20 तक की यह यात्रा केवल क्रिकेट मुकाबलों की कहानी नहीं, बल्कि उन लोगों के प्रयास, सहयोग और उत्साह की कहानी है जिन्होंने इसे आगे बढ़ाया।`

Supporting paragraph:

`इस आयोजन की शुरुआत कैसे हुई? इसे किसने आकार दिया? किन स्वयंसेवकों ने अपना योगदान दिया? और इस यात्रा में कौन-कौन सी यादें जुड़ीं? जानिए इसकी पूरी कहानी।`

English heading: `Twenty seasons. One community. Countless memories.`

English copy:

`From the first season to the twentieth, the Cricket Cup has its own story of beginnings, teamwork, organisers, volunteers and memorable matches. Explore the people, moments and milestones that shaped the tournament.`

### Homepage design

- Use one large landscape tournament photograph on one side and the copy on the other.
- This should be an asymmetric, editorial split section, not a card with a small image.
- Desktop image target: around 48–55% of the feature width; preserve the photograph's action / group focal point.
- Use a subtle season marker such as `SEASON 01 → 20` or `सीज़न 01 से 20` as an editorial detail, not as a badge collection.
- Do not fabricate winner names, scores or trophies.
- CTA: `क्रिकेट कप की पूरी यात्रा देखें` / `Explore the Cricket Cup` → `/cricket-cup`.
- Optional second CTA `लाइव मुकाबले देखें` only when an actual current / archived streaming URL is configured. If no live link exists, hide this CTA rather than rendering a dead link.

Asset:

- `cricket-cup-feature.webp` — 1600 × 1100 px or larger, around 16:11; preferably actual tournament action / team / trophy photograph.

### Detail page `/cricket-cup` — one page only

The page must contain the entire story and all twenty seasons. **Do not create `/season-01`, `/season-02` or any other per-season routes.**

Recommended composition:

1. Wide tournament photo banner with heading `वातेश्वरधाम क्रिकेट कप`.
2. Introductory story and origin of the tournament.
3. A clear section about founders / people who initiated the event, using supplied information only.
4. Organisers and volunteers, with roles and actual photographs where supplied.
5. A single Season 01–20 timeline / selector / accordion. Use a data-driven typed array of 20 records. Selecting a season updates the information on this same page; it must not navigate to another URL.
6. Season detail area can contain venue, year, teams, winner, runner-up, scorecard, organisers, volunteers, photos, highlights and video / stream URL.
7. A tournament memories gallery.
8. A livestream / recorded matches area.

Data requirements:

- Create 20 season placeholder records in the data layer with `seasonNumber` 1–20.
- Do not invent actual year, venue, winner, runner-up, team names, scores, organisers, volunteers or stream links.
- For unavailable facts, display `जानकारी शीघ्र उपलब्ध होगी` or omit the field.
- Do not render empty statistic counters or made-up growth claims.
- The user says the Cricket Cup has run from Season 1 through Season 20; this season range is approved. Do not infer the calendar years from it.

Suggested typed fields:

```ts
export type CricketSeason = {
  seasonNumber: number;
  year?: string;
  venue?: string;
  teams?: string[];
  winner?: string;
  runnerUp?: string;
  organisers?: PersonReference[];
  volunteers?: PersonReference[];
  scorecardUrl?: string;
  photoUrls?: string[];
  highlightUrls?: string[];
  livestreamUrl?: string;
  status: "placeholder" | "published";
};
```

Interaction:

- Desktop can use a horizontal season timeline or compact season-number navigation with 20 selectable items.
- Mobile must use a horizontally scrollable season rail or compact accessible select; do not squeeze 20 tabs into the viewport.
- Selecting a season updates the content panel without a route change.
- The active season is visibly indicated and announced to screen readers.
- Keyboard arrow / tab navigation must work.

Assets:

- `cricket-cup-tournament-wide.webp` — 1920 × 1080 px, 16:9.
- `cricket-cup-team-photo.webp` — 1600 × 1000 px, 16:10.
- `cricket-season-01-01.webp` etc. — 1600 × 1000 px, 16:10.
- Video thumbnail — 1200 × 675 px, 16:9.

## 10. Section E — Vriksharopan Abhiyan / वृक्षारोपण अभियान

### Purpose

This is a distinct and important identity section. The campaign has been active since 2018 and aims to encourage plantation and environmental responsibility among younger generations, particularly Gen Z and Gen Alpha.

Do not treat this as another ordinary image-card section. It should feel alive, hopeful, people-led and connected to the future.

### Approved factual basis

The user has provided these facts:

- The Vriksharopan Abhiyan began in **2018**.
- The mission is to encourage Gen Z and Gen Alpha / younger generations to participate in plantation.
- The campaign should communicate planting, nurturing and care for nature.

Do not invent:

- Number of trees planted.
- Number of participants.
- Locations / villages / sites visited.
- Survival rate or environmental impact.
- Year-by-year achievements or named organisers.

Only add those details if the temple later supplies them.

### Hindi content

Eyebrow: `प्रकृति के प्रति हमारा संकल्प`

Heading:

`एक पौधा, आने वाली पीढ़ियों के नाम।`

Main copy:

`वर्ष 2018 से आरम्भ इस वृक्षारोपण अभियान का उद्देश्य आने वाली पीढ़ियों में प्रकृति के प्रति संवेदनशीलता और संरक्षण का भाव जागृत करना है। युवाओं और नई पीढ़ी को पौधरोपण, उनकी देखभाल और पर्यावरण के प्रति उत्तरदायित्व से जोड़ना इस अभियान की प्रेरणा है।`

Supporting line:

`केवल पौधा लगाना ही नहीं, उसे सहेजना और बढ़ते देखना भी हमारा सामूहिक संकल्प है।`

CTA: `अभियान से जुड़ें` / `Be Part of the Campaign`.

English heading: `Plant today. Nurture tomorrow.`

English copy:

`Started in 2018, the Vriksharopan Abhiyan encourages younger generations to take an active role in planting and caring for trees. The campaign is about more than putting a sapling in the ground; it is about nurturing a lasting sense of responsibility for nature.`

### Homepage visual composition

- Give this section a distinct visual atmosphere: use a soft natural green accent only as a supporting campaign colour, while retaining the core Vateshwar palette for typography and framing. Do not turn the site into a generic eco-brand.
- Use a large landscape photograph of youth / community members planting or caring for saplings on one side.
- On desktop, place the heading and mission copy in a substantial editorial column beside the image.
- Add a clear timeline marker: `2018 — आरम्भ`.
- If only one actual campaign photo exists, use one large feature photograph and a separate swipeable gallery below. Do not duplicate the same image to fill the gallery.
- The swipeable gallery should show real campaign photographs in chronological order only when dates are known.
- Add small captions such as `पौधरोपण`, `पौधों की देखभाल`, `सामूहिक सहभागिता` only where the photograph supports that caption.
- The section must not use counters like `5000+ trees` unless supplied and verified.

### Gallery interaction

- Use a large swipeable photo gallery with touch drag, mouse drag, arrows and keyboard controls.
- Include visible progress / slide position (e.g. `01 / 05`) and descriptive image captions if available.
- On mobile show one large image with a partial preview of the next image.
- Do not auto-advance.

### Detail page `/vriksharopan`

Build one campaign story page:

1. Campaign introduction with verified start year 2018.
2. Mission and the importance of engaging the younger generation.
3. A visual timeline / year selector. Initially show 2018 as the confirmed starting point; add later year milestones only when data is supplied.
4. Photo gallery of planting, watering, nurturing and group participation.
5. A clear participation CTA using official contact details once configured.
6. Optional video area for genuine campaign videos.

If the project only has photographs without metadata, show them in a gallery without fabricating dates or chronological claims.

Assets:

- `vriksharopan-feature.webp` — 1920 × 1080 px, 16:9.
- `vriksharopan-planting-01.webp` etc. — 1200 × 900 px, 4:3.
- `vriksharopan-youth-group.webp` — 1600 × 1000 px, 16:10.
- `vriksharopan-care-01.webp` etc. — 1200 × 900 px, 4:3.

## 11. Section F — Testimonials / भक्त-वृन्द के अनुभव

### Hindi heading

Eyebrow: `भक्त-वृन्द के अनुभव`

Heading:

`श्रद्धा के अनुभव, अपनेपन की बातें।`

Introduction:

`हर श्रद्धालु अपने साथ एक अनुभव लेकर आता है। किसी के लिए मंगलवार की आरती का विशेष महत्व है, तो किसी के लिए सामूहिक पाठ और सेवा से जुड़ना यादगार है।`

English heading: `Voices from our congregation`

English copy:

`Every visit holds a different meaning. Hear from the people whose faith, participation and memories make this community what it is.`

### Visual layout

- Avoid three tiny quote cards.
- Use one prominent quotation at a time, with a horizontal carousel or gentle crossfade between actual testimonials.
- Consider a warm cream / parchment panel with a fine sindoor / antique-gold vertical rule and a large opening quote glyph if it suits the established typography.
- Use Tiro Devanagari Hindi for Hindi testimonial text and Hind for the contributor's name / location.
- On desktop, the quote can occupy a substantial 700–850 px text measure, with optional small portrait / initials only if supplied.
- On mobile, quote text must remain at least 16–18 px and readable without shrinking.
- Provide arrow controls, touch swiping and accessible slide labels. Do not auto-advance quickly. A slow optional auto-advance is acceptable only if users can pause it; preferred default is manual navigation.

### Data accuracy

Do not publish the sample testimonial statements from earlier drafts as if they were genuine. Until actual testimonials and permission are supplied, show a development placeholder such as `[वास्तविक श्रद्धालु अनुभव यहाँ जोड़ा जाएगा]`, or omit the entire quote from production output. Never invent a person's name, location, photo or endorsement.

A profile image is optional. Consent is required for identifiable photos and attributed quotes.

## 12. Section G — News, articles, videos and memories

### Hindi copy

Eyebrow: `धाम समाचार एवं स्मृतियाँ`

Heading:

`धाम की गतिविधियाँ, आपके साथ।`

Introduction:

`आयोजनों की जानकारी, पर्वों की झलकियाँ, विशेष समाचार और भक्ति से जुड़े वीडियो — धाम में होने वाली गतिविधियों से जुड़े रहें।`

English heading: `Stories, updates and moments from the Dham`

English copy:

`Stay connected with announcements, festival photographs, community stories and videos from Vateshwar Dham.`

### Content categories

- `सभी` / `All`
- `सूचना` / `Announcements`
- `समाचार` / `Articles`
- `वीडियो दर्शन` / `Videos`
- `उत्सव झलकियाँ` / `Festival moments`
- `विशेष सूचना` / `Important notices`

### Homepage design

- The section should not be only a row of four small same-size beige image cards.
- Use one featured story / announcement with a larger thumbnail and editorial text.
- Follow it with a swipeable mixed-media rail for photo updates, articles, festival galleries and video thumbnails.
- Cards should show type, date (only if known), headline and a short excerpt.
- Video items can have a play overlay added in the UI; do not bake a fake play button into the image.
- Include a clear CTA: `सभी समाचार देखें` / `View All Updates` → `/samachar`.

### Content data model

Use structured content records with type, locale fields, title, excerpt, optional date, thumbnail, destination URL / slug, and publication status. Do not put placeholder posts into production feeds.

```ts
export type NewsItem = {
  id: string;
  type: "announcement" | "article" | "video" | "gallery";
  title: LocalizedText;
  excerpt?: LocalizedText;
  date?: string;
  thumbnail: string;
  href?: string;
  externalUrl?: string;
  status: "draft" | "published";
};
```

### Detail page `/samachar`

- One feed/archive page with category filters.
- Use real supplied items only.
- An item may open a real article detail route only if a title, body and slug exist. Otherwise link to the original video/social post or display a non-interactive preview.
- Do not embed private or inaccessible social content.
- Prefer official YouTube video embeds / links when supplied; provide a thumbnail fallback if the embed is blocked.
- Lazy-load video iframes only when the user chooses to play or opens the media item.

Assets:

- `news-thumb-01.webp`, etc. — 1200 × 675 px, 16:9.
- Video thumbnail — 1200 × 675 px, 16:9.
- Landscape video — 1920 × 1080 px, 16:9.
- Vertical social video — 1080 × 1920 px, 9:16.

## 13. Section H — Location / धाम तक पहुँचें

This section has a distinctive two-panel swipe interaction and must be implemented as a real, accessible interface.

### Hindi content

Eyebrow: `हमारे धाम पधारें`

Heading: `धाम तक पहुँचें।`

Copy:

`पिपरिया, जबलपुर की पावन धरा पर स्थित वातेश्वरधाम में आपका स्वागत है। धाम तक पहुँचने के लिए नीचे दिया गया पता देखें और मानचित्र पर अपना मार्ग जानें।`

English eyebrow: `VISIT THE DHAM`

English heading: `Find your way to Vateshwar Dham.`

English copy:

`We welcome you to Vateshwar Dham in Pipariya, Jabalpur. View the temple address, then swipe to open the map and plan your visit.`

### Layout and interaction

Create a wide editorial section with a contained two-slide experience.

**Slide 1 — Destination photograph and address**

- Show a large real photograph of the Vateshwar Dham destination board / entrance / actual approach to the temple.
- The destination board should be legible in the real photo if possible.
- Beside or below it, show:
  - `वातेश्वरधाम मंदिर — श्री हनुमान लला`
  - `पिपरिया, जबलपुर, मध्यप्रदेश`
  - `[पूरा सत्यापित पता]` until the official full address is supplied.
- Add a button / link `दिशा-निर्देश प्राप्त करें` / `Get Directions`, but only activate it when a verified Google Maps place URL or directions URL is configured.
- Add an unobtrusive swipe cue: `मानचित्र देखने के लिए स्वाइप करें` / `Swipe to view map`.

**Slide 2 — Interactive map**

- Swiping, dragging or selecting the map control should reveal an embedded map within the same feature area.
- Include a visible back / previous control to return to the destination photo.
- Use a real verified Google Maps Embed URL / place link / coordinate only after the temple's exact location is confirmed.
- Do not guess coordinates or select a similarly named temple.
- Do not use a fabricated map screenshot as if it were a real map.
- Lazy-load the iframe when slide 2 becomes active, not immediately on page load.
- Give the iframe an accessible title and ensure the slide controls have clear accessible labels.
- A browser key for the Maps Embed API must be correctly restricted to the production website's HTTP referrers. Keep any server-side secret off the client.
- If the real map URL is not supplied, show a branded local map placeholder labelled `मानचित्र यहाँ जोड़ा जाएगा` and a non-functional / disabled directions control. Do not render a false map or wrong pin.

### Mobile behaviour

- Swipe must work with a finger; add accessible previous/next controls because swipe alone is insufficient.
- Keep a visible slide indicator such as `01 / 02`.
- The photograph and the address must remain readable at 360 px.
- The map iframe must fit its panel and must not create page-level horizontal overflow.

### Asset

- `location-destination-board.webp` — 1600 × 1100 px, approximately 16:11.
- `location-map-placeholder.svg` — 1600 × 900 px, 16:9.

## 14. Closing devotional section

Use a full-width closing moment with a deep sindoor / maroon background or a rich warm ivory treatment with a strong red ornamental rule. It must feel like the devotional conclusion of the page, not a sales conversion banner.

Hindi:

Heading:

`श्रीराम का स्मरण, हनुमत कृपा का वरण।`

Supporting line:

`आइए, श्रद्धा और सेवा के इस पावन भाव से जुड़ें।`

CTA: `धाम से जुड़ें`.

English:

Heading: `Come together in faith. Find your place in seva.`

Supporting copy: `Be part of the devotion, service and community of Vateshwar Dham.`

CTA: `Connect with the Dham`.

The CTA must point to a real contact / WhatsApp destination once configured. If not configured, link to the contact page rather than a dead action.

## 15. Footer

Use the global theme's deep charcoal / warm brown footer with warm ivory text and restrained antique-gold separators.

Include:

- Wordmark: `वातेश्वरधाम` / `Vateshwar Dham`.
- Supporting identity: `श्री हनुमान लला मंदिर`.
- Approved statement: `श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।`
- Quick links: Home, Dham introduction, Seva, Celebrations, Cricket Cup, Vriksharopan, News and Contact.
- Location: `पिपरिया, जबलपुर, मध्यप्रदेश` plus `[पूरा सत्यापित पता]` when supplied.
- Official phone: `[आधिकारिक फोन नंबर]`.
- Email: `[आधिकारिक ईमेल]`.
- WhatsApp: `[आधिकारिक WhatsApp लिंक]`.
- Official Instagram, Facebook and YouTube links only when supplied.
- Copyright statement.
- Designer / studio credit: `[Designer / Studio]` with a real link if available.

Do not render fake social links, dead buttons, guessed contact details or dummy phone numbers. Hide unavailable optional contact items gracefully. The WhatsApp icon / link should use the official configured number and a sensible prefilled message, not an invented number.

## 16. Detail-page implementation requirements

### `/seva`

A clear and helpful page with three detailed blocks:

1. Tuesday prayer / आराधना.
2. Akhand Ramayan / अखण्ड रामायण पाठ.
3. Puja and archana / पूजन एवं अर्चना.

For each block, include:

- Description.
- Actual photo or correct-ratio placeholder.
- Verified day / date / timing if supplied.
- Participation instructions and official contact route.
- Previous event photos or videos if supplied.

Do not invent timings, booking processes, donation amounts or puja prices.

### `/volunteers`

- One page for all volunteer profiles.
- Profile collection driven by data so more people can be added later.
- Actual portrait, name, role and short bio only when supplied and approved.
- Wide group photo and swipeable gallery.
- Optional participation enquiry CTA only when an official route exists.

### `/utsav`

- One page for all four celebrations.
- Use anchors or a category / festival selector, not four separate routes.
- Show verified event information and year-tagged photo collections only when year metadata exists.

### `/cricket-cup`

- One page for the full tournament story and twenty seasons.
- One data-driven season selector / archive.
- Founders, organisers, volunteers, venue, team data, winners, scorecards, image gallery and streaming links only from supplied facts.
- Do not create twenty routes.

### `/vriksharopan`

- One campaign page.
- Start year 2018 is confirmed.
- Mission, youth participation, nature care, chronological gallery where metadata exists, and official participation CTA.
- No invented impact numbers.

### `/samachar`

- One archive with filters for announcements, articles, videos and galleries.
- Real published content only.
- Individual article routes only when actual title, slug and content are supplied.

### `/sampark`

- Official address, phone, email, WhatsApp and directions.
- Do not invent details.
- Enquiry form only if a working endpoint exists; otherwise provide verified contact links.

## 17. Image and video placeholder system

Until real temple / community photographs are supplied, create local placeholders with the correct image aspect ratios and intended composition.

**Do not use the repeated beige rectangle with tiny centred placeholder text.** This was a major failure in the earlier implementation.

Instead:

- Use a designed placeholder component appropriate to each section.
- Keep the surface within the Vateshwar colour system: warm ivory, parchment, sindoor, muted gold and occasional natural green for the plantation campaign.
- Add subtle ornamental rules / texture only where helpful.
- Use a simple subject label near the lower edge or in a small overlaid caption, e.g. `मंगलवार आराधना · वास्तविक छायाचित्र अपेक्षित`.
- Make placeholder state obvious to maintainers but not visually dominate the design.
- Use the actual intended image ratio; do not use one square placeholder for every section.
- Do not use AI-generated deity imagery as if it depicts the real Hanuman Lala / temple.
- Do not use random stock photos as if they depict real temple volunteers, devotees, cricket players or the plantation campaign.
- Never duplicate one placeholder image across multiple gallery slides just to make the gallery appear populated.
- When a section has only one actual photograph, show one photograph rather than pretending a full gallery exists.

### Asset manifest

Keep file names stable so authentic images can replace placeholders without changes to component code.

| Asset file | Target size | Ratio | Placement |
|---|---:|---:|---|
| `seva-tuesday-prayer.webp` | 1200 × 900 | 4:3 | Tuesday prayer |
| `seva-akhand-ramayan.webp` | 1200 × 900 | 4:3 | Akhand Ramayan |
| `seva-puja-archana.webp` | 1200 × 900 | 4:3 | Puja |
| `volunteer-01.webp` | 900 × 1200 | 3:4 | Volunteer portrait 1 |
| `volunteer-02.webp` | 900 × 1200 | 3:4 | Volunteer portrait 2 |
| `volunteer-group-wide.webp` | 1920 × 1080 | 16:9 | Group photograph |
| `volunteer-gallery-01.webp` etc. | 1600 × 1000 | 16:10 | Volunteer gallery |
| `celebrations-feature.webp` | 1600 × 1100 | ~16:11 | Celebrations feature |
| `festival-mahashivratri.webp` | 1200 × 900 | 4:3 | Maha Shivratri |
| `festival-hanuman-janmotsav.webp` | 1200 × 900 | 4:3 | Hanuman Janmotsav |
| `festival-krishna-janmashtami.webp` | 1200 × 900 | 4:3 | Krishna Janmashtami |
| `festival-new-year.webp` | 1200 × 900 | 4:3 | New Year |
| `cricket-cup-feature.webp` | 1600 × 1100 | ~16:11 | Homepage feature |
| `cricket-cup-tournament-wide.webp` | 1920 × 1080 | 16:9 | Cricket Cup detail hero |
| `cricket-cup-team-photo.webp` | 1600 × 1000 | 16:10 | Tournament archive |
| `cricket-season-01-01.webp` etc. | 1600 × 1000 | 16:10 | Season gallery |
| `vriksharopan-feature.webp` | 1920 × 1080 | 16:9 | Campaign feature |
| `vriksharopan-planting-01.webp` etc. | 1200 × 900 | 4:3 | Plantation gallery |
| `vriksharopan-youth-group.webp` | 1600 × 1000 | 16:10 | Youth group |
| `vriksharopan-care-01.webp` etc. | 1200 × 900 | 4:3 | Plant care |
| `news-thumb-01.webp` etc. | 1200 × 675 | 16:9 | News thumbnails |
| `news-video-01.webp` etc. | 1200 × 675 | 16:9 | Video thumbnails |
| `location-destination-board.webp` | 1600 × 1100 | ~16:11 | Temple destination board |
| `location-map-placeholder.svg` | 1600 × 900 | 16:9 | Map fallback |
| `footer-texture.webp` (optional) | 1600 × 500 | 16:5 | Very subtle footer detail |

Video sources:

- Landscape: 1920 × 1080, 16:9.
- Portrait social clips: 1080 × 1920, 9:16.
- Prefer official YouTube / social URLs supplied by the temple. Lazy-load media embeds.

Use `next/image` with explicit `sizes`, meaningful alt text and lazy loading for below-the-fold images. Prioritise only images that are genuinely above the fold. Keep photos in WebP / AVIF where supported and preserve originals separately.

## 18. Motion and interaction requirements

Use the project's existing motion stack. If no motion library is installed, use Motion for React (`motion` package, imports from `motion/react`) after confirming compatibility with the installed React / Next.js versions.

Do not add GSAP, Lenis, Embla or another heavy dependency by default. Prefer Motion for React for reveal / transition effects and native CSS scroll-snap for simple horizontal galleries. Add an additional library only if native scrolling plus Motion cannot meet a real requirement.

### Motion language

- Graceful, deliberate, restrained and slightly cinematic.
- No bounce-heavy spring presets, random floating cards, neon glow or constant movement.
- Use opacity, transform, clip-path and controlled parallax; avoid expensive layout animation.
- Avoid character-by-character Hindi animation. Reveal complete lines / blocks so Devanagari matras and conjuncts remain intact.
- Use section reveals once, not on every small scroll.
- Use `prefers-reduced-motion` to disable / simplify parallax, long reveals and automatic movement.

### Suggested motion tokens

Use values from `theme.md` if already defined. Do not create conflicting values. Suggested ranges:

- UI feedback: 180–260 ms.
- Gallery transition: 350–550 ms.
- Section reveal: 550–800 ms.
- Photo mask reveal: 750–1100 ms.
- Hover zoom: scale 1.02–1.035 over 350–550 ms.

### Required working interactions

1. **Seva carousel:** genuine touch / pointer dragging, arrow buttons, keyboard support, stable slide widths and visible current position. No fake arrows.
2. **Volunteer gallery:** genuine touch swipe and desktop controls.
3. **Festival gallery:** genuine swipe / arrow navigation, selected event information.
4. **Cricket season selector:** changes the content in-place on one route; no per-season route changes.
5. **Plantation gallery:** swipe, arrows, position indicator and captions where known.
6. **Testimonials carousel:** manual navigation, accessible labels and no fabricated quotes.
7. **News rail:** scroll-snap / swipe with real destinations; media opens correctly.
8. **Location panel:** touch / mouse / keyboard navigation between destination and map; map iframe lazy-loads only when active.
9. **Mobile navigation:** accessible open / close, Escape key support, focus management where appropriate and working links.
10. **Language switcher:** updates all route content and retains selected locale.

### Carousel implementation standards

- Prefer native horizontal overflow + CSS `scroll-snap` for simple galleries. This is robust, light and touch-friendly.
- Use Motion for visual transitions / active-state changes where useful.
- A carousel must not capture vertical page scrolling unnecessarily. Set touch behaviours carefully.
- Never auto-advance by default. Users should control the gallery.
- Provide previous / next buttons where appropriate, visible focus styles and screen-reader labels.
- Keep controls outside image click targets; do not make the image itself the only way to navigate.
- On mobile, show one substantial slide and a small preview of the next slide where it improves discoverability.

## 19. Responsive behaviour — mandatory

Test and design at these widths:

- 360 px — small mobile.
- 390 px — common mobile.
- 768 px — tablet portrait / compact tablet.
- 1024 px — tablet landscape / small laptop.
- 1440 px — desktop.
- 1920 px — wide desktop.

Rules:

- No page-level horizontal overflow.
- Never compress a three-column desktop grid into three narrow mobile columns.
- Seva may become one-card swipe rail or vertically stacked panels.
- Volunteer portraits stack or become a deliberate two-card mobile rail; the wide group photo uses a carefully chosen responsive crop.
- Celebrations become a one-item / one-and-a-bit swipe rail, not four tiny cards.
- Cricket Cup and Plantation features stack image first or text first based on a deliberate mobile art direction; do not retain cramped desktop columns.
- Testimonials show one readable quote at a time.
- News uses one featured article plus a swipeable rail.
- Location destination / map slide fills available width and preserves a readable address.
- The footer becomes a logical stacked layout with comfortable link spacing.
- Touch targets should be at least 44 × 44 px; CTA height follows `theme.md` (usually 48–54 px).
- Keep Hindi font size and line-height comfortable. Never shrink Devanagari to fit a fixed card.

## 20. Suggested modular architecture

Adapt to the existing repository. Do not blindly duplicate files if a corresponding component already exists.

```text
src/
├── app/
│   └── [locale]/
│       ├── page.tsx
│       ├── seva/page.tsx
│       ├── volunteers/page.tsx
│       ├── utsav/page.tsx
│       ├── cricket-cup/page.tsx
│       ├── vriksharopan/page.tsx
│       ├── samachar/page.tsx
│       └── sampark/page.tsx
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── MobileMenu.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── SevaSection.tsx
│   │   ├── VolunteersSection.tsx
│   │   ├── CelebrationsSection.tsx
│   │   ├── CricketCupFeature.tsx
│   │   ├── VriksharopanSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── NewsSection.tsx
│   │   ├── LocationSection.tsx
│   │   └── ClosingDevotionalSection.tsx
│   ├── galleries/
│   │   ├── HorizontalGallery.tsx
│   │   ├── FestivalGallery.tsx
│   │   ├── VolunteerGallery.tsx
│   │   └── MediaRail.tsx
│   ├── cricket/
│   │   ├── SeasonSelector.tsx
│   │   ├── SeasonDetails.tsx
│   │   └── CricketTimeline.tsx
│   ├── location/
│   │   └── DestinationMapSlider.tsx
│   ├── ui/
│   │   ├── SectionHeading.tsx
│   │   ├── EditorialFeature.tsx
│   │   ├── FramedPhoto.tsx
│   │   ├── PhotoPlaceholder.tsx
│   │   ├── CTA.tsx
│   │   └── DecorativeDivider.tsx
│   └── motion/
│       ├── Reveal.tsx
│       └── ImageReveal.tsx
├── content/
│   ├── hi/
│   │   ├── homepage.ts
│   │   ├── seva.ts
│   │   ├── utsav.ts
│   │   └── navigation.ts
│   └── en/
│       ├── homepage.ts
│       ├── seva.ts
│       ├── utsav.ts
│       └── navigation.ts
├── data/
│   ├── volunteers.ts
│   ├── festivals.ts
│   ├── cricket-seasons.ts
│   ├── vriksharopan-gallery.ts
│   ├── testimonials.ts
│   └── news.ts
└── lib/
    ├── i18n.ts
    ├── media.ts
    └── routes.ts

public/
├── images/
│   ├── seva/
│   ├── volunteers/
│   ├── festivals/
│   ├── cricket/
│   ├── vriksharopan/
│   ├── news/
│   ├── location/
│   └── placeholders/
└── videos/
```

Use Server Components by default. Add `"use client"` only for interactive galleries, season selectors, map slide controls, mobile navigation and motion components that require browser behaviour. Keep data and text outside the rendering components.

## 21. Data and placeholder conventions

Use clear TypeScript types for content. Example:

```ts
export type LocalizedText = {
  hi: string;
  en: string;
};

export type Volunteer = {
  id: string;
  name?: LocalizedText;
  role?: LocalizedText;
  bio?: LocalizedText;
  image?: string;
  status: "placeholder" | "published";
};

export type Festival = {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  confirmedDate?: string;
  gallery?: string[];
  status: "placeholder" | "published";
};

export type Testimonial = {
  id: string;
  quote: LocalizedText;
  author?: LocalizedText;
  location?: LocalizedText;
  image?: string;
  consentConfirmed: boolean;
  status: "placeholder" | "published";
};
```

Rules:

- Filter draft / placeholder content out of public-facing feeds unless the component is explicitly in development preview mode.
- A missing value must not become a fabricated fact.
- Do not show empty cards or blank gallery slides.
- Use `null` / omitted optional fields rather than guessed values.
- Never fabricate years, dates, addresses, people, event outcomes, scores, quotes or impact figures.
- Provide one content config for official phone, email, WhatsApp, maps URL, social URLs and livestream URLs. Keep unset values empty and hide dependent CTAs.

## 22. SEO, accessibility and performance

- Use semantic headings in a logical hierarchy.
- Use descriptive `alt` text for real photographs. Decorative ornaments use empty alt / `aria-hidden`.
- Use accessible names for carousel and map controls.
- Ensure keyboard focus is visible and focus order is sensible.
- All interactive controls must be operable without a pointer.
- Respect `prefers-reduced-motion`.
- Maintain sufficient colour contrast, especially on red / gold surfaces.
- Use responsive images with `next/image`, `sizes`, width / height or aspect ratio to prevent layout shift.
- Lazy-load below-the-fold photographs and video iframes.
- Do not lazy-load the hero if it is the LCP image; do not give priority to every image.
- Avoid loading large third-party embeds until needed.
- Add appropriate per-page metadata / titles in both locales.
- Use stable, human-readable slugs and canonical / alternate locale metadata where the existing i18n strategy supports it.
- Ensure no console errors, broken images, dead links or hydration warnings.

## 23. Implementation workflow — do this in order

1. Inspect the actual existing repository and report the current routes / components that will be reused.
2. Read `theme.md` and the previous Hero/About prompt. Confirm the existing Hero/About are preserved.
3. Create a short implementation plan and identify any missing local assets. Do not stop to ask for non-essential information; use clearly labelled placeholders.
4. Implement the homepage sections one by one, following the exact order and content above.
5. Create the detail/archive pages and data structures.
6. Add actual carousel / slider / selector interactions. Do not leave decorative non-functional arrows.
7. Add restrained motion and reduced-motion handling.
8. Integrate language-specific content and verify both locales.
9. Test at 360, 390, 768, 1024, 1440 and 1920 px. Check for overflow and inspect each section, not only the first viewport.
10. Run the existing lint / type-check / test / production build scripts. Fix errors caused by this work.
11. Capture fresh full-page and viewport screenshots for Hindi and English on mobile and desktop, if browser tooling is available. Review the screenshots and correct spacing, crops and typography before declaring completion.
12. Provide a concise handoff: changed files, new routes, interactions implemented, assets still needed, configuration still missing and verification results.

## 24. Final quality gates — not complete until these pass

### Visual identity

- [ ] The new sections follow `theme.md` with no competing palette or type system.
- [ ] Hindi display headings use Tiro Devanagari Hindi; Hindi paragraphs use Hind.
- [ ] The three approved expressions remain exact.
- [ ] Section compositions vary; no repetitive generic beige-card sequence.
- [ ] Real photographs / correctly designed local placeholders have the intended aspect ratios.
- [ ] Photo placeholders do not look like empty beige rectangles.
- [ ] Image crops preserve people, ritual objects, temple features and campaign subjects.
- [ ] Footer matches the approved deep charcoal / warm ivory / antique-gold treatment.

### Content accuracy

- [ ] Tuesday prayer, Akhand Ramayan and puja are correctly represented.
- [ ] Volunteer names and profiles remain placeholders until supplied.
- [ ] Four celebrations are present and New Year type / date is not assumed.
- [ ] Cricket Cup has one page and a single Season 01–20 archive, not twenty routes.
- [ ] Vriksharopan start year is 2018; no invented counts or impact figures.
- [ ] Testimonials are genuine and consented, or hidden / clearly marked as placeholders.
- [ ] News entries are genuine, not fabricated.
- [ ] Location map uses verified temple location data; no guessed pin.
- [ ] Contact, WhatsApp, social and livestream links are real or hidden.

### Interaction and responsive quality

- [ ] Every carousel can be swiped / dragged and has working controls.
- [ ] No fake arrows or dead CTAs remain.
- [ ] Cricket season selection changes content in place.
- [ ] Location slide changes from destination photo to map and back.
- [ ] Mobile navigation and language selector work.
- [ ] Reduced-motion preferences are respected.
- [ ] No horizontal overflow at 360 px or 390 px.
- [ ] No three- or four-column layouts are squeezed into narrow mobile widths.
- [ ] Testimonials / headings / paragraphs remain readable on phones.

### Technical quality

- [ ] No avoidable duplication of components or content.
- [ ] Server / Client component boundaries are intentional.
- [ ] TypeScript type-check passes.
- [ ] Lint passes.
- [ ] Production build passes.
- [ ] No runtime console errors or hydration warnings.
- [ ] No broken images or invalid destinations.

## 25. Explicitly forbidden shortcuts

Do not:

- Rebuild the Hero or About from scratch in this task.
- Revert to the old screenshot's generic beige template.
- Repeat one component style for all sections.
- Use three tiny cards on mobile.
- Use rounded AI/SaaS cards, glassmorphism, floating gradient blobs or pill-button overload.
- Use random stock images as real temple / volunteer / cricket / plantation photographs.
- Invent quotes, names, dates, founders, winners, scorecards, addresses, map pins, social profiles or campaign statistics.
- Create twenty Cricket Cup routes.
- Use auto-advancing carousels by default.
- Add motion that makes text hard to read or prevents touch scrolling.
- Add decorative controls that do not work.
- Leave theme-demo controls, buy-template badges, debug pills or unexplained floating widgets in the UI.
- Declare the task complete merely because it compiles. Inspect the rendered page at the required widths.

## 26. Completion handoff

At completion, provide:

1. Summary of reconstructed sections and detail pages.
2. List of files created / changed.
3. List of interactions that are functional.
4. List of real photographs, video URLs, volunteer details, event dates, cricket records, official map / address and contact information still needed.
5. Lint, type-check and build results.
6. Desktop and mobile screenshots, if available.

**The final standard:** The website should feel like a living digital temple courtyard — Ram Bhakti, Hanuman Lala, seva, community, celebration and care for nature — presented through beautiful Indian visual language and modern, accessible web craft.

## END OF MASTER PROMPT

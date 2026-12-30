Vateshwar Dham — Next.js Website Build Prompt
Project: Vateshwar Dham Mandir — Shri Hanuman Lala
Location: Pipariya, Jabalpur, Madhya Pradesh, India
Primary languages: Hindi and English
Framework: Next.js App Router + React + TypeScript
Design direction: Traditional Indian devotional editorial design — culturally rooted, warm, dignified and photographic.

MASTER PROMPT — COPY FROM HERE
You are a senior creative director, Indian-language copywriter, UX architect and senior Next.js engineer. Design and build a complete, responsive, production-quality website for Vateshwar Dham Mandir — Shri Hanuman Lala, located in Pipariya, Jabalpur, Madhya Pradesh, India.

This is a temple and community website. It must feel like a living place of Ram Bhakti, Hanuman devotion, seva, cultural memory and community participation. It must not look like a generic business website, SaaS landing page, AI-generated template, e-commerce storefront or a generic “religious website” theme.

The website has two languages: Hindi and English. Do not translate sentence by sentence. Write each language independently so that both carry the same meaning, warmth and emotional intention. Hindi is the primary expressive voice: use natural, traditional Hindi, suitable Sanskrit vocabulary, devotional cadence and scriptural references where appropriate. English should be graceful and clear, not a literal rendering of Hindi syntax.

Build the site with reusable, maintainable components and a modular architecture. You may install any appropriate free/open-source dependency. Choose tools that improve the result; do not add dependencies without a reason.
1. Non-negotiable creative direction
The site must feel cultural, devotional, editorial and human. It should have the atmosphere of a carefully designed cultural institution, temple publication or heritage journal — not a rounded AI landing page.

Do not use:
- Giant rounded cards, pill-shaped everything, bubbly UI or over-rounded components.
- Generic SaaS layouts with a centred headline, three identical cards, statistics strip and repeated CTA blocks.
- Purple/blue gradients, neon colours, glassmorphism, floating blobs, excessive shadows or glossy effects.
- Random religious stock art, synthetic-looking AI deity images or generic images falsely presented as this temple.
- Cartoon mandalas, clip-art diyas, random Om symbols or excessive decorative icons.
- Heavy animations, parallax everywhere, or movement that distracts from the devotional content.
- Fake reviews, invented temple history, made-up volunteer names, unverified event dates, invented tree counts, fabricated cricket winners or fake livestream links.
Do use:
- Warm ivory / parchment backgrounds, sindoor red, restrained kesariya and antique-gold detailing.
- Strong editorial typography and generous whitespace.
- Large photographs, asymmetric layouts, alternating image-and-text compositions, fine rules and restrained traditional ornamentation.
- Subtle references to temple arches, carved borders, manuscript margins, traditional textile patterns and Indian architectural geometry. Keep ornaments secondary to the content.
- Real photographs supplied later by the temple. Until then, use visibly labelled local placeholder images only.
- Clear hierarchy, calm transitions, excellent Hindi readability and intentional mobile layouts.
Reference screenshot: The user supplied a 1920 × 1080 screenshot of a website About section with a tall image on the left and text on the right. Use it only as a compositional reference for an editorial split section. Do not copy its branding, exact colours or generic website appearance.
2. Brand voice and approved lines
These exact lines are approved and must be retained verbatim in the website. Use them prominently and consistently; do not rewrite them:
1. राम नाम की छाँव, हनुमत कृपा का धाम।
2. श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।
3. श्रद्धा, समर्पण और सद्भाव
Use the first as a major Hindi hero line or prominent devotional heading. Use the second as a brand belief statement, such as beneath the hero or in the footer. Use the third as a small editorial label, section eyebrow or brand phrase.

Brand voice:
- Reverent but not preachy.
- Traditional but not archaic or difficult to read.
- Warm, welcoming, community-centred and sincere.
- Use words such as आराधना, वंदना, अर्चना, सेवाभाव, अनन्य भक्ति, मंगलमय, पावन, संकीर्तन, अखण्ड पाठ, भक्त-वृन्द, लोकमंगल, समर्पण, कृपादृष्टि, श्रद्धा-सुमन naturally and sparingly.
- Do not make every sentence Sanskrit-heavy. A devotee of any age should understand it easily.
- Do not overuse exclamation marks or generic phrases such as “divine experience”.
3. Scripture and attribution rules
Use scripture thoughtfully, not as decoration. Preserve the text and its attribution. Do not invent a verse, alter a line, or label a chaupai as a doha.

Approved optional quotations for appropriate sections:

Ramcharitmanas — Bal Kand, Doha 1:
श्रीगुरु चरन सरोज रज, निज मन मुकुर सुधारि।
बरनउँ रघुबर बिमल जस, जो दायकु फल चारि॥

Ramcharitmanas — Bal Kand, Chaupai:
मंगल-भवन अमंगल-हारी।
द्रवउ सो दसरथ अजिर-बिहारी॥

Traditional Hanuman dhyana shloka:
मनोजवं मारुततुल्यवेगं
जितेन्द्रियं बुद्धिमतां वरिष्ठम्।
वातात्मजं वानरयूथमुख्यं
श्रीरामदूतं शिरसा नमामि॥

Use the Ramcharitmanas quotations with their correct identifiers. Identify the Hanuman verse as a traditional dhyana shloka unless a more specific reliable source is confirmed. Do not add scriptural quotations merely to fill whitespace.
4. Visual design system
Colour palette
Create CSS variables / design tokens for this palette:
Token	Colour	Use
--color-ivory	#F8F2E7	Main warm background
--color-paper	#FFFDF8	Alternate light section
--color-saffron	#D66A28	Main accent and CTA
--color-sindoor	#A7352D	Devotional emphasis and selected details
--color-antique-gold	#C5A15D	Thin ornamentation, rules and small details
--color-charcoal	#292821	Main text and dark footer
--color-muted	#746C60	Secondary text
--color-border	#DED3C2	Fine borders and dividers
Use colours with restraint. Most surfaces should remain ivory or paper. Do not fill every card with saffron. Maintain readable contrast.
Typography — exact font roles
Use these font families, preferably through next/font/google where supported. Verify the exact Google Fonts export names and available weights during setup. If a font cannot be loaded in the installed Next.js version/build environment, use a properly licensed local WOFF2 or a close fallback; do not silently replace the entire typography system.

Hindi primary / literary display: Tiro Devanagari Hindi
- Use for Hindi hero headlines, important section headings, devotional quotations and occasional editorial pull-quotes.
- Preferred weight: 400. Do not artificially bold every heading.
- It should supply the literary, traditional voice.
Hindi secondary / UI and body: Hind
- Use for navigation, paragraphs, metadata, buttons, forms, labels and long reading content.
- Body weight: 400; medium emphasis: 500; strong UI emphasis: 600.
- It must remain highly readable on mobile.
English display: Libre Baskerville
- Use for English editorial headings and occasional quotations.
- Prefer regular weight, with bold only where necessary.
English UI/body: Inter
- Use for navigation, body text, captions, metadata and controls.
Define font CSS variables in the root layout. Ensure the Hindi font is used whenever the locale is Hindi and the English pair is used for English. Do not use a decorative display font for long text.
Type scale
Use clamp() for fluid scaling, but stay close to these values:
Element	Desktop	Mobile	Notes
Hero H1	56–68 px	38–46 px	Tiro Devanagari Hindi / Libre Baskerville
Section H2	40–48 px	30–36 px	Display font
Card / feature H3	24–30 px	21–25 px	Display font or Hind medium
Body	17–19 px	16–17 px	Hind / Inter
Long-form body	18–20 px	16–17 px	Line-height 1.75–1.9
Navigation	15–16 px	15–16 px	Hind / Inter, medium
Eyebrow / section label	13–15 px	12–14 px	Hind, medium, restrained tracking
Caption / metadata	13–14 px	12–13 px	Hind / Inter
Button	15–16 px	15–16 px	Hind / Inter, medium
For Hindi, avoid letter spacing in body paragraphs. Ensure conjuncts, matras, nukta, punctuation and Sanskrit words render correctly. Test strings with संयुक्ताक्षर and मात्रा on desktop and real mobile viewport widths.
Layout and geometry
- Max content width: approximately 1180–1240 px.
- Use a consistent 12-column desktop grid where appropriate.
- Desktop section vertical spacing: approximately 88–112 px.
- Tablet section spacing: approximately 64–80 px.
- Mobile section spacing: approximately 48–64 px.
- Use asymmetrical image/text proportions (for example 5/7 or 6/6 columns) rather than the same centred stack in every section.
- Border radius: generally 0–6 px. A few larger image masks may use a restrained 8 px radius, but do not make the whole site rounded.
- Use thin borders, quiet dividers, small ornamental rules and generous margins.
- Buttons may have a small 3–6 px radius. Avoid pill buttons.
- Keep headings aligned to the editorial grid; do not centre every section.
5. Technical requirements
Build with:
- Latest stable Next.js App Router at implementation time.
- React and TypeScript with strict typing.
- Tailwind CSS for layout/utilities plus custom CSS variables and component styles for the distinctive visual language.
- next/image for local image optimisation and responsive image sizes.
- next/font for typography.
- lucide-react only for occasional functional icons. Do not use icons as decoration everywhere.
- A carousel solution only where required: native CSS scroll-snap is preferred for simple horizontal rails; use Embla or Swiper only if interaction requirements justify it.
- CSS transitions or Motion for subtle animation only. Respect prefers-reduced-motion.
Use the official Next.js App Router conventions. Pages and layouts should remain Server Components by default. Add Client Components only for real interactivity such as carousels, language selection state, filters and the location/map slider. Keep client bundles small.

Use accessible semantic HTML, keyboard-operable controls, visible focus states, proper headings, descriptive alt text, labelled iframes and sufficient colour contrast. Test at mobile, tablet and desktop widths.

Do not add a database, authentication, payment flow, shop/cart, user login or admin panel unless specifically requested later. For this first version, keep editable content in typed content/config modules. Make it easy to connect a CMS later.
6. Internationalisation and content model
Support Hindi (hi) and English (en) as real editorial versions, not automatic machine translation.

Recommended routing:
- /hi — Hindi homepage (default language).
- /en — English homepage.
- Corresponding locale-prefixed subroutes.
- / should redirect to /hi unless a deliberate locale preference has already been set.
Use a locale-aware layout and typed content modules such as:
- src/content/hi.ts
- src/content/en.ts
- src/content/site.ts
Keep text outside JSX wherever practical. Use a typed content structure so headings, copy, images, links and metadata can be edited without digging through layout components. The language selector must switch to the equivalent page in the other language when possible and preserve the selected language through navigation. Add canonical URLs and hreflang metadata where appropriate.
7. Page architecture and navigation
This is a multi-page website, but do not create twenty separate Cricket Cup season pages. There must be one Cricket Cup detail page that contains all season records in one archive/selector.

Recommended navigation:
- मुख्य पृष्ठ / Home
- धाम परिचय / About the Dham
- सेवा-सहभागिता / Seva
- पर्वोत्सव / Celebrations
- वृक्षारोपण अभियान / Plantation Campaign
- सेवकगण / Volunteers
- वातेश्वरधाम क्रिकेट कप / Cricket Cup
- समाचार एवं झाँकियाँ / News & Gallery
- संपर्क / Contact
Create these routes in both locales:
- /[locale]
- /[locale]/about
- /[locale]/seva
- /[locale]/utsav
- /[locale]/vriksharopan
- /[locale]/volunteers
- /[locale]/cricket-cup
- /[locale]/samachar
- /[locale]/sampark
If choosing English-friendly slugs for both locales, keep them consistent. Do not generate a route for every individual season or every festival. The detail pages should gather the relevant content in one well-organised place.
8. Homepage — required sections and exact content direction
Build the homepage in the following order. Use the approved Hindi lines above. Keep the page visually varied: alternate wide image panels, split editorial sections, galleries and quieter text sections. Do not make every section a repeated card grid.
A. Header
- Logo / wordmark on the left: वातेश्वरधाम and supporting line श्री हनुमान लला मंदिर.
- Main navigation in the centre/right.
- Hindi / English language selector.
- One clear CTA: सेवा में सहभागी बनें / Be Part of Seva.
- Desktop header should feel spacious and editorial. Mobile should use a clean accessible menu.
- Use a placeholder logo asset until the official logo is supplied.
B. Hero
Hindi eyebrow: ॥ श्रीरामाय नमः ॥

Hindi main headline (preserve exactly):

राम नाम की छाँव, हनुमत कृपा का धाम।

Hindi subheading:

पिपरिया की पावन धरा पर स्थित वातेश्वरधाम — जहाँ श्रीराम का स्मरण, हनुमान लला की आराधना और सेवा का भाव एक साथ प्रवाहित होते हैं। यहाँ भक्ति केवल कहने का भाव नहीं, बल्कि मिलकर जीने वाली परम्परा है।

Brand belief line (preserve exactly):

श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।

Hindi CTAs:
- धाम का परिचय
- सेवा में सहभागी बनें
English headline (independently authored):

Rooted in devotion. United in service.

English supporting copy:

At Vateshwar Dham in Pipariya, faith comes alive through prayer, worship and the spirit of community. Inspired by Shri Ram and devoted to Hanuman Lala, this is a place where people come together in reverence and service.

English CTAs: Discover the Dham and Be Part of Seva.

Visual: use a large authentic-photo placeholder for Hanuman Lala / the temple sanctum. On desktop, use an editorial split or image-led hero. On mobile, keep the devotional headline readable and the image prominent. Do not use a fake AI deity image.
C. About / introduction
Eyebrow: श्रद्धा, समर्पण और सद्भाव

Hindi heading: श्रीराम-भक्ति से आलोकित, हनुमान लला का पावन धाम

Hindi copy:

वातेश्वरधाम में श्रीराम का नाम हमारी भक्ति का आधार है और हनुमान लला का स्मरण हमें सेवा, समर्पण और विनम्रता का मार्ग दिखाता है।

श्री हनुमान जी का जीवन हमें यह भाव सिखाता है कि सच्ची शक्ति अहंकार में नहीं, बल्कि प्रभु के प्रति अनन्य निष्ठा में है। इसी रामभक्ति और सेवाभाव से प्रेरित होकर यहाँ श्रद्धालु सामूहिक आराधना, पाठ, पूजन और विभिन्न आयोजनों से जुड़ते हैं।

हमारा प्रयास है कि यह धाम श्रद्धा के साथ-साथ अपनत्व, संस्कृति और सामूहिक सद्भाव का भी केन्द्र बने।

Optional scripture panel:
मंगल-भवन अमंगल-हारी।
द्रवउ सो दसरथ अजिर-बिहारी॥

Attribution: श्रीरामचरितमानस · बालकाण्ड · चौपाई.

English heading: A tradition guided by devotion.

English copy:

Vateshwar Dham brings together devotion to Shri Ram and reverence for Hanuman Lala. The ideal of Hanuman's selfless service remains at the heart of this community: strength with humility, devotion with discipline, and faith expressed through action. Through prayer gatherings, sacred recitations, worship and community celebrations, the Dham provides a space for people to come together in faith.

Use the user's reference composition: tall image on one side, editorial text and a scripture pull-quote on the other.
D. Seva / contribution — three activities
Eyebrow: सेवा ही साधना है

Heading: आइए, श्रद्धा को सेवा का रूप दें।

Intro:

धाम की प्रत्येक गतिविधि में भक्तों का सहयोग और सहभागिता ही इसकी सामूहिक शक्ति है। आप अपनी श्रद्धा, समय और सामर्थ्य के अनुसार सेवा से जुड़ सकते हैं।

Three service items:
1. मंगलवार की सामूहिक आराधना
   प्रत्येक मंगलवार हनुमान लला की आराधना, आरती और श्रीराम नाम के स्मरण में सहभागी बनें।
2. अखण्ड रामायण पाठ
   श्रीरामचरितमानस के अखण्ड पाठ में पाठ, श्रवण और सेवा के माध्यम से अपनी सहभागिता अर्पित करें।
3. पूजन एवं अर्चना
   विभिन्न पूजन एवं विशेष अवसरों पर श्रद्धापूर्वक भाग लेकर अपनी भक्ति अर्पित करें।
English heading: Every offering begins with devotion.

English intro:

There are many ways to be part of the Dham. Join a weekly prayer gathering, participate in the recitation of the Ramcharitmanas, or take part in worship and special observances.

English items: Tuesday Prayer Gathering, Akhand Ramayan, Puja and Worship.

Use three distinct, quiet editorial panels with local placeholder photographs. No pricing or donation amount should be invented. Link to the Seva detail page.
E. Volunteers feature
Eyebrow: सेवा-पथ के साथी

Heading: जो सेवा में जुटे हैं, वही इस धाम की शक्ति हैं।

Copy:

किसी भी सामूहिक आयोजन के पीछे अनेक हाथों का सहयोग, समय और समर्पण होता है। धाम की व्यवस्थाओं और गतिविधियों में योगदान देने वाले हमारे सेवक इस सामूहिक प्रयास की महत्वपूर्ण कड़ी हैं।

Homepage content:
- Show two volunteer profile highlights, each with portrait placeholder, name placeholder, role/designation placeholder and a short description.
- Below or beside these profiles, show one wide, swipeable group-photograph gallery.
- Provide one CTA: सभी सेवकों से परिचय / Meet the Volunteers leading to a single Volunteers detail page.
- Use [सेवक का नाम] and [सेवा-दायित्व] placeholders. Do not fabricate identities or roles.
English heading: The people behind the seva.

English copy:

The Dham is sustained by people who offer their time, effort and care. Meet the volunteers who help bring its activities and gatherings together.
F. Celebrations feature
Eyebrow: उत्सव एवं पर्व

Heading: भक्ति के रंग, उत्सव की उमंग।

Intro:

वर्ष भर आने वाले पावन पर्व हमारी परम्पराओं, आराधना और सामूहिक उल्लास को एक साथ जोड़ते हैं। हर उत्सव अपने साथ एक नई स्मृति और नई ऊर्जा लेकर आता है।

Show four festival previews:
1. महाशिवरात्रि — भगवान शिव की आराधना, श्रद्धा और साधना की पावन रात्रि।
2. श्री हनुमान जन्मोत्सव — पवनपुत्र के प्राकट्य-पर्व पर भक्ति, वंदन और उत्सव का मंगल अवसर।
3. श्रीकृष्ण जन्माष्टमी — नन्दलाल के जन्मोत्सव का उल्लास, भजन और भक्तिमय वातावरण।
4. नववर्ष उत्सव — नव आरम्भ, मंगलकामनाओं और नए संकल्पों का सामूहिक स्वागत।
Show one CTA सभी उत्सव देखें / Explore All Celebrations leading to one Celebrations detail page. Do not create one page for each festival.

Do not assume whether नववर्ष means Hindu New Year or Gregorian New Year. Keep the display label configurable until the temple confirms which celebration is intended.

English heading: Celebrating faith through the year.

English copy:

Our festivals bring people together through worship, tradition and shared celebration. Each occasion carries its own memories and meaning.
G. Cricket Cup feature
Use one strong landscape photograph placeholder of the Vateshwar Dham Cricket Cup tournament on one side, with editorial text on the other. This should be a distinct community-sports feature, but stay within the same brand palette and typography.

Eyebrow: हमारी सामूहिक यात्रा

Hindi heading: मैदान से समुदाय तक — क्रिकेट कप के 20 सीज़न।

Hindi copy:

सीज़न 1 से सीज़न 20 तक की यह यात्रा केवल क्रिकेट मुकाबलों की कहानी नहीं, बल्कि उन लोगों के प्रयास, सहयोग और उत्साह की कहानी है जिन्होंने इसे आगे बढ़ाया। इस आयोजन की शुरुआत कैसे हुई? इसे किसने आकार दिया? किन स्वयंसेवकों ने अपना योगदान दिया? और इस यात्रा में कौन-कौन सी यादें जुड़ीं? जानिए इसकी पूरी कहानी।

CTAs:
- क्रिकेट कप की यात्रा देखें
- लाइव मुकाबले देखें (only render as active when a real verified livestream URL is available; otherwise hide or show a neutral upcoming/archived state).
English heading: Twenty seasons. One community. Countless memories.

English copy:

From the first season to the twentieth, the Cricket Cup has its own story of beginnings, teamwork, organisers, volunteers and memorable matches. Explore the people, moments and milestones that shaped the tournament.

Important routing/content rule: Create exactly one Cricket Cup detail page. On that page, present all twenty seasons within one archive interface (a season selector, filter, timeline or expandable season list). Do not create /season-01, /season-02 or twenty separate season pages. Each season record can include year, venue, teams, winner, runner-up, organisers, volunteers, scorecard, photographs and video, but leave values as data placeholders until supplied.
H. Vriksharopan Abhiyan / tree-planting campaign — new feature
This is an important community and youth-engagement section. Give it a prominent, visually distinct editorial section on the homepage, not a tiny footer callout.

Eyebrow: प्रकृति-संरक्षण का संकल्प

Hindi headline:

एक पौधा, आने वाली पीढ़ियों के नाम।

Hindi copy:

वर्ष 2018 से चल रहा वातेश्वरधाम का वृक्षारोपण अभियान प्रकृति-संरक्षण और नई पीढ़ी की सहभागिता का संकल्प लेकर आगे बढ़ रहा है। हमारा उद्देश्य Gen Z और Gen Alpha सहित युवाओं को पौधारोपण, पौधों की देखभाल और पर्यावरण के प्रति उत्तरदायित्व से जोड़ना है।

Second paragraph:

वृक्ष केवल छाया नहीं देते, वे आने वाली पीढ़ियों के लिए जीवन का आधार बनते हैं। हमारा प्रयास है कि पौधा लगाने के साथ-साथ उसकी देखभाल का भाव भी विकसित हो — ताकि आज का छोटा-सा संकल्प कल हरियाली बनकर फले।

Short mission statement / highlight:

रोपण से पालन तक — हर पीढ़ी की भागीदारी।

English headline:

A greener future begins with one sapling.

English copy:

Since 2018, Vateshwar Dham's Vriksharopan Abhiyan has encouraged environmental responsibility and the participation of younger generations. The campaign aims to engage Gen Z and Gen Alpha in planting trees, caring for saplings and taking an active role in protecting the environment.

English mission line: From planting to nurturing — every generation has a part to play.

Visual requirements:
- Use a large landscape feature photograph placeholder showing a community tree-planting activity.
- Add a swipeable horizontal photo gallery with placeholders for: planting a sapling, young volunteers participating, watering/caring for a plant, and a group photograph.
- Use natural greens only as photographic accents; keep the core site brand palette intact.
- Add one CTA: अभियान की यात्रा देखें / Explore the Campaign linking to one Vriksharopan detail page.
- The detail page should tell the campaign story beginning in 2018 and contain a chronological gallery/timeline. Only show verified year-by-year milestones. Do not invent a number of saplings, trees, participants, schools, locations or outcomes.
- Use respectful, authentic photos supplied later. Do not depict minors without proper consent; use placeholders until approved photos are supplied.
I. Testimonials
Eyebrow: भक्त-वृन्द के अनुभव

Heading: श्रद्धा के अनुभव, अपनेपन की बातें।

Intro:

हर श्रद्धालु अपने साथ एक अनुभव लेकर आता है। किसी के लिए मंगलवार की आरती का विशेष महत्व है, तो किसी के लिए सामूहिक पाठ और सेवा से जुड़ना यादगार है।

Design a restrained quote slider with 2–3 testimonial placeholders. Use placeholders such as [श्रद्धालु का नाम] and [वास्तविक अनुभव]. Do not publish invented quotes as if they were real. If placeholder quotes are shown during development, visibly label them as sample content and keep them out of production until replaced.

English heading: Voices from our congregation.

English intro:

Every visit holds a different meaning. Hear from the people whose faith, participation and memories make this community what it is.
J. News, videos and updates feed
Eyebrow: धाम समाचार एवं स्मृतियाँ

Heading: धाम की गतिविधियाँ, आपके साथ।

Intro:

आयोजनों की जानकारी, पर्वों की झलकियाँ, विशेष समाचार और भक्ति से जुड़े वीडियो — धाम में होने वाली गतिविधियों से जुड़े रहें।

Create a horizontal swipeable mixed-media rail with:
- सूचना / Announcements
- समाचार / Articles
- वीडियो दर्शन / Videos
- उत्सव झलकियाँ / Festival Gallery
- विशेष सूचना / Important Notices
Use local image/video thumbnail placeholders and a clear type label, date placeholder, headline placeholder, short description and और पढ़ें / Watch action. Link the feed CTA सभी समाचार देखें / View All Updates to one News archive page. Do not fabricate news, dates, external embeds or social account names. News archive can contain article detail routes only for actual supplied articles; do not generate empty routes.

English heading: Stories, updates and moments from the Dham.

English copy:

Stay connected with announcements, festival photographs, community stories and videos from Vateshwar Dham.
K. Location — new two-panel swipe interaction
This section must show visitors how to reach the temple. Build it as a single editorial location feature with a horizontal two-panel carousel / swipe experience:

Slide 1 — destination photograph and address
- Use a wide placeholder photograph of the actual Vateshwar Dham entrance or destination/signboard. The signboard should eventually show the correct official name: वातेश्वरधाम (confirm final spelling with the temple before publishing).
- Beside or below the photograph show:
  - वातेश्वरधाम मंदिर — श्री हनुमान लला
  - पिपरिया, जबलपुर, मध्यप्रदेश, भारत
  - [पूरा सत्यापित डाक पता]
- Include CTA दिशा-निर्देश प्राप्त करें / Get Directions.
- Add a small swipe cue such as मानचित्र देखने के लिए स्वाइप करें / Swipe to view map.
Slide 2 — interactive map embed
- On swipe, reveal an embedded interactive map in the same feature area, with a clear return/previous control.
- Use the Google Maps Embed API only after the temple's exact verified address, place link or coordinates and an approved map configuration are supplied. The Embed API requires an API key; configure it safely through environment/configuration, restrict the key to the production website's HTTP referrers and enable only the required API.
- Prefer a configurable NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL or equivalent content setting for the complete verified embed URL. Do not hardcode guessed coordinates or a guessed pin. Do not expose a server-side secret. A Maps Embed API browser key is visible by design and must be referrer-restricted.
- Lazy-load the iframe when the map slide becomes active. Include a descriptive iframe title, accessible controls and a fallback external Google Maps directions link built from the verified configured address/place URL.
- If the verified map URL/key is not yet supplied, show a designed map placeholder labelled [Verified map embed will be added here], plus a disabled/hidden map control. Do not show a fake map or incorrect pin.
Hindi eyebrow: हमारे धाम पधारें

Hindi heading: धाम तक पहुँचें।

Hindi copy:

पिपरिया, जबलपुर की पावन धरा पर स्थित वातेश्वरधाम में आपका स्वागत है। धाम तक पहुँचने के लिए नीचे दिया गया पता देखें और मानचित्र पर अपना मार्ग जानें।

English eyebrow: VISIT THE DHAM

English heading: Find your way to Vateshwar Dham.

English copy:

We welcome you to Vateshwar Dham in Pipariya, Jabalpur. View the temple address, then swipe to open the map and plan your visit.
L. Closing devotional CTA
Use a quiet full-width devotional closing section, not a SaaS conversion banner.

Hindi headline:

श्रीराम का स्मरण, हनुमत कृपा का वरण।

Supporting line:

आइए, श्रद्धा और सेवा के इस पावन भाव से जुड़ें।

English headline:

Come together in faith. Find your place in seva.

CTA: धाम से जुड़ें / Connect with the Dham.
M. Footer
Use a deep charcoal / warm brown footer with restrained antique-gold dividers and warm ivory text.

Include:
- Wordmark: वातेश्वरधाम / Vateshwar Dham.
- Supporting identity: श्री हनुमान लला मंदिर.
- Approved belief statement: श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।
- Quick links to all main pages.
- Official address: [पूरा सत्यापित पता].
- Phone: [आधिकारिक फोन नंबर].
- Email: [आधिकारिक ईमेल].
- WhatsApp: [आधिकारिक WhatsApp लिंक].
- Social links: [Instagram], [Facebook], [YouTube] only when official URLs are supplied.
- Copyright text.
- Designer credit: [Designer / Studio name and link].
Do not invent contact details or social URLs. Hide unavailable items gracefully rather than rendering dead links.
9. Detail pages
Each homepage feature should lead to one useful detail page. Do not make the user navigate through unnecessary nested pages.
About /about
- Deeper introduction to the temple's spiritual identity.
- Ram Bhakti and Hanuman Lala's ideal of selfless service.
- Temple history section with placeholders for foundation year, founder, origin story and significant milestones. Do not invent them.
- Actual temple photographs and a compact gallery.
Seva /seva
- Detailed sections for Tuesday prayer, Akhand Ramayan and puja.
- Fields for verified timings, dates, participation/contact information and past event photos.
- No made-up prices or donation amounts.
Celebrations /utsav
- One page containing Maha Shivratri, Hanuman Janmotsav, Krishna Janmashtami and New Year celebration.
- Each festival can have an anchor section or expandable panel, not a separate route.
- Show verified dates, event descriptions, image galleries and videos when supplied.
- Keep the meaning of Navvarsh configurable until confirmed.
Volunteers /volunteers
- One page listing all approved volunteer profiles, responsibilities and a group gallery.
- Each person is represented only with supplied name, role, bio and consented photo.
- Make the data model expandable; do not hardcode only two profiles.
Vriksharopan /vriksharopan
- A detailed narrative of the campaign's beginning in 2018, mission, youth participation and environmental responsibility.
- Timeline / year filters may be used, but only populate confirmed milestones.
- Swipeable gallery for planting, nurturing and community participation.
- Clear CTA for how to participate, with contact details supplied by the temple.
- Do not fabricate tree counts or environmental impact figures.
Cricket Cup /cricket-cup
- One detailed page for the entire tournament history from Season 1 to Season 20.
- One season selector / timeline / accordion containing all twenty seasons.
- Use a typed seasons data array with twenty placeholder records, not twenty route files.
- Fields may include season number, year, venue, teams, winner, runner-up, organisers, volunteers, scorecard, photographs, highlights and livestream URL.
- Do not invent any values. Display जानकारी शीघ्र उपलब्ध होगी / Details coming soon for unavailable values, or omit those fields.
- Support a live-stream CTA only when a verified URL is configured. Otherwise show archived highlights if actual URLs exist.
News /samachar
- A filterable archive of actual announcements, articles, videos and galleries.
- Use category labels and date metadata.
- Only create article detail routes for supplied content with a real slug and body. No fake placeholder articles in production.
Contact /sampark
- Verified temple name, full address, official phone, email, WhatsApp and map directions.
- A simple accessible enquiry form only if the project has a working form submission destination. Do not create a fake form that silently discards submissions.
10. Image and video placeholder system
Use placeholders for all photographs until the temple supplies real images. Do not use AI-generated deity images or random web images and present them as real temple photographs. The placeholder should be visibly identifiable during development and easy to replace by changing one filename or content record.

Create local placeholder SVGs or image blocks inside public/images/placeholders/. Use warm neutral/saffron/sindoor placeholder colours and a short label such as Hero — Hanuman Lala photo needed. Do not rely on an external placeholder-image website. Keep the final image filenames below stable so real photographs can replace placeholders without changing components.

Use next/image for real assets, with responsive sizes, meaningful alt, priority only for the main hero image, and lazy loading for below-the-fold galleries.
Asset manifest — filenames and required dimensions
Filename / asset key	Recommended dimensions	Aspect ratio	Intended use
logo-vateshwar-dham.svg	Vector; 512 × 512 viewBox if square	Flexible	Header and footer logo
favicon.ico / icon.png	48 × 48 or larger source	1:1	Browser icon
hero-hanuman-lala-desktop.webp	1920 × 1080 px	16:9	Homepage desktop hero
hero-hanuman-lala-mobile.webp	1080 × 1350 px	4:5	Homepage mobile hero crop
about-hanuman-lala.webp	1200 × 1500 px	4:5	About split image
seva-tuesday-prayer.webp	1200 × 900 px	4:3	Tuesday prayer
seva-akhand-ramayan.webp	1200 × 900 px	4:3	Akhand Ramayan
seva-puja-archana.webp	1200 × 900 px	4:3	Puja and worship
volunteer-01.webp	900 × 1200 px	3:4	Volunteer portrait
volunteer-02.webp	900 × 1200 px	3:4	Volunteer portrait
volunteer-group-wide.webp	1920 × 1080 px	16:9	Wide volunteer group photo
volunteer-gallery-01.webp etc.	1600 × 1000 px	16:10	Volunteer gallery
festival-mahashivratri.webp	1200 × 900 px	4:3	Maha Shivratri
festival-hanuman-janmotsav.webp	1200 × 900 px	4:3	Hanuman Janmotsav
festival-janmashtami.webp	1200 × 900 px	4:3	Krishna Janmashtami
festival-navvarsh.webp	1200 × 900 px	4:3	New Year celebration
cricket-cup-feature.webp	1920 × 1080 px	16:9	Homepage Cricket Cup feature
cricket-cup-group.webp	1920 × 1080 px	16:9	Tournament/team group photo
cricket-season-gallery-01.webp etc.	1600 × 1000 px	16:10	Cricket archive gallery
vriksharopan-feature.webp	1920 × 1080 px	16:9	Plantation campaign feature
vriksharopan-planting-01.webp etc.	1200 × 900 px	4:3	Swipeable campaign gallery
vriksharopan-youth-group.webp	1600 × 1000 px	16:10	Youth/community participation
news-thumb-01.webp etc.	1200 × 675 px	16:9	News cards and video thumbnails
location-destination-board.webp	1600 × 1100 px	approx. 16:11	Actual temple entrance / destination signboard
location-map-placeholder.svg	1600 × 900 px	16:9	Temporary map placeholder until map URL is configured
gallery-hero-01.webp etc.	1600 × 1000 px	16:10	General event galleries
Video landscape	1920 × 1080 px	16:9	YouTube / landscape event video
Video portrait	1080 × 1920 px	9:16	Reels / vertical social video
Image guidance:
- Crop with object-fit: cover only when the subject remains intact. Never crop a deity's face, temple signage, important ritual objects or people awkwardly.
- Use mobile-specific hero artwork when the desktop crop cannot preserve the subject and text balance.
- For the destination signboard photo, the official temple name must be readable in the final photograph. The temporary placeholder must not pretend to be the real signboard.
- Add alt text that describes the actual image once supplied. Placeholder alt text must say that a real photo is pending.
11. Suggested modular project structure
Use a clean, scalable src/ architecture. You can adjust names if the resulting structure remains modular and easy to maintain.
src/
  app/
    [locale]/
      layout.tsx
      page.tsx
      about/page.tsx
      seva/page.tsx
      utsav/page.tsx
      vriksharopan/page.tsx
      volunteers/page.tsx
      cricket-cup/page.tsx
      samachar/page.tsx
      sampark/page.tsx
    globals.css
    page.tsx                 # redirect to /hi, if appropriate
  components/
    layout/
      SiteHeader.tsx
      MobileNavigation.tsx
      SiteFooter.tsx
      LanguageSwitcher.tsx
    sections/
      HeroSection.tsx
      AboutSection.tsx
      SevaSection.tsx
      VolunteersFeature.tsx
      CelebrationsFeature.tsx
      CricketCupFeature.tsx
      VriksharopanSection.tsx
      TestimonialsSection.tsx
      NewsFeedSection.tsx
      LocationSection.tsx
      ClosingDevotionalCta.tsx
    cards/
      SevaCard.tsx
      VolunteerCard.tsx
      FestivalCard.tsx
      NewsCard.tsx
      SeasonRecord.tsx
    gallery/
      SwipeGallery.tsx
      GalleryControls.tsx
    map/
      LocationMapSlide.tsx
      MapPlaceholder.tsx
    typography/
      SectionEyebrow.tsx
      ScriptureQuote.tsx
      SectionHeading.tsx
    ui/
      Button.tsx
      Container.tsx
      SectionDivider.tsx
      OrnamentalRule.tsx
  content/
    hi.ts
    en.ts
    site.ts
    seasons.ts
    news.ts
    volunteers.ts
    festivals.ts
    vriksharopan.ts
  lib/
    locale.ts
    metadata.ts
    maps.ts
    utils.ts
  types/
    content.ts
    season.ts
    volunteer.ts
    news.ts
  hooks/
    useActiveLocale.ts
  styles/
    tokens.css
    typography.css
public/
  images/
    placeholders/
    real/                     # real temple photographs added later
  videos/
  fonts/                      # optional licensed local font files
Use barrel exports only when they improve clarity. Avoid giant all-in-one page components. Keep each section component small, typed and reusable. Avoid a single generic card component that forces every section into the same visual pattern.
12. Data structures and placeholder conventions
Create typed content models. Example fields:
- Festival: id, title, description, image, date?, gallery?, localeCopy.
- Volunteer: id, name, role, bio, portrait, isPublished, consentConfirmed.
- Season: seasonNumber, year?, venue?, teams?, winner?, runnerUp?, organisers?, volunteers?, scorecardUrl?, gallery?, livestreamUrl?.
- NewsItem: id, slug, type, date?, title, excerpt, thumbnail, mediaUrl?, isPublished.
- PlantationMilestone: year, title, description, photos?, verified.
- LocationConfig: displayName, address, googleMapsEmbedUrl?, directionsUrl?, coordinates?.
Separate draft placeholders from approved published content. For public production, hide or visibly mark missing fields. Never show fake people or invented facts. Use a central asset manifest or typed content mapping so replacing a placeholder is straightforward.
13. Interactions and behaviour
- All carousels must be touch-friendly and keyboard accessible. Include visible previous/next controls where helpful, slide indicators, and a clear focus state.
- For the location feature, the first panel is the destination photo/address. Swiping or using the next control reveals the map panel. Load the map iframe lazily only when the map panel is activated.
- News feed and volunteer group gallery should support natural horizontal swipe on mobile without trapping vertical page scrolling.
- Language switcher should preserve the equivalent page and not reset the visitor to the homepage unnecessarily.
- Navigation CTA links must work. No dead links or buttons without an action.
- Hide live-stream buttons if no verified stream exists.
- Forms, if any, must have a real submission handler or should not be presented as functional.
- Use subtle motion only. Respect reduced-motion preferences and avoid autoplay audio/video.
14. SEO, performance, accessibility and quality
- Add meaningful page titles, descriptions, Open Graph metadata and locale alternates.
- Use correct lang attributes (hi and en) and hreflang where appropriate.
- Use semantic landmarks, one H1 per page, logical heading order, keyboard navigation, accessible carousel controls, descriptive image alt text and labelled map iframe.
- Compress photographs to WebP/AVIF where appropriate, define image dimensions, prevent layout shift, lazy-load non-critical imagery and prioritise only the hero image.
- Avoid unnecessary client-side JavaScript. Prefer Server Components unless interactivity is required.
- Do not add fake star ratings, review counts, organisation history or LocalBusiness structured data until official details are verified.
- Add structured data only when all fields are accurate and supplied.
- Test Hindi and English at desktop, tablet and mobile sizes. Check Devanagari font fallback and line wrapping.
- Test all navigation, locale changes, map fallback, carousel controls, links, empty states and image placeholders.
15. Implementation workflow and delivery requirements
Work in this order:
1. Inspect the existing repository before changing anything. Preserve existing working setup if present.
2. Initialise or configure the latest stable Next.js App Router project with TypeScript, linting and Tailwind CSS if not already configured.
3. Establish design tokens, fonts, container/grid rules and reusable typography primitives first.
4. Build the header, footer and responsive navigation.
5. Build the homepage section by section in the specified order.
6. Build the detail pages and typed content modules.
7. Add the location two-panel swipe interaction and configurable map embed.
8. Add bilingual content and locale-aware routes.
9. Add placeholder assets and the central asset manifest.
10. Run lint, typecheck and production build. Fix all errors.
11. Test responsive behaviour and all interactive controls. Do not claim a feature works if it has not been tested.
Deliver:
- Complete source code with a modular directory structure.
- Working Hindi and English navigation and copy.
- Responsive homepage and all specified detail routes.
- Reusable components and typed content data.
- Local placeholder images with the exact filenames in the asset manifest.
- A concise README explaining installation, development, production build, where to replace images, where to edit Hindi/English content, and how to configure the verified map embed.
- An .env.example with only variable names and safe descriptions, never real secrets.
- A final checklist of any information still needed from the temple (official logo, real photographs, verified address/map, volunteers, event dates, Cricket Cup records, plantation milestones, testimonials, official social links and contact details).
Final creative test: When someone opens the site, it should feel as though they have entered the world of Vateshwar Dham — Ram Bhakti, Hanuman Lala, seva, utsav, the people of the Dham, the Cricket Cup and the Vriksharopan Abhiyan. It must feel culturally grounded, sincere and distinct. If it looks like a generic rounded AI website template, redesign it.
END OF MASTER PROMPT
Technical references
- Next.js App Router installation: https://nextjs.org/docs/app/getting-started/installation
- Next.js project structure: https://nextjs.org/docs/app/getting-started/project-structure
- Next.js Server and Client Components: https://nextjs.org/docs/app/getting-started/server-and-client-components
- Next.js internationalisation: https://nextjs.org/docs/app/guides/internationalization
- Google Maps Embed API quickstart: https://developers.google.com/maps/documentation/embed/quickstart
- Google Maps Embed API quick reference: https://developers.google.com/maps/documentation/embed/quick-reference
- Tiro Devanagari Hindi: https://fonts.google.com/specimen/Tiro+Devanagari+Hindi
- Hind: https://fonts.google.com/specimen/Hind
- Libre Baskerville: https://fonts.google.com/specimen/Libre+Baskerville
- Inter: https://fonts.google.com/specimen/Inter
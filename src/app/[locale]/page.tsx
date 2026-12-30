import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getPageCopy, type Locale } from "@/content/site";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

const sevaItems = {
  hi: [
    ["मंगलवार की सामूहिक आराधना", "प्रत्येक मंगलवार हनुमान लला की आराधना, आरती और श्रीराम नाम के स्मरण में सहभागी बनें।", "/images/placeholders/seva-tuesday-prayer.svg"],
    ["अखण्ड रामायण पाठ", "श्रीरामचरितमानस के अखण्ड पाठ में पाठ, श्रवण और सेवा के माध्यम से अपनी सहभागिता अर्पित करें।", "/images/placeholders/seva-akhand-ramayan.svg"],
    ["पूजन एवं अर्चना", "विभिन्न पूजन एवं विशेष अवसरों पर श्रद्धापूर्वक भाग लेकर अपनी भक्ति अर्पित करें।", "/images/placeholders/seva-puja-archana.svg"],
  ],
  en: [
    ["Tuesday Prayer Gathering", "Join the Tuesday gathering of prayer, aarti and remembrance of Shri Ram.", "/images/placeholders/seva-tuesday-prayer.svg"],
    ["Akhand Ramayan", "Take part in the continuous recitation of the Ramcharitmanas through listening, reading and seva.", "/images/placeholders/seva-akhand-ramayan.svg"],
    ["Puja and Worship", "Participate in worship and special observances with reverence and care.", "/images/placeholders/seva-puja-archana.svg"],
  ],
};

const festivals = {
  hi: [
    ["महाशिवरात्रि", "भगवान शिव की आराधना, श्रद्धा और साधना की पावन रात्रि।", "/images/placeholders/festival-mahashivratri.svg"],
    ["श्री हनुमान जन्मोत्सव", "पवनपुत्र के प्राकट्य-पर्व पर भक्ति, वंदन और उत्सव का मंगल अवसर।", "/images/placeholders/festival-hanuman-janmotsav.svg"],
    ["श्रीकृष्ण जन्माष्टमी", "नन्दलाल के जन्मोत्सव का उल्लास, भजन और भक्तिमय वातावरण।", "/images/placeholders/festival-janmashtami.svg"],
    ["नववर्ष उत्सव", "नव आरम्भ, मंगलकामनाओं और नए संकल्पों का सामूहिक स्वागत।", "/images/placeholders/festival-navvarsh.svg"],
  ],
  en: [
    ["Maha Shivratri", "A sacred night of prayer, remembrance and devotion to Lord Shiva.", "/images/placeholders/festival-mahashivratri.svg"],
    ["Hanuman Janmotsav", "A joyful celebration of the birth and ideal of Hanuman Lala.", "/images/placeholders/festival-hanuman-janmotsav.svg"],
    ["Krishna Janmashtami", "Devotional songs and celebration for the birth of Lord Krishna.", "/images/placeholders/festival-janmashtami.svg"],
    ["New Year Celebration", "A shared welcome to new beginnings and auspicious hopes.", "/images/placeholders/festival-navvarsh.svg"],
  ],
};

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const copy = getPageCopy(locale);
  const base = `/${locale}`;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-eyebrow">{copy.hero.eyebrow}</p>
            <h1 className="hero-title">{copy.hero.title}</h1>
            <p className="hero-lead">{copy.hero.copy}</p>
            <p className="hero-belief">{copy.hero.belief}</p>
            <div className="hero-actions">
              <Link className="button" href={`${base}/about`}>{copy.hero.primaryCta}</Link>
              <Link className="button button-outline" href={`${base}/seva`}>{copy.hero.secondaryCta}</Link>
            </div>
          </div>
          <div className="hero-media">
            <PlaceholderImage src="/images/placeholders/hero-hanuman-lala-desktop.svg" alt={locale === "hi" ? "हिरो — हनुमान लला या मंदिर गर्भगृह का वास्तविक फोटो लंबित" : "Hero — real photograph of Hanuman Lala or the temple sanctum pending"} priority />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <PlaceholderImage className="about-image" src="/images/placeholders/about-hanuman-lala.svg" alt={locale === "hi" ? "परिचय — वास्तविक मंदिर फोटो लंबित" : "About — real temple photograph pending"} />
          <div className="about-copy">
            <p className="section-eyebrow">{copy.sections.aboutEyebrow}</p>
            <h2 className="section-heading">{copy.sections.aboutTitle}</h2>
            {copy.sections.aboutCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <aside className="scripture" aria-label={locale === "hi" ? "रामचरितमानस चौपाई" : "Ramcharitmanas quotation"}>
              <blockquote>मंगल-भवन अमंगल-हारी।<br />द्रवउ सो दसरथ अजिर-बिहारी॥</blockquote>
              <cite>श्रीरामचरितमानस · बालकाण्ड · चौपाई</cite>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <p className="section-eyebrow">{copy.sections.sevaEyebrow}</p>
          <h2 className="section-heading">{copy.sections.sevaTitle}</h2>
          <p className="section-copy">{copy.sections.sevaIntro}</p>
          <div className="service-grid">
            {sevaItems[locale as Locale].map(([title, description, image]) => (
              <article className="service-panel" key={title}>
                <PlaceholderImage className="service-image" src={image} alt={`${title} — ${locale === "hi" ? "वास्तविक फोटो लंबित" : "real photo pending"}`} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 28 }}><Link className="text-link" href={`${base}/seva`}>{copy.labels.allSeva} <ArrowRight size={16} /></Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-eyebrow">{copy.sections.volunteerEyebrow}</p>
          <h2 className="section-heading">{copy.sections.volunteerTitle}</h2>
          <p className="section-copy">{copy.sections.volunteerCopy}</p>
          <div className="volunteer-grid" style={{ marginTop: 34 }}>
            {[1, 2].map((number) => (
              <article className="volunteer-card" key={number}>
                <PlaceholderImage className="volunteer-card-image" src={number === 1 ? "/images/placeholders/volunteer-01.svg" : "/images/placeholders/volunteer-02.svg"} alt={locale === "hi" ? "सेवक का वास्तविक पोर्ट्रेट लंबित" : "Volunteer portrait pending"} />
                <div className="volunteer-card-copy">
                  <h3>[{locale === "hi" ? "सेवक का नाम" : "Volunteer name"}]</h3>
                  <strong>[{locale === "hi" ? "सेवा-दायित्व" : "Role"}]</strong>
                  <p>{copy.labels.sampleContent}</p>
                </div>
              </article>
            ))}
          </div>
          <div style={{ marginTop: 18 }}>
            <PlaceholderImage className="gallery-card" src="/images/placeholders/volunteer-group-wide.svg" alt={locale === "hi" ? "सेवकगण — वास्तविक समूह फोटो लंबित" : "Volunteers — real group photograph pending"} />
          </div>
          <p style={{ marginTop: 24 }}><Link className="text-link" href={`${base}/volunteers`}>{copy.labels.allVolunteers} <ArrowRight size={16} /></Link></p>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <p className="section-eyebrow">{copy.sections.celebrationEyebrow}</p>
          <h2 className="section-heading">{copy.sections.celebrationTitle}</h2>
          <p className="section-copy">{copy.sections.celebrationIntro}</p>
          <div className="festival-grid">
            {festivals[locale as Locale].map(([title, description, image]) => (
              <article className="festival-card" key={title}>
                <PlaceholderImage className="festival-image" src={image} alt={`${title} — ${locale === "hi" ? "वास्तविक पर्व फोटो लंबित" : "real festival photo pending"}`} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 24 }}><Link className="text-link" href={`${base}/utsav`}>{copy.labels.allCelebrations} <ArrowRight size={16} /></Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container feature-grid reverse">
          <div>
            <p className="section-eyebrow">{copy.sections.cricketEyebrow}</p>
            <h2 className="section-heading">{copy.sections.cricketTitle}</h2>
            <p className="section-copy">{copy.sections.cricketCopy}</p>
            <div className="feature-actions">
              <Link className="button" href={`${base}/cricket-cup`}>{copy.labels.cricketJourney}</Link>
            </div>
          </div>
          <PlaceholderImage className="feature-image" src="/images/placeholders/cricket-cup-feature.svg" alt={locale === "hi" ? "क्रिकेट कप — वास्तविक टूर्नामेंट फोटो लंबित" : "Cricket Cup — real tournament photo pending"} />
        </div>
      </section>

      <section className="section section-paper">
        <div className="container feature-grid">
          <PlaceholderImage className="feature-image" src="/images/placeholders/vriksharopan-feature.svg" alt={locale === "hi" ? "वृक्षारोपण अभियान — वास्तविक सामुदायिक फोटो लंबित" : "Plantation campaign — real community photo pending"} />
          <div className="feature-copy">
            <p className="section-eyebrow">{copy.sections.vrikshEyebrow}</p>
            <h2 className="section-heading">{copy.sections.vrikshTitle}</h2>
            {copy.sections.vrikshCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <p><strong>{copy.sections.vrikshMission}</strong></p>
            <div className="feature-actions"><Link className="button" href={`${base}/vriksharopan`}>{copy.labels.campaign}</Link></div>
          </div>
        </div>
        <div className="container gallery-grid" style={{ marginTop: 32 }}>
          {["01", "02", "03"].map((number) => (
            <PlaceholderImage key={number} className="gallery-card" src={`/images/placeholders/vriksharopan-planting-${number}.svg`} alt={locale === "hi" ? "वृक्षारोपण वास्तविक फोटो लंबित" : "Plantation real photo pending"} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-eyebrow">{copy.sections.testimonialEyebrow}</p>
          <h2 className="section-heading">{copy.sections.testimonialTitle}</h2>
          <p className="section-copy">{copy.sections.testimonialIntro}</p>
          <div className="testimonial-grid">
            {[1, 2, 3].map((number) => (
              <article className="testimonial" key={number}>
                <p>“[{locale === "hi" ? "वास्तविक अनुभव" : "Real testimonial"}]”</p>
                <small>[{locale === "hi" ? "श्रद्धालु का नाम" : "Congregant name"}] · {copy.labels.sampleContent}</small>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-paper">
        <div className="container">
          <p className="section-eyebrow">{copy.sections.newsEyebrow}</p>
          <h2 className="section-heading">{copy.sections.newsTitle}</h2>
          <p className="section-copy">{copy.sections.newsIntro}</p>
          <div className="news-grid">
            {[1, 2, 3, 4].map((number) => (
              <article className="news-card" key={number}>
                <PlaceholderImage className="news-image" src={`/images/placeholders/news-thumb-${String(number).padStart(2, "0")}.svg`} alt={locale === "hi" ? "समाचार छवि लंबित" : "News image pending"} />
                <div className="news-meta"><span>[{locale === "hi" ? "सूचना" : "Announcement"}]</span><span>[DD/MM/YYYY]</span></div>
                <h3>[{locale === "hi" ? "समाचार का शीर्षक" : "News headline"}]</h3>
                <p>[{locale === "hi" ? "संक्षिप्त विवरण" : "Short description"}]</p>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 24 }}><Link className="text-link" href={`${base}/samachar`}>{copy.labels.allNews} <ArrowRight size={16} /></Link></p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-eyebrow">{copy.sections.locationEyebrow}</p>
          <h2 className="section-heading">{copy.sections.locationTitle}</h2>
          <p className="section-copy">{copy.sections.locationCopy}</p>
          <div className="location-shell" style={{ marginTop: 32 }}>
            <div className="location-panel destination">
              <PlaceholderImage className="location-photo" src="/images/placeholders/location-destination-board.svg" alt={locale === "hi" ? "वातेश्वरधाम प्रवेश — वास्तविक बोर्ड फोटो लंबित" : "Vateshwar Dham entrance — real signboard photo pending"} />
              <div className="location-copy">
                <strong>वातेश्वरधाम मंदिर — श्री हनुमान लला</strong>
                <address>पिपरिया, जबलपुर, मध्यप्रदेश, भारत<br />[पूरा सत्यापित डाक पता]</address>
                <span className="button button-outline">{copy.labels.directions}</span>
                <span className="location-cue">{copy.labels.swipeMap}</span>
              </div>
            </div>
            <div className="location-panel location-map">
              <div>
                <strong>{copy.labels.mapPlaceholder}</strong>
                <p>{copy.labels.comingSoon}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section closing">
        <div className="container">
          <h2 className="section-heading">{copy.sections.closingTitle}</h2>
          <p>{copy.sections.closingCopy}</p>
          <Link className="button" href={`${base}/sampark`}>{copy.labels.connect}</Link>
        </div>
      </section>
    </>
  );
}

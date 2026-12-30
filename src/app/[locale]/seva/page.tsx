import Image from "next/image";
import { notFound } from "next/navigation";

export default async function SevaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  const items = hi
    ? [
        ["मंगलवार की सामूहिक आराधना", "प्रत्येक मंगलवार हनुमान लला की आराधना, आरती और श्रीराम नाम के स्मरण में सहभागी बनें।", "seva-tuesday-prayer.webp"],
        ["अखण्ड रामायण पाठ", "श्रीरामचरितमानस के अखण्ड पाठ में पाठ, श्रवण और सेवा के माध्यम से अपनी सहभागिता अर्पित करें।", "seva-akhand-ramayan.webp"],
        ["पूजन एवं अर्चना", "विभिन्न पूजन एवं विशेष अवसरों पर श्रद्धापूर्वक भाग लेकर अपनी भक्ति अर्पित करें।", "seva-puja-archana.webp"],
      ]
    : [
        ["Tuesday Prayer Gathering", "Join the weekly gathering for prayer, aarti and remembrance of Shri Ram.", "seva-tuesday-prayer.webp"],
        ["Akhand Ramayan", "Participate in the continuous recitation of the Ramcharitmanas through reading, listening or supporting the arrangements.", "seva-akhand-ramayan.webp"],
        ["Puja and Worship", "Learn about special pujas and observances and take part with reverence.", "seva-puja-archana.webp"],
      ];
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{hi ? "सेवा-सहभागिता" : "SEVA"}</p>
          <h1 className="detail-title">{hi ? "आइए, श्रद्धा को सेवा का रूप दें।" : "Every offering begins with devotion."}</h1>
          <p className="detail-intro">{hi ? "धाम की नियमित आराधना और सामूहिक गतिविधियों में सहभागी बनने के सत्यापित विवरण यहाँ प्रस्तुत किए जाएंगे।" : "Verified details for taking part in worship and community activities will appear here."}</p>
        </div>
      </header>
      <section className="section">
        <div className="container detail-service-list">
          {items.map(([title, copy, image]) => (
            <article className="detail-service" key={title}>
              <div className="detail-service__image"><Image src={`/images/${image}`} alt={`${title} — ${hi ? "वास्तविक फोटो लंबित" : "real photo pending"}`} fill sizes="(max-width: 767px) calc(100vw - 32px), 520px" /></div>
              <div>
                <h2>{title}</h2>
                <p>{copy}</p>
                <p><strong>{hi ? "समय / तिथि:" : "Time / date:"}</strong> [{hi ? "सत्यापित जानकारी उपलब्ध होने पर" : "Available when verified"}]</p>
                <p><strong>{hi ? "सहभागिता:" : "Participation:"}</strong> [{hi ? "कार्यालय या धाम द्वारा पुष्टि" : "Confirmed through the Dham"}]</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

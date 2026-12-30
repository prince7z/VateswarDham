import { notFound } from "next/navigation";

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  const categories = hi
    ? ["सभी", "सूचना", "समाचार", "वीडियो दर्शन", "उत्सव झलकियाँ", "विशेष सूचना"]
    : ["All", "Announcements", "Articles", "Videos", "Festival moments", "Important notices"];
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{hi ? "समाचार एवं झाँकियाँ" : "NEWS AND GALLERY"}</p>
          <h1 className="detail-title">{hi ? "धाम की गतिविधियाँ, आपके साथ।" : "Stories, updates and moments from the Dham."}</h1>
          <p className="detail-intro">{hi ? "सत्यापित समाचार, चित्र और वीडियो यहाँ दिखाई देंगे। अभी कोई काल्पनिक खबर प्रकाशित नहीं है।" : "Verified news, photographs and videos will appear here. No unverified stories are published."}</p>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="news-filters" aria-label={hi ? "समाचार श्रेणियाँ" : "News categories"}>
            {categories.map((category, index) => <button type="button" key={category} className={index === 0 ? "active" : ""}>{category}</button>)}
          </div>
          <div className="news-empty">
            <h2>{hi ? "सत्यापित समाचार शीघ्र उपलब्ध होगा" : "Verified updates are coming soon"}</h2>
            <p>{hi ? "प्रकाशित करने योग्य समाचार या सामग्री मिलने पर इसे यहाँ जोड़ा जाएगा।" : "Approved news and media will be added here as they are supplied."}</p>
          </div>
        </div>
      </section>
    </>
  );
}

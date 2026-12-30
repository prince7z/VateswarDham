import { notFound } from "next/navigation";

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  const categories = hi
    ? ["सूचना", "समाचार", "वीडियो दर्शन", "उत्सव झलकियाँ", "विशेष सूचना"]
    : ["Announcements", "Articles", "Videos", "Festival Gallery", "Important Notices"];
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{hi ? "समाचार एवं झाँकियाँ" : "NEWS AND GALLERY"}</p>
          <h1 className="detail-title">{hi ? "धाम की गतिविधियाँ, आपके साथ।" : "Stories, updates and moments from the Dham."}</h1>
          <p className="detail-intro">{hi ? "सत्यापित समाचार, चित्र और वीडियो यहाँ दिखाई देंगे।" : "Verified news, photographs and videos will appear here."}</p>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="news-grid">
            {categories.map((category) => (
              <article className="news-card" key={category}>
                <div className="news-meta"><span>{category}</span><span>[DD/MM/YYYY]</span></div>
                <h3>[{hi ? "शीर्षक" : "Headline"}]</h3>
                <p>[{hi ? "संक्षिप्त विवरण" : "Short description"}]</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

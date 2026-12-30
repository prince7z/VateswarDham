import { notFound } from "next/navigation";

export default async function CricketCupPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{hi ? "वातेश्वरधाम क्रिकेट कप" : "VATESHWAR DHAM CRICKET CUP"}</p>
          <h1 className="detail-title">{hi ? "मैदान से समुदाय तक — क्रिकेट कप के 20 सीज़न।" : "Twenty seasons. One community. Countless memories."}</h1>
          <p className="detail-intro">{hi ? "सीज़न 1 से सीज़न 20 तक की यात्रा। सभी रिकॉर्ड सत्यापित जानकारी मिलने पर प्रकाशित किए जाएंगे।" : "The complete journey from Season 1 to Season 20. Records will be published when verified."}</p>
        </div>
      </header>
      <section className="section">
        <div className="container season-list">
          {Array.from({ length: 20 }, (_, index) => index + 1).map((season) => (
            <details className="season-record" key={season}>
              <summary>{hi ? `सीज़न ${season}` : `Season ${season}`}</summary>
              <div className="season-record-body">
                <p><strong>{hi ? "वर्ष" : "Year"}:</strong> [—]</p>
                <p><strong>{hi ? "स्थल" : "Venue"}:</strong> [—]</p>
                <p><strong>{hi ? "टीम" : "Teams"}:</strong> [—]</p>
                <p><strong>{hi ? "विजेता" : "Winner"}:</strong> [—]</p>
                <p><strong>{hi ? "उपविजेता" : "Runner-up"}:</strong> [—]</p>
                <p><strong>{hi ? "आयोजक" : "Organisers"}:</strong> [—]</p>
                <p><strong>{hi ? "सेवक" : "Volunteers"}:</strong> [—]</p>
                <p><strong>{hi ? "विवरण" : "Details"}:</strong> {hi ? "जानकारी शीघ्र उपलब्ध होगी" : "Details coming soon"}</p>
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

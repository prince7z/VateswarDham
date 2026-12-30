import { notFound } from "next/navigation";

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{hi ? "संपर्क" : "CONTACT"}</p>
          <h1 className="detail-title">{hi ? "वातेश्वरधाम से जुड़ें।" : "Connect with Vateshwar Dham."}</h1>
          <p className="detail-intro">{hi ? "धाम का सत्यापित पता और संपर्क विवरण उपलब्ध होने पर यहाँ प्रकाशित किया जाएगा।" : "Verified address and contact details will be published here."}</p>
        </div>
      </header>
      <section className="section">
        <div className="container detail-grid">
          <article className="detail-panel">
            <h2>{hi ? "पता" : "Address"}</h2>
            <p>वातेश्वरधाम मंदिर — श्री हनुमान लला<br />पिपरिया, जबलपुर, मध्यप्रदेश, भारत<br />[पूरा सत्यापित डाक पता]</p>
          </article>
          <article className="detail-panel">
            <h2>{hi ? "संपर्क" : "Contact"}</h2>
            <p>{hi ? "फोन" : "Phone"}: [आधिकारिक फोन नंबर]<br />Email: [आधिकारिक ईमेल]<br />WhatsApp: [आधिकारिक WhatsApp लिंक]</p>
          </article>
          <article className="detail-panel">
            <h2>{hi ? "दिशा-निर्देश" : "Directions"}</h2>
            <p>{hi ? "[सत्यापित मानचित्र और दिशा लिंक उपलब्ध होने पर यहाँ सक्रिय होंगे।]" : "[Verified map and directions links will be enabled when supplied.]"} </p>
          </article>
          <article className="detail-panel">
            <h2>{hi ? "पूछताछ" : "Enquiry"}</h2>
            <p>{hi ? "सुरक्षित फ़ॉर्म केवल सत्यापित submission destination मिलने पर लगाया जाएगा।" : "An enquiry form will only be added with a verified submission destination."}</p>
          </article>
        </div>
      </section>
    </>
  );
}

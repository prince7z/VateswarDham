import Image from "next/image";
import { notFound } from "next/navigation";

export default async function UtsavPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  const festivals = [
    ["महाशिवरात्रि", "Maha Shivratri", "भगवान शिव की आराधना, श्रद्धा और साधना की पावन रात्रि।", "festival-mahashivratri.webp"],
    ["श्री हनुमान जन्मोत्सव", "Hanuman Janmotsav", "पवनपुत्र के प्राकट्य-पर्व पर भक्ति, वंदन और उत्सव का मंगल अवसर।", "festival-hanuman-janmotsav.webp"],
    ["श्रीकृष्ण जन्माष्टमी", "Krishna Janmashtami", "नन्दलाल के जन्मोत्सव का उल्लास, भजन और भक्तिमय वातावरण।", "festival-krishna-janmashtami.webp"],
    ["नववर्ष उत्सव", "New Year Celebration", "नव आरम्भ, मंगलकामनाओं और नए संकल्पों का सामूहिक स्वागत।", "festival-new-year.webp"],
  ];
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{hi ? "पर्वोत्सव" : "CELEBRATIONS"}</p>
          <h1 className="detail-title">{hi ? "भक्ति के रंग, उत्सव की उमंग।" : "Celebrating faith through the year."}</h1>
          <p className="detail-intro">{hi ? "वर्ष भर आने वाले पवित्र पर्व और सामूहिक आयोजन। तिथियाँ और कार्यक्रम केवल सत्यापन के बाद प्रकाशित होंगे।" : "Sacred festivals and community celebrations. Dates and schedules will be published only after verification."}</p>
        </div>
      </header>
      <section className="section">
        <div className="container festival-detail-list">
          {festivals.map(([hiTitle, enTitle, copy, image]) => (
            <article className="festival-detail" key={hiTitle}>
              <div className="festival-detail__image"><Image src={`/images/${image}`} alt={`${hi ? hiTitle : enTitle} — वास्तविक फोटो लंबित`} fill sizes="(max-width: 767px) calc(100vw - 32px), 520px" /></div>
              <div>
                <h2>{hi ? hiTitle : enTitle}</h2>
                <p>{hi ? copy : "Verified celebration details will be added when supplied."}</p>
                <p><strong>{hi ? "तिथि:" : "Date:"}</strong> [{hi ? "अभी पुष्टि नहीं" : "Not confirmed"}]</p>
                {hiTitle === "नववर्ष उत्सव" && <p>{hi ? "नववर्ष का स्वरूप और तिथि मंदिर द्वारा पुष्टि होने तक घोषित नहीं किया जाएगा।" : "The meaning and date of this celebration remain unconfirmed."}</p>}
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

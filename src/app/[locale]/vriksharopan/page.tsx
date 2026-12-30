import Image from "next/image";
import { notFound } from "next/navigation";

export default async function VriksharopanPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{hi ? "वृक्षारोपण अभियान" : "VRIKSHAROPAN CAMPAIGN"}</p>
          <h1 className="detail-title">{hi ? "एक पौधा, आने वाली पीढ़ियों के नाम।" : "Plant today. Nurture tomorrow."}</h1>
          <p className="detail-intro">{hi ? "वर्ष 2018 से आरम्भ यह अभियान पौधारोपण और पौधों की देखभाल में युवा सहभागिता को प्रेरित करता है।" : "Since 2018, this campaign has encouraged young people to participate in planting and caring for trees."}</p>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="detail-campaign-feature">
            <div className="detail-campaign-feature__image"><Image src="/images/vriksharopan-feature.webp" alt={hi ? "वृक्षारोपण अभियान का वास्तविक फोटो लंबित" : "Plantation campaign photograph pending"} fill sizes="(max-width: 767px) calc(100vw - 32px), 700px" /></div>
            <div>
              <h2>{hi ? "2018 — अभियान का आरम्भ" : "2018 — Campaign beginning"}</h2>
              <p>{hi ? "केवल पौधा लगाना ही नहीं, उसे सहेजना और बढ़ते देखना भी हमारा सामूहिक संकल्प है।" : "The campaign is about more than planting a sapling; it is about nurturing responsibility for nature."}</p>
              <p>{hi ? "सहभागिता के लिए सत्यापित संपर्क उपलब्ध होने पर प्रकाशित किया जाएगा।" : "Participation contact details will be added only when supplied by the Dham."}</p>
            </div>
          </div>
          <div className="detail-gallery">
            {[
              ["vriksharopan-planting-01.webp", hi ? "पौधरोपण" : "Planting"],
              ["vriksharopan-planting-02.webp", hi ? "युवा सहभागिता" : "Youth participation"],
              ["vriksharopan-planting-03.webp", hi ? "पौधों की देखभाल" : "Plant care"],
              ["vriksharopan-youth-group.webp", hi ? "सामुदायिक सहभागिता" : "Community participation"],
            ].map(([image, caption]) => (
              <figure key={image}><div><Image src={`/images/${image}`} alt={caption} fill sizes="(max-width: 767px) 82vw, 360px" /></div><figcaption>{caption}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

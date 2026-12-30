import Image from "next/image";
import { notFound } from "next/navigation";

export default async function VolunteersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{hi ? "सेवकगण" : "VOLUNTEERS"}</p>
          <h1 className="detail-title">{hi ? "जो सेवा में जुटे हैं, वही इस धाम की शक्ति हैं।" : "The people behind the seva."}</h1>
          <p className="detail-intro">{hi ? "स्वीकृत नाम, दायित्व और सहमति प्राप्त चित्रों के साथ सेवकगण यहाँ प्रस्तुत किए जाएंगे।" : "Approved volunteers will appear here with their names, responsibilities and consented photographs."}</p>
        </div>
      </header>
      <section className="section">
        <div className="container">
          <div className="detail-group-banner"><Image src="/images/volunteer-group-wide.webp" alt={hi ? "सेवक समूह का वास्तविक फोटो लंबित" : "Volunteer group photograph pending"} fill sizes="(max-width: 767px) calc(100vw - 32px), 1320px" /></div>
          <div className="volunteer-editorial">
            {[1, 2].map((number) => (
              <article className="volunteer-profile" key={number}>
                <div className="volunteer-profile__portrait"><Image src={`/images/volunteer-0${number}.webp`} alt={hi ? "सेवक का वास्तविक पोर्ट्रेट लंबित" : "Volunteer portrait pending"} fill sizes="(max-width: 767px) 48vw, 420px" /></div>
                <h3>[{hi ? "सेवक का नाम" : "Volunteer name"}]</h3>
                <p>[{hi ? "सेवा-दायित्व / भूमिका" : "Role"}]</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/site";
import { ScrollRail } from "@/components/galleries/ScrollRail";

const festivals = [
  { id: "mahashivratri", hi: "महाशिवरात्रि", en: "Maha Shivratri", image: "festival-mahashivratri.webp" },
  { id: "hanuman", hi: "श्री हनुमान जन्मोत्सव", en: "Hanuman Janmotsav", image: "festival-hanuman-janmotsav.webp" },
  { id: "janmashtami", hi: "श्रीकृष्ण जन्माष्टमी", en: "Krishna Janmashtami", image: "festival-krishna-janmashtami.webp" },
  { id: "newyear", hi: "नववर्ष उत्सव", en: "New Year Celebration", image: "festival-new-year.webp" },
];

export function CelebrationsSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="homepage-section celebrations-section" aria-labelledby="celebrations-title">
      <div className="container">
        <p className="section-eyebrow">{hi ? "उत्सव एवं पर्व" : "FESTIVALS AND CELEBRATIONS"}</p>
        <div className="celebration-feature">
          <div className="celebration-feature__image">
            <Image src="/images/celebrations-feature.webp" alt={hi ? "पर्वोत्सव का वास्तविक सामुदायिक फोटो लंबित" : "Real community festival photograph pending"} fill sizes="(max-width: 767px) calc(100vw - 32px), 58vw" />
          </div>
          <div className="celebration-feature__copy">
            <h2 id="celebrations-title" className="section-heading">{hi ? "भक्ति के रंग, उत्सव की उमंग।" : "Celebrating faith through the year"}</h2>
            <p>{hi ? "वर्ष भर आने वाले पावन पर्व हमारी परम्पराओं, आराधना और सामूहिक उल्लास को एक साथ जोड़ते हैं। हर उत्सव अपने साथ एक नई स्मृति और नई ऊर्जा लेकर आता है।" : "Our festivals bring traditions, worship and community together. Each celebration creates new memories and gives us another reason to gather in faith."}</p>
            <Link className="editorial-link" href={`/${locale}/utsav`}>{hi ? "सभी उत्सव देखें" : "Explore All Celebrations"} <ArrowRight size={17} /></Link>
          </div>
        </div>
        <ScrollRail label={hi ? "पर्व झलकियाँ" : "Festival previews"} className="festival-rail">
          {festivals.map((festival) => (
            <article className="festival-preview" key={festival.id}>
              <div className="festival-preview__image">
                <Image src={`/images/${festival.image}`} alt={`${hi ? festival.hi : festival.en} — ${hi ? "वास्तविक फोटो लंबित" : "real photo pending"}`} fill sizes="(max-width: 767px) 82vw, 360px" />
              </div>
              <h3>{hi ? festival.hi : festival.en}</h3>
            </article>
          ))}
        </ScrollRail>
      </div>
    </section>
  );
}

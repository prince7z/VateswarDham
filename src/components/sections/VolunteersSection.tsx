import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/site";
import { ScrollRail } from "@/components/galleries/ScrollRail";

export function VolunteersSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="homepage-section volunteers-section" aria-labelledby="volunteers-title">
      <div className="container">
        <p className="section-eyebrow">{hi ? "सेवा-पथ के साथी" : "COMPANIONS ON THE PATH OF SEVA"}</p>
        <h2 id="volunteers-title" className="section-heading">{hi ? "जो सेवा में जुटे हैं, वही इस धाम की शक्ति हैं।" : "The people behind the seva"}</h2>
        <p className="section-copy">{hi ? "किसी भी सामूहिक आयोजन के पीछे अनेक हाथों का सहयोग, समय और समर्पण होता है। धाम की व्यवस्थाओं और गतिविधियों में योगदान देने वाले हमारे सेवक इस सामूहिक प्रयास की महत्वपूर्ण कड़ी हैं।" : "The Dham is sustained by people who offer their time, effort and care. Meet the volunteers who help bring its activities and gatherings together."}</p>
        <div className="volunteer-editorial">
          {[1, 2].map((number) => (
            <article className="volunteer-profile" key={number}>
              <div className="volunteer-profile__portrait">
                <Image src={`/images/volunteer-0${number}.webp`} alt={hi ? "सेवक का वास्तविक पोर्ट्रेट लंबित" : "Volunteer portrait pending"} fill sizes="(max-width: 767px) 48vw, 420px" />
              </div>
              <h3>[{hi ? "सेवक का नाम" : "Volunteer name"}]</h3>
              <p>[{hi ? "सेवा-दायित्व / भूमिका" : "Role"}]</p>
            </article>
          ))}
        </div>
        <figure className="volunteer-group">
          <div className="volunteer-group__image">
            <Image src="/images/volunteer-group-wide.webp" alt={hi ? "धाम के सेवकों का वास्तविक समूह फोटो लंबित" : "Real Dham volunteer group photograph pending"} fill sizes="(max-width: 767px) calc(100vw - 32px), 1320px" />
          </div>
          <figcaption>{hi ? "एक धाम, अनेक सेवक — एक ही श्रद्धा का परिवार।" : "One Dham, many volunteers — one family of faith."}</figcaption>
        </figure>
        <ScrollRail label={hi ? "सेवक समूह झलकियाँ" : "Volunteer gallery"}>
          {[1].map((number) => (
            <div className="volunteer-gallery-slide" key={number}>
              <Image src="/images/volunteer-gallery-01.webp" alt={hi ? "धाम की सामूहिक सेवा — वास्तविक फोटो लंबित" : "Community seva — real photograph pending"} fill sizes="(max-width: 767px) 82vw, 720px" />
            </div>
          ))}
        </ScrollRail>
        <Link className="editorial-link" href={`/${locale}/volunteers`}>{hi ? "सभी सेवकों से परिचय" : "Meet Our Volunteers"} <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}

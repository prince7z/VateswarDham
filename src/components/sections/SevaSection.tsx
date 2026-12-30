import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/site";
import { ScrollRail } from "@/components/galleries/ScrollRail";

export function SevaSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  const items = hi
    ? [
        ["मंगलवार की सामूहिक आराधना", "प्रत्येक मंगलवार हनुमान लला की आराधना, आरती और श्रीराम नाम के स्मरण में सहभागी बनें।", "seva-tuesday-prayer.webp"],
        ["अखण्ड रामायण पाठ", "श्रीरामचरितमानस के अखण्ड पाठ में पाठ, श्रवण और सेवा के माध्यम से अपनी सहभागिता अर्पित करें।", "seva-akhand-ramayan.webp"],
        ["पूजन एवं अर्चना", "विभिन्न पूजन एवं विशेष अवसरों पर श्रद्धापूर्वक भाग लेकर अपनी भक्ति अर्पित करें।", "seva-puja-archana.webp"],
      ]
    : [
        ["Tuesday Prayer Gathering", "Join the weekly gathering for prayer, aarti and remembrance of Hanuman Lala.", "seva-tuesday-prayer.webp"],
        ["Akhand Ramayan", "Participate in the continuous recitation of the Ramcharitmanas through reading, listening or supporting the arrangements.", "seva-akhand-ramayan.webp"],
        ["Puja and Worship", "Learn about special pujas and observances, and take part with reverence.", "seva-puja-archana.webp"],
      ];
  return (
    <section className="homepage-section seva-section" aria-labelledby="seva-title">
      <div className="container">
        <p className="section-eyebrow">{hi ? "सेवा ही साधना है" : "SEVA IS WORSHIP"}</p>
        <h2 id="seva-title" className="section-heading">{hi ? "आइए, श्रद्धा को सेवा का रूप दें।" : "Every offering begins with devotion."}</h2>
        <p className="section-copy">{hi ? "धाम की प्रत्येक गतिविधि में भक्तों का सहयोग और सहभागिता ही इसकी सामूहिक शक्ति है। आप अपनी श्रद्धा, समय और सामर्थ्य के अनुसार सेवा से जुड़ सकते हैं।" : "There are many ways to be part of the Dham. Join a weekly prayer gathering, participate in the Ramcharitmanas recitation or take part in worship."}</p>
        <ScrollRail label={hi ? "सेवा गतिविधियाँ" : "Seva activities"} className="seva-rail">
          {items.map(([title, copy, image], index) => (
            <article className="seva-feature" key={title}>
              <div className="seva-feature__number">0{index + 1}</div>
              <div className="seva-feature__image">
                <Image src={`/images/${image}`} alt={hi ? `${title} का वास्तविक फोटो लंबित` : `Real photograph of ${title} pending`} fill sizes="(max-width: 767px) 82vw, (max-width: 1024px) 45vw, 390px" />
              </div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </ScrollRail>
        <Link className="editorial-link" href={`/${locale}/seva`}>{hi ? "सेवा की जानकारी देखें" : "Explore Seva"} <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}

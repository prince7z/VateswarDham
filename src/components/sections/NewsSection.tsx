import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/site";
import { ScrollRail } from "@/components/galleries/ScrollRail";

export function NewsSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="homepage-section news-section" aria-labelledby="news-title">
      <div className="container">
        <p className="section-eyebrow">{hi ? "धाम समाचार एवं स्मृतियाँ" : "DHAM NEWS AND MEMORIES"}</p>
        <h2 id="news-title" className="section-heading">{hi ? "धाम की गतिविधियाँ, आपके साथ।" : "Stories, updates and moments from the Dham"}</h2>
        <p className="section-copy">{hi ? "आयोजनों की जानकारी, पर्वों की झलकियाँ, विशेष समाचार और भक्ति से जुड़े वीडियो — धाम में होने वाली गतिविधियों से जुड़े रहें।" : "Stay connected with announcements, festival photographs, community stories and videos from Vateshwar Dham."}</p>
        <div className="news-feature">
          <div className="news-feature__image"><Image src="/images/news-thumb-01.webp" alt={hi ? "समाचार छवि — वास्तविक खबर आने पर बदली जाएगी" : "News image — to be replaced by approved content"} fill sizes="(max-width: 767px) calc(100vw - 32px), 58vw" /></div>
          <div className="news-feature__copy">
            <p>{hi ? "सूचना" : "Announcements"}</p>
            <h3>{hi ? "सत्यापित समाचार शीघ्र उपलब्ध होगा" : "Verified updates will appear here"}</h3>
            <span>{hi ? "कोई सूचना प्रकाशित नहीं है" : "No update is being published until supplied"}</span>
          </div>
        </div>
        <ScrollRail label={hi ? "समाचार झलकियाँ" : "News rail"} className="news-rail">
          {[2, 3, 4].map((number) => (
            <article className="news-preview" key={number}>
              <div className="news-preview__image"><Image src={`/images/news-thumb-0${number}.webp`} alt={hi ? "वास्तविक समाचार मीडिया लंबित" : "Real news media pending"} fill sizes="(max-width: 767px) 82vw, 360px" /></div>
              <p>{hi ? "सामग्री शीघ्र उपलब्ध होगी" : "Content pending"}</p>
            </article>
          ))}
        </ScrollRail>
        <Link className="editorial-link" href={`/${locale}/samachar`}>{hi ? "सभी समाचार देखें" : "View All Updates"} <ArrowRight size={17} /></Link>
      </div>
    </section>
  );
}

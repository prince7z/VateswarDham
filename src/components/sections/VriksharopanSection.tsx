import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/site";
import { ScrollRail } from "@/components/galleries/ScrollRail";

export function VriksharopanSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="homepage-section vriksh-section" aria-labelledby="vriksh-title">
      <div className="container vriksh-feature">
        <div className="vriksh-feature__image">
          <Image src="/images/vriksharopan-feature.webp" alt={hi ? "वृक्षारोपण अभियान का वास्तविक सामुदायिक फोटो लंबित" : "Real plantation campaign community photograph pending"} fill sizes="(max-width: 767px) calc(100vw - 32px), 55vw" />
          <span className="vriksh-feature__marker">2018 — {hi ? "आरम्भ" : "Beginning"}</span>
        </div>
        <div className="vriksh-feature__copy">
          <p className="section-eyebrow">{hi ? "प्रकृति के प्रति हमारा संकल्प" : "A COMMITMENT TO NATURE"}</p>
          <h2 id="vriksh-title" className="section-heading">{hi ? "एक पौधा, आने वाली पीढ़ियों के नाम।" : "Plant today. Nurture tomorrow."}</h2>
          {hi ? (
            <>
              <p>वर्ष 2018 से आरम्भ इस वृक्षारोपण अभियान का उद्देश्य आने वाली पीढ़ियों में प्रकृति के प्रति संवेदनशीलता और संरक्षण का भाव जागृत करना है। युवाओं और नई पीढ़ी को पौधरोपण, उनकी देखभाल और पर्यावरण के प्रति उत्तरदायित्व से जोड़ना इस अभियान की प्रेरणा है।</p>
              <p>केवल पौधा लगाना ही नहीं, उसे सहेजना और बढ़ते देखना भी हमारा सामूहिक संकल्प है।</p>
            </>
          ) : (
            <p>Started in 2018, the Vriksharopan Abhiyan encourages younger generations to take an active role in planting and caring for trees. The campaign is about more than putting a sapling in the ground; it is about nurturing a lasting sense of responsibility for nature.</p>
          )}
          <Link className="editorial-link" href={`/${locale}/vriksharopan`}>{hi ? "अभियान से जुड़ें" : "Be Part of the Campaign"} <ArrowRight size={17} /></Link>
        </div>
      </div>
      <div className="container">
        <ScrollRail label={hi ? "वृक्षारोपण झलकियाँ" : "Plantation gallery"} className="vriksh-rail">
          {[
            ["vriksharopan-planting-01.webp", hi ? "पौधरोपण" : "Planting"],
            ["vriksharopan-planting-02.webp", hi ? "युवा सहभागिता" : "Youth participation"],
            ["vriksharopan-planting-03.webp", hi ? "पौधों की देखभाल" : "Caring for saplings"],
          ].map(([image, caption]) => (
            <figure className="vriksh-slide" key={image}>
              <div className="vriksh-slide__image"><Image src={`/images/${image}`} alt={caption} fill sizes="(max-width: 767px) 82vw, 420px" /></div>
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </ScrollRail>
      </div>
    </section>
  );
}

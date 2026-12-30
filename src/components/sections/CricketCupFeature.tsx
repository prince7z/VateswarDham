import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/content/site";

export function CricketCupFeature({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="homepage-section cricket-section" aria-labelledby="cricket-title">
      <div className="container cricket-feature">
        <div className="cricket-feature__copy">
          <p className="section-eyebrow">{hi ? "हमारी सामूहिक यात्रा" : "OUR SHARED JOURNEY"}</p>
          <h2 id="cricket-title" className="section-heading">{hi ? "मैदान से समुदाय तक — क्रिकेट कप के 20 सीज़न।" : "Twenty seasons. One community. Countless memories."}</h2>
          {hi ? (
            <>
              <p>सीज़न 1 से सीज़न 20 तक की यह यात्रा केवल क्रिकेट मुकाबलों की कहानी नहीं, बल्कि उन लोगों के प्रयास, सहयोग और उत्साह की कहानी है जिन्होंने इसे आगे बढ़ाया।</p>
              <p>इस आयोजन की शुरुआत कैसे हुई? इसे किसने आकार दिया? किन स्वयंसेवकों ने अपना योगदान दिया? और इस यात्रा में कौन-कौन सी यादें जुड़ीं? जानिए इसकी पूरी कहानी।</p>
            </>
          ) : (
            <p>From the first season to the twentieth, the Cricket Cup has its own story of beginnings, teamwork, organisers, volunteers and memorable matches. Explore the people, moments and milestones that shaped the tournament.</p>
          )}
          <div className="season-mark" aria-label={hi ? "सीज़न 01 से 20" : "Season 01 to 20"}><span>सीज़न / SEASON</span><strong>01 → 20</strong></div>
          <Link className="editorial-link" href={`/${locale}/cricket-cup`}>{hi ? "क्रिकेट कप की पूरी यात्रा देखें" : "Explore the Cricket Cup"} <ArrowRight size={17} /></Link>
        </div>
        <div className="cricket-feature__image">
          <Image src="/images/cricket-cup-feature.webp" alt={hi ? "वातेश्वरधाम क्रिकेट कप का वास्तविक टूर्नामेंट फोटो लंबित" : "Real Vateshwar Dham Cricket Cup tournament photograph pending"} fill sizes="(max-width: 767px) calc(100vw - 32px), 52vw" />
        </div>
      </div>
    </section>
  );
}

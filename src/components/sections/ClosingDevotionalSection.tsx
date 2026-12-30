import Link from "next/link";
import type { Locale } from "@/content/site";

export function ClosingDevotionalSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="closing-devotional">
      <div className="container">
        <h2>{hi ? "श्रीराम का स्मरण, हनुमत कृपा का वरण।" : "Come together in faith. Find your place in seva."}</h2>
        <p>{hi ? "आइए, श्रद्धा और सेवा के इस पावन भाव से जुड़ें।" : "Be part of the devotion, service and community of Vateshwar Dham."}</p>
        <Link className="closing-button" href={`/${locale}/sampark`}>{hi ? "धाम से जुड़ें" : "Connect with the Dham"}</Link>
      </div>
    </section>
  );
}

import Link from "next/link";
import type { Locale } from "@/content/site";

export function DetailPage({
  locale,
  eyebrow,
  title,
  intro,
  panels,
}: {
  locale: Locale;
  eyebrow: string;
  title: string;
  intro: string;
  panels: { title: string; copy: string }[];
}) {
  return (
    <>
      <header className="detail-hero">
        <div className="container">
          <p className="section-eyebrow">{eyebrow}</p>
          <h1 className="detail-title">{title}</h1>
          <p className="detail-intro">{intro}</p>
        </div>
      </header>
      <section className="section">
        <div className="container detail-grid">
          {panels.map((panel) => (
            <article className="detail-panel" key={panel.title}>
              <h2>{panel.title}</h2>
              <p>{panel.copy}</p>
            </article>
          ))}
        </div>
        <div className="container" style={{ marginTop: 32 }}>
          <Link className="button button-outline" href={`/${locale}/seva`}>
            {locale === "hi" ? "सेवा से जुड़ें" : "Get involved in seva"}
          </Link>
        </div>
      </section>
    </>
  );
}

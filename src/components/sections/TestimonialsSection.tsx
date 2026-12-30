import type { Locale } from "@/content/site";

export function TestimonialsSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  return (
    <section className="homepage-section testimonials-section" aria-labelledby="testimonials-title">
      <div className="container testimonial-editorial">
        <div>
          <p className="section-eyebrow">{hi ? "भक्त-वृन्द के अनुभव" : "VOICES OF THE CONGREGATION"}</p>
          <h2 id="testimonials-title" className="section-heading">{hi ? "श्रद्धा के अनुभव, अपनेपन की बातें।" : "Voices from our congregation"}</h2>
        </div>
        <blockquote>
          <span aria-hidden="true">“</span>
          {hi ? "सत्यापित श्रद्धालु अनुभव यहाँ शामिल किए जाएंगे।" : "Verified congregation experiences will be included here."}
        </blockquote>
      </div>
    </section>
  );
}

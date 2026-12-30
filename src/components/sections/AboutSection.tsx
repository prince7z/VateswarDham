"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/content/site";

export function AboutSection({ locale }: { locale: Locale }) {
  const reduceMotion = useReducedMotion();
  const base = `/${locale}`;
  const isHindi = locale === "hi";
  return (
    <section className="about-editorial" aria-labelledby="about-editorial-title">
      <div className="container about-editorial__grid">
        <motion.div
          className="framed-devotional"
          initial={false}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="framed-devotional__mat">
            <Image
              src="/images/temple/hanuman-lala-about-portrait.webp"
              alt={isHindi ? "हनुमान लला का वास्तविक पावन फोटो उपलब्ध होने पर यहाँ रखा जाएगा" : "A real devotional photograph of Hanuman Lala will be placed here"}
              fill
              sizes="(max-width: 768px) calc(100vw - 32px), (max-width: 1024px) 42vw, 500px"
            />
          </div>
        </motion.div>
        <motion.div
          className="about-editorial__copy"
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: reduceMotion ? 0 : 0.72, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="about-editorial__eyebrow"><span aria-hidden="true" />{isHindi ? "हमारी आस्था · हमारी परम्परा" : "Faith and tradition"}</p>
          <h2 id="about-editorial-title" className="about-editorial__title">
            {isHindi ? "श्रीराम-भक्ति से आलोकित, हनुमान लला का पावन धाम" : "A tradition guided by devotion"}
          </h2>
          {isHindi ? (
            <>
              <p>वातेश्वरधाम में श्रीराम का नाम हमारी भक्ति का आधार है और हनुमान लला का स्मरण हमें सेवा, समर्पण और विनम्रता का मार्ग दिखाता है।</p>
              <p>श्री हनुमान जी का जीवन हमें यह भाव सिखाता है कि सच्ची शक्ति अहंकार में नहीं, बल्कि प्रभु के प्रति अनन्य निष्ठा में है। इसी रामभक्ति और सेवाभाव से प्रेरित होकर यहाँ श्रद्धालु सामूहिक आराधना, पाठ, पूजन और विभिन्न आयोजनों से जुड़ते हैं।</p>
            </>
          ) : (
            <>
              <p>Vateshwar Dham brings together devotion to Shri Ram and reverence for Hanuman Lala. The ideal of Hanuman&apos;s selfless service remains at the heart of this community.</p>
              <p>Through prayer gatherings, sacred recitations, worship and community celebrations, the Dham provides a space for people to come together in faith.</p>
            </>
          )}
          {isHindi && (
            <aside className="about-scripture" aria-label="रामचरितमानस चौपाई">
              <motion.div
                className="about-scripture__rule"
                initial={false}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: reduceMotion ? 0 : 0.5, delay: reduceMotion ? 0 : 0.18 }}
                aria-hidden="true"
              />
              <div>
                <blockquote>मंगल भवन अमंगल हारी।<br />द्रवउ सो दसरथ अजिर-बिहारी॥</blockquote>
                <cite>श्रीरामचरितमानस · बालकाण्ड · चौपाई</cite>
              </div>
            </aside>
          )}
          {isHindi && (
            <Link className="about-editorial__link" href={`${base}/about`}>
              धाम की परम्परा जानें <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </motion.div>
      </div>
    </section>
  );
}

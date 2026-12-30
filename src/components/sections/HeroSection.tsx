"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { Locale } from "@/content/site";

export function HeroSection({ locale }: { locale: Locale }) {
  const reduceMotion = useReducedMotion();
  const base = `/${locale}`;

  return (
    <section className="hero-cinematic" aria-labelledby="home-hero-title">
      <div className="hero-cinematic__media" aria-hidden="true">
        <Image className="hero-cinematic__desktop" src="/images/temple/hero-vateshwar-landscape-desktop.webp" alt="" fill priority sizes="100vw" />
        <Image className="hero-cinematic__mobile" src="/images/temple/hero-vateshwar-landscape-mobile.webp" alt="" fill priority sizes="100vw" />
      </div>
      <div className="hero-cinematic__scrim" aria-hidden="true" />
      <div className="container hero-cinematic__inner">
        <div className="hero-cinematic__copy">
          <motion.p
            className="hero-cinematic__eyebrow"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.12 }}
          >
            {locale === "hi" ? "॥ जय श्रीराम ॥" : "॥ Shri Ramaya Namah ॥"}
          </motion.p>
          {locale === "hi" ? (
            <motion.h1
              id="home-hero-title"
              className="hero-cinematic__title"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.22 }}
            >
              राम नाम की छाँव,<br />हनुमत कृपा का धाम।
            </motion.h1>
          ) : (
            <motion.h1
              id="home-hero-title"
              className="hero-cinematic__title hero-cinematic__title--en"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.22 }}
            >
              Where Ram Bhakti<br />inspires every act of seva.
            </motion.h1>
          )}
          {locale === "hi" ? (
            <>
              <motion.p
                className="hero-cinematic__belief"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.42 }}
              >
                श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।
              </motion.p>
              <motion.p
                className="hero-cinematic__support"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.5 }}
              >
                पिपरिया की पावन धरा पर स्थित वातेश्वरधाम — जहाँ श्रीराम का स्मरण, हनुमान लला की आराधना और सेवा का भाव एक साथ प्रवाहित होते हैं।
              </motion.p>
            </>
          ) : (
            <motion.p
              className="hero-cinematic__support"
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.42 }}
            >
              A place devoted to Shri Ram, inspired by Hanuman Lala and brought together through service.
            </motion.p>
          )}
          <motion.div
            className="hero-cinematic__actions"
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : 0.62 }}
          >
            <Link className="hero-button hero-button--primary" href={`${base}/about`}>
              {locale === "hi" ? "धाम का परिचय" : "Discover the Dham"}
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link className="hero-button hero-button--secondary" href={`${base}/seva`}>
              {locale === "hi" ? "सेवा में सहभागी बनें" : "Be Part of Seva"}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

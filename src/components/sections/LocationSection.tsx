"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import type { Locale } from "@/content/site";

export function LocationSection({ locale }: { locale: Locale }) {
  const hi = locale === "hi";
  const [slide, setSlide] = useState<0 | 1>(0);
  const touchStart = useRef<number | null>(null);
  const mapUrl = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL;
  return (
    <section className="homepage-section location-section" aria-labelledby="location-title">
      <div className="container">
        <p className="section-eyebrow">{hi ? "हमारे धाम पधारें" : "VISIT THE DHAM"}</p>
        <h2 id="location-title" className="section-heading">{hi ? "धाम तक पहुँचें।" : "Find your way to Vateshwar Dham."}</h2>
        <p className="section-copy">{hi ? "पिपरिया, जबलपुर की पावन धरा पर स्थित वातेश्वरधाम में आपका स्वागत है। धाम तक पहुँचने के लिए नीचे दिया गया पता देखें और मानचित्र पर अपना मार्ग जानें।" : "We welcome you to Vateshwar Dham in Pipariya, Jabalpur. View the temple address, then open the map and plan your visit."}</p>
        <div
          className="location-slider"
          onTouchStart={(event) => { touchStart.current = event.changedTouches[0]?.clientX ?? null; }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const delta = (event.changedTouches[0]?.clientX ?? touchStart.current) - touchStart.current;
            if (Math.abs(delta) > 50) setSlide(delta < 0 ? 1 : 0);
            touchStart.current = null;
          }}
        >
          <div className="location-slider__track" style={{ transform: `translateX(-${slide * 100}%)` }}>
            <article className="location-slide location-slide--destination" aria-hidden={slide !== 0}>
              <div className="location-slide__image"><Image src="/images/location-destination-board.webp" alt={hi ? "वातेश्वरधाम प्रवेश या साइनबोर्ड का वास्तविक फोटो लंबित" : "Real Vateshwar Dham entrance or signboard photograph pending"} fill sizes="(max-width: 767px) calc(100vw - 32px), 58vw" /></div>
              <div className="location-slide__address">
                <strong>वातेश्वरधाम मंदिर — श्री हनुमान लला</strong>
                <address>पिपरिया, जबलपुर, मध्यप्रदेश<br />[पूरा सत्यापित पता]</address>
                <button type="button" className="map-button" disabled>{hi ? "दिशा-निर्देश प्राप्त करें" : "Get Directions"}</button>
                <p>{hi ? "मानचित्र देखने के लिए स्वाइप करें" : "Swipe to view map"}</p>
              </div>
            </article>
            <article className="location-slide location-slide--map" aria-hidden={slide !== 1}>
              {mapUrl ? (
                <iframe
                  src={slide === 1 ? mapUrl : undefined}
                  title={hi ? "वातेश्वरधाम का मानचित्र" : "Vateshwar Dham map"}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="map-placeholder">
                  <strong>{hi ? "मानचित्र यहाँ जोड़ा जाएगा" : "[Verified map embed will be added here]"}</strong>
                  <span>{hi ? "कोई अनुमानित पिन नहीं दिखाया गया है" : "No guessed pin or address is shown"}</span>
                </div>
              )}
            </article>
          </div>
          <div className="location-slider__controls">
            <button type="button" onClick={() => setSlide(0)} disabled={slide === 0} aria-label={hi ? "पते पर वापस जाएँ" : "Return to destination"}><ChevronLeft size={20} /></button>
            <span aria-live="polite">0{slide + 1} / 02</span>
            <button type="button" onClick={() => setSlide(1)} disabled={slide === 1} aria-label={hi ? "मानचित्र देखें" : "View map"}><ChevronRight size={20} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

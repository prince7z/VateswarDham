import { notFound } from "next/navigation";
import { DetailPage } from "@/components/pages/DetailPage";

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return <DetailPage locale={locale} eyebrow={hi ? "धाम परिचय" : "ABOUT THE DHAM"} title={hi ? "श्रीराम-भक्ति से आलोकित, हनुमान लला का पावन धाम" : "A spiritual home rooted in Ram Bhakti"} intro={hi ? "वातेश्वरधाम की आध्यात्मिक पहचान, राम भक्ति और हनुमान लला के सेवाभाव को जानिए।" : "Discover Vateshwar Dham's spiritual identity, Ram Bhakti and the ideal of Hanuman Lala's selfless service."} panels={[
    { title: hi ? "आध्यात्मिक पहचान" : "Spiritual identity", copy: hi ? "श्रीराम का स्मरण यहाँ श्रद्धा का आधार है। हनुमान लला की आराधना विनम्रता, साधना और सामूहिक सेवा को जीवित रखती है।" : "Remembrance of Shri Ram forms the foundation of faith. Reverence for Hanuman Lala nurtures humility, discipline and collective service." },
    { title: hi ? "मंदिर का इतिहास" : "Temple history", copy: hi ? "[स्थापना वर्ष] · [स्थापक का नाम] · [उत्पत्ति की कहानी] · [महत्वपूर्ण पड़ाव]" : "[Foundation year] · [Founder name] · [Origin story] · [Significant milestones]" },
    { title: hi ? "सांस्कृतिक स्मृतियाँ" : "Community memory", copy: hi ? "[मंदिर के वास्तविक फोटोग्राफ़ और स्वीकृत कथा यहाँ जोड़ें]" : "[Approved temple photographs and verified stories will appear here]" },
  ]} />;
}

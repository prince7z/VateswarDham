import { notFound } from "next/navigation";
import { DetailPage } from "@/components/pages/DetailPage";

export default async function SevaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return <DetailPage locale={locale} eyebrow={hi ? "सेवा-सहभागिता" : "SEVA"} title={hi ? "आइए, श्रद्धा को सेवा का रूप दें।" : "Every offering begins with devotion."} intro={hi ? "धाम की गतिविधियों में सहभागी बनने के लिए सत्यापित समय और संपर्क जानकारी यहाँ दी जाएगी।" : "Verified timings and participation contacts will be published here."} panels={[
    { title: hi ? "मंगलवार की सामूहिक आराधना" : "Tuesday Prayer Gathering", copy: hi ? "[सत्यापित समय] · हनुमान लला की आराधना, आरती और श्रीराम नाम स्मरण।" : "[Verified time] · Prayer, aarti and remembrance of Shri Ram." },
    { title: hi ? "अखण्ड रामायण पाठ" : "Akhand Ramayan", copy: hi ? "[सत्यापित तिथियाँ और समय] · पाठ, श्रवण और सेवा में सहभागिता।" : "[Verified dates and timings] · Participation through reading, listening and seva." },
    { title: hi ? "पूजन एवं अर्चना" : "Puja and Worship", copy: hi ? "[विशेष अवसरों के सत्यापित विवरण] · कोई भी मूल्य या राशि नहीं दी गई है।" : "[Verified observance details] · No payment or donation amount is published." },
  ]} />;
}

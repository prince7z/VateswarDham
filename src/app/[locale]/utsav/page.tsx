import { notFound } from "next/navigation";
import { DetailPage } from "@/components/pages/DetailPage";

export default async function UtsavPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return <DetailPage locale={locale} eyebrow={hi ? "पर्वोत्सव" : "CELEBRATIONS"} title={hi ? "भक्ति के रंग, उत्सव की उमंग।" : "Celebrating faith through the year."} intro={hi ? "वर्ष भर आने वाले पवित्र पर्व और सामूहिक आयोजन।" : "The Dham's sacred festivals and community celebrations through the year."} panels={[
    { title: "महाशिवरात्रि / Maha Shivratri", copy: hi ? "[सत्यापित तिथि और आयोजन विवरण]" : "[Verified date and event details]" },
    { title: "श्री हनुमान जन्मोत्सव / Hanuman Janmotsav", copy: hi ? "[सत्यापित तिथि और आयोजन विवरण]" : "[Verified date and event details]" },
    { title: "श्रीकृष्ण जन्माष्टमी / Krishna Janmashtami", copy: hi ? "[सत्यापित तिथि और आयोजन विवरण]" : "[Verified date and event details]" },
    { title: "नववर्ष उत्सव / New Year", copy: hi ? "[इस उत्सव का स्वरूप और तिथि मंदिर द्वारा पुष्ट होने तक अनिश्चित]" : "[The nature and date of this celebration remain unconfirmed]" },
  ]} />;
}

import { notFound } from "next/navigation";
import { DetailPage } from "@/components/pages/DetailPage";

export default async function VolunteersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return <DetailPage locale={locale} eyebrow={hi ? "सेवकगण" : "VOLUNTEERS"} title={hi ? "जो सेवा में जुटे हैं, वही इस धाम की शक्ति हैं।" : "The people behind the seva."} intro={hi ? "स्वीकृत नाम, दायित्व और सहमति प्राप्त चित्रों के साथ सेवकगण यहाँ प्रस्तुत किए जाएंगे।" : "Approved volunteers will appear here with their names, responsibilities and consented photographs."} panels={[
    { title: hi ? "[सेवक का नाम]" : "[Volunteer name]", copy: hi ? "[सेवा-दायित्व] · [संक्षिप्त परिचय] · [सहमति पुष्टि]" : "[Role] · [Short bio] · [Consent confirmed]" },
  ]} />;
}

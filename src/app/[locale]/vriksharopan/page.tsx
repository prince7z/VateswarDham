import { notFound } from "next/navigation";
import { DetailPage } from "@/components/pages/DetailPage";

export default async function VriksharopanPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "hi" && locale !== "en") notFound();
  const hi = locale === "hi";
  return <DetailPage locale={locale} eyebrow={hi ? "वृक्षारोपण अभियान" : "VRIKSHAROPAN CAMPAIGN"} title={hi ? "एक पौधा, आने वाली पीढ़ियों के नाम।" : "A greener future begins with one sapling."} intro={hi ? "वर्ष 2018 से प्रकृति-संरक्षण और युवा सहभागिता का यह अभियान पौधा लगाने के साथ उसकी देखभाल का संकल्प भी देता है।" : "Since 2018, this campaign has united environmental care with youth participation and the ongoing responsibility of nurturing saplings."} panels={[
    { title: hi ? "अभियान की यात्रा" : "Campaign journey", copy: hi ? "[2018 से सत्यापित वार्षिक पड़ाव यहाँ दिखाई देंगे]" : "[Verified annual milestones from 2018 onward]" },
    { title: hi ? "रोपण से पालन तक" : "From planting to nurturing", copy: hi ? "हर पीढ़ी की सहभागिता का उद्देश्य। कोई अनुमानित संख्या नहीं दिखाई गई है।" : "A shared role for every generation. No estimated totals are shown." },
    { title: hi ? "सहभागिता" : "How to participate", copy: hi ? "[धाम द्वारा सत्यापित संपर्क और भागीदारी प्रक्रिया]" : "[Participation process and contact details to be supplied by the Dham]" },
  ]} />;
}

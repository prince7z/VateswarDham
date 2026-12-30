export type Locale = "hi" | "en";

export type SiteLink = {
  href: string;
  label: string;
};

export type PageCopy = {
  locale: Locale;
  htmlLang: "hi" | "en";
  nav: SiteLink[];
  headerCta: string;
  hero: {
    eyebrow: string;
    title: string;
    copy: string;
    belief: string;
    primaryCta: string;
    secondaryCta: string;
  };
  sections: {
    aboutEyebrow: string;
    aboutTitle: string;
    aboutCopy: string[];
    sevaEyebrow: string;
    sevaTitle: string;
    sevaIntro: string;
    volunteerEyebrow: string;
    volunteerTitle: string;
    volunteerCopy: string;
    celebrationEyebrow: string;
    celebrationTitle: string;
    celebrationIntro: string;
    cricketEyebrow: string;
    cricketTitle: string;
    cricketCopy: string;
    vrikshEyebrow: string;
    vrikshTitle: string;
    vrikshCopy: string[];
    vrikshMission: string;
    testimonialEyebrow: string;
    testimonialTitle: string;
    testimonialIntro: string;
    newsEyebrow: string;
    newsTitle: string;
    newsIntro: string;
    locationEyebrow: string;
    locationTitle: string;
    locationCopy: string;
    closingTitle: string;
    closingCopy: string;
  };
  labels: {
    discover: string;
    allSeva: string;
    allVolunteers: string;
    allCelebrations: string;
    cricketJourney: string;
    livestream: string;
    campaign: string;
    allNews: string;
    directions: string;
    swipeMap: string;
    mapPlaceholder: string;
    comingSoon: string;
    connect: string;
    sampleContent: string;
  };
};

export const navigationByLocale: Record<Locale, SiteLink[]> = {
  hi: [
    { href: "/hi/about", label: "धाम परिचय" },
    { href: "/hi/seva", label: "सेवा-सहभागिता" },
    { href: "/hi/utsav", label: "पर्वोत्सव" },
    { href: "/hi/vriksharopan", label: "वृक्षारोपण अभियान" },
    { href: "/hi/volunteers", label: "सेवकगण" },
    { href: "/hi/cricket-cup", label: "क्रिकेट कप" },
    { href: "/hi/samachar", label: "समाचार एवं झाँकियाँ" },
  ],
  en: [
    { href: "/en/about", label: "About the Dham" },
    { href: "/en/seva", label: "Seva" },
    { href: "/en/utsav", label: "Celebrations" },
    { href: "/en/vriksharopan", label: "Plantation Campaign" },
    { href: "/en/volunteers", label: "Volunteers" },
    { href: "/en/cricket-cup", label: "Cricket Cup" },
    { href: "/en/samachar", label: "News & Gallery" },
  ],
};

export const hi: PageCopy = {
  locale: "hi",
  htmlLang: "hi",
  nav: navigationByLocale.hi,
  headerCta: "सेवा में सहभागी बनें",
  hero: {
    eyebrow: "॥ श्रीरामाय नमः ॥",
    title: "राम नाम की छाँव, हनुमत कृपा का धाम।",
    copy: "पिपरिया की पावन धरा पर स्थित वातेश्वरधाम — जहाँ श्रीराम का स्मरण, हनुमान लला की आराधना और सेवा का भाव एक साथ प्रवाहित होते हैं। यहाँ भक्ति केवल कहने का भाव नहीं, बल्कि मिलकर जीने वाली परम्परा है।",
    belief: "श्रीराम में श्रद्धा। हनुमान लला में भक्ति। सेवा में एकता।",
    primaryCta: "धाम का परिचय",
    secondaryCta: "सेवा में सहभागी बनें",
  },
  sections: {
    aboutEyebrow: "श्रद्धा, समर्पण और सद्भाव",
    aboutTitle: "श्रीराम-भक्ति से आलोकित, हनुमान लला का पावन धाम",
    aboutCopy: [
      "वातेश्वरधाम में श्रीराम का नाम हमारी भक्ति का आधार है और हनुमान लला का स्मरण हमें सेवा, समर्पण और विनम्रता का मार्ग दिखाता है।",
      "श्री हनुमान जी का जीवन हमें यह भाव सिखाता है कि सच्ची शक्ति अहंकार में नहीं, बल्कि प्रभु के प्रति अनन्य निष्ठा में है। इसी रामभक्ति और सेवाभाव से प्रेरित होकर यहाँ श्रद्धालु सामूहिक आराधना, पाठ, पूजन और विभिन्न आयोजनों से जुड़ते हैं।",
      "हमारा प्रयास है कि यह धाम श्रद्धा के साथ-साथ अपनत्व, संस्कृति और सामूहिक सद्भाव का भी केन्द्र बने।",
    ],
    sevaEyebrow: "सेवा ही साधना है",
    sevaTitle: "आइए, श्रद्धा को सेवा का रूप दें।",
    sevaIntro: "धाम की प्रत्येक गतिविधि में भक्तों का सहयोग और सहभागिता ही इसकी सामूहिक शक्ति है। आप अपनी श्रद्धा, समय और सामर्थ्य के अनुसार सेवा से जुड़ सकते हैं।",
    volunteerEyebrow: "सेवा-पथ के साथी",
    volunteerTitle: "जो सेवा में जुटे हैं, वही इस धाम की शक्ति हैं।",
    volunteerCopy: "किसी भी सामूहिक आयोजन के पीछे अनेक हाथों का सहयोग, समय और समर्पण होता है। धाम की व्यवस्थाओं और गतिविधियों में योगदान देने वाले हमारे सेवक इस सामूहिक प्रयास की महत्वपूर्ण कड़ी हैं।",
    celebrationEyebrow: "उत्सव एवं पर्व",
    celebrationTitle: "भक्ति के रंग, उत्सव की उमंग।",
    celebrationIntro: "वर्ष भर आने वाले पावन पर्व हमारी परम्पराओं, आराधना और सामूहिक उल्लास को एक साथ जोड़ते हैं। हर उत्सव अपने साथ एक नई स्मृति और नई ऊर्जा लेकर आता है।",
    cricketEyebrow: "हमारी सामूहिक यात्रा",
    cricketTitle: "मैदान से समुदाय तक — क्रिकेट कप के 20 सीज़न।",
    cricketCopy: "सीज़न 1 से सीज़न 20 तक की यह यात्रा केवल क्रिकेट मुकाबलों की कहानी नहीं, बल्कि उन लोगों के प्रयास, सहयोग और उत्साह की कहानी है जिन्होंने इसे आगे बढ़ाया। इस आयोजन की शुरुआत कैसे हुई? इसे किसने आकार दिया? किन स्वयंसेवकों ने अपना योगदान दिया? और इस यात्रा में कौन-कौन सी यादें जुड़ीं? जानिए इसकी पूरी कहानी।",
    vrikshEyebrow: "प्रकृति-संरक्षण का संकल्प",
    vrikshTitle: "एक पौधा, आने वाली पीढ़ियों के नाम।",
    vrikshCopy: [
      "वर्ष 2018 से चल रहा वातेश्वरधाम का वृक्षारोपण अभियान प्रकृति-संरक्षण और नई पीढ़ी की सहभागिता का संकल्प लेकर आगे बढ़ रहा है। हमारा उद्देश्य Gen Z और Gen Alpha सहित युवाओं को पौधारोपण, पौधों की देखभाल और पर्यावरण के प्रति उत्तरदायित्व से जोड़ना है।",
      "वृक्ष केवल छाया नहीं देते, वे आने वाली पीढ़ियों के लिए जीवन का आधार बनते हैं। हमारा प्रयास है कि पौधा लगाने के साथ-साथ उसकी देखभाल का भाव भी विकसित हो — ताकि आज का छोटा-सा संकल्प कल हरियाली बनकर फले।",
    ],
    vrikshMission: "रोपण से पालन तक — हर पीढ़ी की भागीदारी।",
    testimonialEyebrow: "भक्त-वृन्द के अनुभव",
    testimonialTitle: "श्रद्धा के अनुभव, अपनेपन की बातें।",
    testimonialIntro: "हर श्रद्धालु अपने साथ एक अनुभव लेकर आता है। किसी के लिए मंगलवार की आरती का विशेष महत्व है, तो किसी के लिए सामूहिक पाठ और सेवा से जुड़ना यादगार है।",
    newsEyebrow: "धाम समाचार एवं स्मृतियाँ",
    newsTitle: "धाम की गतिविधियाँ, आपके साथ।",
    newsIntro: "आयोजनों की जानकारी, पर्वों की झलकियाँ, विशेष समाचार और भक्ति से जुड़े वीडियो — धाम में होने वाली गतिविधियों से जुड़े रहें।",
    locationEyebrow: "हमारे धाम पधारें",
    locationTitle: "धाम तक पहुँचें।",
    locationCopy: "पिपरिया, जबलपुर की पावन धरा पर स्थित वातेश्वरधाम में आपका स्वागत है। धाम तक पहुँचने के लिए नीचे दिया गया पता देखें और मानचित्र पर अपना मार्ग जानें।",
    closingTitle: "श्रीराम का स्मरण, हनुमत कृपा का वरण।",
    closingCopy: "आइए, श्रद्धा और सेवा के इस पावन भाव से जुड़ें।",
  },
  labels: {
    discover: "जानिए धाम",
    allSeva: "सभी सेवा",
    allVolunteers: "सभी सेवकों से परिचय",
    allCelebrations: "सभी उत्सव देखें",
    cricketJourney: "क्रिकेट कप की यात्रा देखें",
    livestream: "लाइव मुकाबले देखें",
    campaign: "अभियान की यात्रा देखें",
    allNews: "सभी समाचार देखें",
    directions: "दिशा-निर्देश प्राप्त करें",
    swipeMap: "मानचित्र देखने के लिए स्वाइप करें",
    mapPlaceholder: "[Verified map embed will be added here]",
    comingSoon: "जानकारी शीघ्र उपलब्ध होगी",
    connect: "धाम से जुड़ें",
    sampleContent: "Sample content — अभी प्रकाशित नहीं है",
  },
};

export const en: PageCopy = {
  locale: "en",
  htmlLang: "en",
  nav: navigationByLocale.en,
  headerCta: "Be Part of Seva",
  hero: {
    eyebrow: "॥ Shri Ramaya Namah ॥",
    title: "Rooted in devotion. United in service.",
    copy: "At Vateshwar Dham in Pipariya, faith comes alive through prayer, worship and the spirit of community. Inspired by Shri Ram and devoted to Hanuman Lala, this is a place where people come together in reverence and service.",
    belief: "Faith in Shri Ram. Devotion to Hanuman Lala. Unity in Seva.",
    primaryCta: "Discover the Dham",
    secondaryCta: "Be Part of Seva",
  },
  sections: {
    aboutEyebrow: "FAITH, DEVOTION AND HARMONY",
    aboutTitle: "A tradition guided by devotion",
    aboutCopy: [
      "Vateshwar Dham brings together devotion to Shri Ram and reverence for Hanuman Lala. The ideal of Hanuman's selfless service remains at the heart of this community: strength with humility, devotion with discipline, and faith expressed through action.",
      "Through prayer gatherings, sacred recitations, worship and community celebrations, the Dham provides a space for people to come together in faith.",
    ],
    sevaEyebrow: "SEVA IS WORSHIP",
    sevaTitle: "Every offering begins with devotion.",
    sevaIntro: "There are many ways to be part of the Dham. Join a weekly prayer gathering, participate in the recitation of the Ramcharitmanas, or take part in worship and special observances.",
    volunteerEyebrow: "COMPANIONS ON THE PATH OF SEVA",
    volunteerTitle: "The people behind the seva.",
    volunteerCopy: "The Dham is sustained by people who offer their time, effort and care. Meet the volunteers who help bring its activities and gatherings together.",
    celebrationEyebrow: "FESTIVALS AND CELEBRATIONS",
    celebrationTitle: "Celebrating faith through the year.",
    celebrationIntro: "Our festivals bring people together through worship, tradition and shared celebration. Each occasion carries its own memories and meaning.",
    cricketEyebrow: "OUR SHARED JOURNEY",
    cricketTitle: "Twenty seasons. One community. Countless memories.",
    cricketCopy: "From the first season to the twentieth, the Cricket Cup has its own story of beginnings, teamwork, organisers, volunteers and memorable matches. Explore the people, moments and milestones that shaped the tournament.",
    vrikshEyebrow: "A COMMITMENT TO NATURE",
    vrikshTitle: "A greener future begins with one sapling.",
    vrikshCopy: [
      "Since 2018, Vateshwar Dham's Vriksharopan Abhiyan has encouraged environmental responsibility and the participation of younger generations. The campaign aims to engage Gen Z and Gen Alpha in planting trees, caring for saplings and taking an active role in protecting the environment.",
      "From planting to nurturing — every generation has a part to play.",
    ],
    vrikshMission: "From planting to nurturing — every generation has a part to play.",
    testimonialEyebrow: "VOICES OF THE CONGREGATION",
    testimonialTitle: "Voices from our congregation.",
    testimonialIntro: "Every visit holds a different meaning. Hear from the people whose faith, participation and memories make this community what it is.",
    newsEyebrow: "DHAM NEWS AND MEMORIES",
    newsTitle: "Stories, updates and moments from the Dham.",
    newsIntro: "Stay connected with announcements, festival photographs, community stories and videos from Vateshwar Dham.",
    locationEyebrow: "VISIT THE DHAM",
    locationTitle: "Find your way to Vateshwar Dham.",
    locationCopy: "We welcome you to Vateshwar Dham in Pipariya, Jabalpur. View the temple address, then swipe to open the map and plan your visit.",
    closingTitle: "Come together in faith. Find your place in seva.",
    closingCopy: "Join Vateshwar Dham's spirit of devotion and community.",
  },
  labels: {
    discover: "Discover",
    allSeva: "Explore Seva",
    allVolunteers: "Meet the Volunteers",
    allCelebrations: "Explore All Celebrations",
    cricketJourney: "Explore the Cricket Cup",
    livestream: "View Live Matches",
    campaign: "Explore the Campaign",
    allNews: "View All Updates",
    directions: "Get Directions",
    swipeMap: "Swipe to view map",
    mapPlaceholder: "[Verified map embed will be added here]",
    comingSoon: "Details coming soon",
    connect: "Connect with the Dham",
    sampleContent: "Sample content — not for publication",
  },
};

export function getPageCopy(locale: string): PageCopy {
  return locale === "en" ? en : hi;
}

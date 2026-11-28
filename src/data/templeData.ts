import footerPanoramaImg from '../assets/images/footer_sanctuary_panorama_1795869122114.jpg';
import gitaScriptureImg from '../assets/images/gita_scripture_lamp_1795201220801.webp';
import heroSanctuaryImg from '../assets/images/hero_temple_sanctuary_1795201220098.webp';
import kirtanSatsangImg from '../assets/images/kirtan_satsang_1795201220647.webp';
import prasadamAnnadaanImg from '../assets/images/prasadam_annadaan_1795201220424.webp';

export type Language = 'en' | 'mr';

export interface LocalizedText {
  en: string;
  mr: string;
}

export function t(value: LocalizedText, lang: Language): string {
  return value[lang];
}

export type PageId =
  | 'home'
  | 'about'
  | 'visit'
  | 'sunday'
  | 'philosophy'
  | 'media'
  | 'donate';

export interface PhilosophyTopic {
  id: string;
  number: string;
  question: LocalizedText;
  summary: LocalizedText;
  verseRef: string;
  sanskrit: string;
  transliteration: string;
  englishTranslation: string;
  marathiTranslation: string;
  explanation: LocalizedText[];
  practicalApplication: LocalizedText;
  nextTopicId: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: LocalizedText;
  imageCaption?: LocalizedText;
}

export interface GitaVerse {
  id: string;
  chapterVerse: string;
  theme: LocalizedText;
  sanskrit: string;
  transliteration: string;
  englishTranslation: string;
  marathiTranslation: string;
  reflection: LocalizedText;
}

export interface VaishnavaFestival {
  id: string;
  name: LocalizedText;
  season: LocalizedText;
  lunarTiming: LocalizedText;
  observance: LocalizedText;
  description: LocalizedText;
}

export interface MediaCollectionItem {
  id: string;
  category:
    | 'temple-gallery'
    | 'heritage'
    | 'kirtan'
    | 'festivals'
    | 'sunday-feast'
    | 'seva'
    | 'wisdom';
  categoryLabel: LocalizedText;
  format: 'photograph' | 'artwork' | 'kirtan-note';
  title: LocalizedText;
  caption: LocalizedText;
  image: string;
  width: number;
  height: number;
  imageAlt: LocalizedText;
  note: LocalizedText;
  isAuthenticPhoto?: boolean;
}

export const TEMPLE_INFO = {
  name: { en: 'ISKCON Kankavli', mr: 'इस्कॉन कणकवली' },
  fullTitle: {
    en: 'International Society for Krishna Consciousness — Kankavli Center',
    mr: 'आंतरराष्ट्रीय कृष्णभावनामृत संघ (ISKCON) — कणकवली केंद्र',
  },
  founder: {
    en: 'His Divine Grace A.C. Bhaktivedanta Swami Prabhupada',
    mr: 'कृष्णकृपामूर्ती श्री श्रीमद् ए. सी. भक्तिवेदांत स्वामी प्रभुपाद',
  },
  addressLine1: {
    en: 'Bandhkarwadi (Near School No. 2)',
    mr: 'बांधकरवाडी (शाळा क्र. २ जवळ)',
  },
  addressLine2: {
    en: 'Kankavli, Sindhudurg District',
    mr: 'कणकवली, जिल्हा सिंधुदुर्ग',
  },
  statePin: {
    en: 'Maharashtra 416602, India',
    mr: 'महाराष्ट्र ४१६६०२, भारत',
  },
  phoneDisplay: '+91 96656 41509',
  phoneShort: '96656 41509',
  phoneHref: 'tel:+919665641509',
  whatsappHref: 'https://wa.me/919665641509',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=ISKCON+Kankavli+Bandhkarwadi+Sindhudurg+416602',
  // TODO(content): Replace town-center fallback coordinates with exact Bandhkarwadi temple GPS pin once verified
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=73.685%2C16.248%2C73.725%2C16.282&layer=mapnik&marker=16.265%2C73.705',
  morningHours: {
    en: '6:00 AM – 9:00 AM',
    mr: 'सकाळी ६:०० – ९:००',
  },
  eveningHours: {
    en: '6:00 PM – 9:00 PM',
    mr: 'सायंकाळी ६:०० – ९:००',
  },
  // TODO(content): Confirm exact weekly Sunday Feast start and end timings with Bandhkarwadi temple desk
  sundayFeastTiming: null as LocalizedText | null,
  // TODO(content): Add verified official temple UPI ID (e.g. "iskconkankavli@...") to render instant UPI QR & copy flow
  upiId: null as string | null,
  // TODO(content): Add official temple email address once confirmed
  officialEmail: null as string | null,
  hoursDisclaimer: {
    en: 'General daily darshan hours. Timings may vary on Ekadashi, festivals, or weekly satsang evenings; call +91 96656 41509 to confirm.',
    mr: 'हे नेहमीचे दैनंदिन दर्शन वेळापत्रक आहे. एकादशी, उत्सव किंवा साप्ताहिक सत्संगाच्या दिवशी वेळ बदलू शकते; कृपया +91 96656 41509 वर संपर्क साधून खात्री करा.',
  },
  logoImage: '/assets/aistudio/image_4fc19936.png',
  logoWidth: 1024,
  logoHeight: 1024,
  prabhupadaImage: '/assets/aistudio/image_72a17597.webp',
  prabhupadaWidth: 710,
  prabhupadaHeight: 920,
  altarImage: '/assets/aistudio/image_46807067.webp',
  altarWidth: 551,
  altarHeight: 726,
  krishnaArtImage: '/assets/aistudio/image_210a6446.webp',
  krishnaArtWidth: 343,
  krishnaArtHeight: 583,
  gitaBookImage: '/assets/aistudio/image_9c753726.webp',
  gitaBookWidth: 415,
  gitaBookHeight: 739,
  images: {
    hero: heroSanctuaryImg,
    heroWidth: 1376,
    heroHeight: 768,
    kirtan: kirtanSatsangImg,
    kirtanWidth: 1200,
    kirtanHeight: 896,
    prasadam: prasadamAnnadaanImg,
    prasadamWidth: 1200,
    prasadamHeight: 896,
    scripture: gitaScriptureImg,
    scriptureWidth: 896,
    scriptureHeight: 1200,
    footerPanorama: footerPanoramaImg,
  },
};

export const PAGE_LABELS: Record<PageId, LocalizedText> = {
  home: { en: 'Home', mr: 'मुख्यपृष्ठ' },
  about: { en: 'About', mr: 'आमच्याविषयी' },
  visit: { en: 'Visit Us', mr: 'मंदिर दर्शन' },
  sunday: { en: 'Sunday Feast', mr: 'रविवार उत्सव' },
  philosophy: { en: 'Philosophy', mr: 'गीता ज्ञान' },
  media: { en: 'Media', mr: 'गॅलरी' },
  donate: { en: 'Donate', mr: 'सेवा' },
};

export const UI_COPY = {
  skipToContent: {
    en: 'Skip to content',
    mr: 'मुख्य मजकुरावर जा',
  },
  navAriaLabel: {
    en: 'Primary Temple Navigation',
    mr: 'मुख्य मंदिर नेव्हिगेशन',
  },
  mobileBar: {
    call: { en: 'Call', mr: 'कॉल करा' },
    whatsapp: { en: 'WhatsApp', mr: 'व्हॉट्सॲप' },
    directions: { en: 'Directions', mr: 'मार्ग' },
  },
  home: {
    tagline: {
      en: 'Come As You Are.',
      mr: 'जसे आहात तसे या.',
    },
    heroSubline: {
      en: 'Experience Peace. Discover Krishna.',
      mr: 'मनःशांती अनुभवा. श्रीकृष्णांना जाणून घ्या.',
    },
    heroBody: {
      en: 'A serene neighborhood sanctuary in Bandhkarwadi, Kankavli for morning and evening darshan, Hare Krishna kirtan, Bhagavad Gita study, and pure vegetarian prasadam.',
      mr: 'बांधकरवाडी, कणकवली येथील शांत मंदिर परिसरात दैनंदिन दर्शन, हरे कृष्ण कीर्तन, भगवद्गीता अभ्यास आणि शुद्ध शाकाहारी प्रसादाचा आनंद घ्या.',
    },
    ctaVisit: { en: 'Plan Your Visit', mr: 'भेटीचे नियोजन करा' },
    ctaEvents: { en: 'Upcoming Events', mr: 'आगामी उत्सव' },
    altarCaption: {
      en: 'Sri Sri Jagannath, Baladeva, Subhadra & Sri Sri Gaura Nitai — ISKCON Kankavli',
      mr: 'श्री श्री जगन्नाथ, बलदेव, सुभद्रा व श्री श्री गौर निताई — इस्कॉन कणकवली',
    },
    openNow: { en: 'Open for Darshan', mr: 'सध्या दर्शन सुरू आहे' },
    betweenSessions: { en: 'Sanctuary Hours', mr: 'दर्शन वेळा' },
    morningOpenNote: {
      en: 'Morning darshan open until 9:00 AM',
      mr: 'सकाळचे दर्शन ९:०० वाजेपर्यंत सुरू आहे',
    },
    eveningOpenNote: {
      en: 'Evening darshan open until 9:00 PM',
      mr: 'सायंकाळचे दर्शन ९:०० वाजेपर्यंत सुरू आहे',
    },
    nextMorningNote: {
      en: 'Next darshan at 6:00 AM',
      mr: 'पुढील दर्शन सकाळी ६:०० वाजता',
    },
    nextEveningNote: {
      en: 'Next darshan at 6:00 PM',
      mr: 'पुढील दर्शन सायंकाळी ६:०० वाजता',
    },
    morningLabel: { en: 'Morning Darshan', mr: 'सकाळचे दर्शन' },
    eveningLabel: { en: 'Evening Darshan', mr: 'सायंकाळचे दर्शन' },
    morningSub: {
      en: 'Quiet prayer & altar darshan',
      mr: 'शांत प्रार्थना व मंगल दर्शन',
    },
    eveningSub: {
      en: 'Evening arati & kirtan',
      mr: 'सायंकाळची आरती व कीर्तन',
    },
    visitGuideBtn: { en: 'Visit Guide', mr: 'भेट मार्गदर्शक' },
    festivalsEyebrow: { en: 'Events & Festivals', mr: 'सण व उत्सव' },
    festivalsTitle: {
      en: 'Sacred Vaishnava Gatherings',
      mr: 'वार्षिक वैष्णव उत्सव आणि सत्संग',
    },
    festivalsNote: {
      en: 'Call ahead for local festival schedules prior to each lunar date.',
      mr: 'प्रत्येक तिथीपूर्वी स्थानिक कार्यक्रमाची वेळ जाणून घेण्यासाठी कृपया फोन करा.',
    },
    sundayFeastCta: {
      en: 'Explore Weekly Gatherings & Volunteer',
      mr: 'साप्ताहिक सत्संग व सेवा पहा',
    },
    sevaEyebrow: { en: 'Seva & Offerings', mr: 'सेवा आणि समर्पण' },
    sevaTitle: {
      en: 'Support Daily Arati, Prasadam & Gita Outreach',
      mr: 'दैनिक आरती, प्रसाद व गीता प्रसारात सहभागी व्हा',
    },
    sevaBody: {
      en: 'Offer toward Sunday prasadam, temple flowers and lamps, or Bhagavad Gita distribution. Contributions are coordinated transparently with the Bandhkarwadi temple desk.',
      mr: 'रविवारचा महाप्रसाद, मंदिरातील फुले-दीप सेवा किंवा श्रीमद्भगवद्गीता वितरणासाठी आपले योगदान बांधकरवाडी मंदिर कार्यालयामार्फत पारदर्शकपणे स्वीकारले जाते.',
    },
    sevaCta: { en: 'Explore Seva & Donate', mr: 'सेवा आणि देणगी पहा' },
    gitaEyebrow: { en: 'Bhagavad Gita Wisdom', mr: 'श्रीमद्भगवद्गीता चिंतन' },
    explorePhilosophy: { en: 'Open Knowledge Centre', mr: 'ज्ञान केंद्र पहा' },
    galleryEyebrow: { en: 'Gallery', mr: 'भक्ती गॅलरी' },
    galleryTitle: {
      en: 'Darshan, Lineage & Sanctuary Life',
      mr: 'दर्शन, परंपरा आणि मंदिर जीवन',
    },
    openFullGallery: { en: 'Open Full Gallery', mr: 'पूर्ण गॅलरी पहा' },
    guideEyebrow: { en: 'First-Time Visitor Guide', mr: 'प्रथम येणाऱ्यांसाठी मार्गदर्शक' },
    guideTitle: {
      en: 'Simple Etiquette for a Peaceful Visit',
      mr: 'शांत दर्शनासाठी साधे नियम व मार्गदर्शन',
    },
    guideSubtitle: {
      en: 'No prior registration or special attire is required—every guest is welcomed like family.',
      mr: 'कोणत्याही पूर्वनोंदणीची किंवा विशेष वेशभूषेची गरज नाही—प्रत्येक पाहुण्याचे कुटुंबाप्रमाणे स्वागत आहे.',
    },
    visitEyebrow: { en: 'Visit & Contact', mr: 'भेट आणि संपर्क' },
    visitTitle: {
      en: 'Find Us in Bandhkarwadi, Sindhudurg',
      mr: 'बांधकरवाडी, कणकवली येथे भेट द्या',
    },
    openMaps: { en: 'Open in Google Maps', mr: 'गुगल मॅप्सवर पहा' },
    travelGuideCta: {
      en: 'Full Directions & FAQs',
      mr: 'संपूर्ण मार्ग व प्रश्नोत्तरे',
    },
    lineageEyebrow: { en: 'Founder-Acharya', mr: 'संस्थापकाचार्य' },
    ourStoryBtn: { en: 'Our Story & Lineage', mr: 'आमचा इतिहास व परंपरा' },
    closingQuote: {
      en: '“May your visit bring stillness to the mind and warmth to the heart.”',
      mr: '“तुमची मंदिर भेट मनाला शांती आणि हृदयाला आनंद देवो.”',
    },
  },
};

export const ABOUT_SECTIONS: {
  id: string;
  title: LocalizedText;
  paragraphs: LocalizedText[];
}[] = [
  {
    id: 'what-is-iskcon',
    title: { en: 'What is ISKCON?', mr: 'इस्कॉन (ISKCON) म्हणजे काय?' },
    paragraphs: [
      {
        en: 'The International Society for Krishna Consciousness (ISKCON), widely known as the Hare Krishna movement, is a global spiritual community dedicated to practicing and sharing bhakti-yoga—the yoga of loving devotion to Lord Sri Krishna.',
        mr: 'आंतरराष्ट्रीय कृष्णभावनामृत संघ (ISKCON), ज्याला हरे कृष्ण चळवळ म्हणूनही ओळखले जाते, ही भगवान श्रीकृष्णांच्या प्रेममय भक्तीचा (भक्तियोग) सराव व प्रसार करणारी एक जागतिक आध्यात्मिक संस्था आहे.',
      },
      {
        en: 'ISKCON centers welcome people from every background to study authentic Vedic texts, sing the Hare Krishna Maha-mantra together in kirtan, honor pure vegetarian prasadam, and cultivate inner stillness amidst everyday responsibilities.',
        mr: 'सर्व स्तरांतील लोकांचे येथे स्वागत केले जाते—जिथे प्रामाणिक वैदिक ग्रंथांचा अभ्यास, सामूहिक हरे कृष्ण महामंत्र कीर्तन, शुद्ध शाकाहारी प्रसाद आणि दैनंदिन जीवनात मानसिक शांतता अनुभवता येते.',
      },
    ],
  },
  {
    id: 'history-of-iskcon',
    title: { en: 'History of ISKCON', mr: 'इस्कॉनचा इतिहास' },
    paragraphs: [
      {
        en: 'ISKCON was founded in July 1966 in New York City by His Divine Grace A.C. Bhaktivedanta Swami Prabhupada at the age of seventy, after he journeyed across the ocean from India carrying translations of the Srimad Bhagavatam and a lifelong dedication to his spiritual master’s instruction.',
        mr: 'जुलै १९६६ मध्ये न्यूयॉर्क शहरात वयाच्या सत्तराव्या वर्षी कृष्णकृपामूर्ती श्री श्रीमद् ए. सी. भक्तिवेदांत स्वामी प्रभुपाद यांनी इस्कॉनची स्थापना केली. श्रीमद्भागवताचे अनुवाद आणि आपल्या गुरूंची आज्ञा घेऊन ते भारतातून परदेशात गेले होते.',
      },
      {
        en: 'Over the following eleven years, Srila Prabhupada circled the globe fourteen times, establishing more than a hundred temples, rural communities, and publishing trusts so that timeless spiritual wisdom could be studied in everyday languages worldwide.',
        mr: 'पुढील अकरा वर्षांत श्रील प्रभुपादांनी चौदा वेळा जगभराचा प्रवास केला आणि शंभराहून अधिक मंदिरे, ग्रामीण प्रकल्प आणि ग्रंथ प्रकाशन केंद्रे स्थापन केली, जेणेकरून सर्वसामान्यांना आपल्या भाषेत वैदिक ज्ञान वाचता यावे.',
      },
    ],
  },
  {
    id: 'srila-prabhupada',
    title: {
      en: 'Life & Teachings of Srila Prabhupada',
      mr: 'श्रील प्रभुपादांचे जीवन आणि शिकवण',
    },
    paragraphs: [
      {
        en: 'Born Abhay Charan De in Calcutta in 1896, Srila Prabhupada met his spiritual master, Srila Bhaktisiddhanta Sarasvati Thakura, in 1922 and devoted his life to presenting Vedic philosophy clearly and without dilution.',
        mr: '१८९६ मध्ये कलकत्ता येथे अभय चरण डे म्हणून जन्मलेल्या श्रील प्रभुपादांची १९२२ मध्ये त्यांचे गुरू श्रील भक्तिसिद्धांत सरस्वती ठाकूर यांच्याशी भेट झाली आणि त्यांनी आपले संपूर्ण जीवन वैदिक तत्त्वज्ञानाच्या शुद्ध प्रसारासाठी समर्पित केले.',
      },
      {
        en: 'His landmark works—including Bhagavad Gita As It Is, Srimad Bhagavatam, and Sri Chaitanya-charitamrita—combine scholarly faithfulness to ancient Sanskrit commentaries with practical warmth for modern seekers.',
        mr: 'त्यांनी लिहिलेले भगवद्गीता जशी आहे तशी, श्रीमद्भागवत आणि श्रीचैतन्य चरितामृत हे ग्रंथ प्राचीन संस्कृत भाष्यांचे अचूक सार आधुनिक वाचकांपर्यंत सहजपणे पोहोचवतात.',
      },
    ],
  },
  {
    id: 'gaudiya-vaishnava',
    title: {
      en: 'The Gaudiya Vaishnava Tradition',
      mr: 'गौडीय वैष्णव परंपरा',
    },
    paragraphs: [
      {
        en: 'ISKCON belongs to the Brahma-Madhva-Gaudiya Vaishnava sampradaya, an unbroken disciplic lineage rooted in the teachings of Lord Krishna and revitalized five hundred years ago by Sri Chaitanya Mahaprabhu.',
        mr: 'इस्कॉन ही ब्रह्म-मध्व-गौडीय वैष्णव संप्रदायाचा भाग आहे—भगवान श्रीकृष्णांपासून सुरू झालेली ही अखंड गुरुपरंपरा पाचशे वर्षांपूर्वी श्रीचैतन्य महाप्रभूंनी पुनरुज्जीवित केली.',
      },
      {
        en: 'Sri Chaitanya Mahaprabhu taught that in this present age, heartfelt congregational chanting of God’s holy names—Sankirtan—is the simplest, most joyful way to awaken compassion, humility, and spiritual clarity.',
        mr: 'श्रीचैतन्य महाप्रभूंनी शिकवले की या कलियुगात भगवंतांच्या पवित्र नामांचे सामूहिक संकीर्तन हा करुणा, नम्रता आणि आध्यात्मिक स्पष्टता जागवण्याचा सर्वात सोपा व आनंददायी मार्ग आहे.',
      },
    ],
  },
  {
    id: 'kankavli-mission',
    title: {
      en: 'ISKCON Kankavli’s Mission & Community',
      mr: 'इस्कॉन कणकवलीचे कार्य आणि समुदाय',
    },
    paragraphs: [
      {
        en: 'Nestled in Bandhkarwadi (near School No. 2) in Kankavli, Sindhudurg, our center serves Sri Sri Jagannath, Baladeva, Subhadra and Sri Sri Gaura Nitai as a serene neighborhood doorway into Krishna consciousness for Konkan residents, students, families, and travelers.',
        mr: 'कणकवलीतील बांधकरवाडी (शाळा क्र. २ जवळ) येथील या केंद्रात श्री श्री जगन्नाथ, बलदेव, सुभद्रा व श्री श्री गौर निताई यांची सेवा केली जाते. कोकणातील नागरिक, विद्यार्थी, कुटुंबे आणि प्रवाशांसाठी हे भक्तीचे शांत प्रवेशद्वार आहे.',
      },
      {
        en: 'Regular life at the center revolves around morning and evening darshan, Hare Krishna Maha-mantra kirtan, Bhagavad Gita and Srimad Bhagavatam readings, weekly congregational satsangs, vegetarian hospitality, and annual Vaishnava festival observances.',
        mr: 'सकाळ-संध्याकाळचे दर्शन, महामंत्र कीर्तन, भगवद्गीता व भागवत वाचन, साप्ताहिक सत्संग, सात्त्विक प्रसाद सेवा आणि वार्षिक वैष्णव सण हे येथील दैनंदिन आध्यात्मिक जीवनाचे मुख्य आधार आहेत.',
      },
    ],
  },
];

export const VISIT_FAQS: { q: LocalizedText; a: LocalizedText }[] = [
  {
    q: {
      en: 'Do I need prior registration or permission to visit ISKCON Kankavli?',
      mr: 'इस्कॉन कणकवलीला भेट देण्यासाठी पूर्वनोंदणीची गरज आहे का?',
    },
    a: {
      en: 'No. Daily morning (6:00 AM – 9:00 AM) and evening (6:00 PM – 9:00 PM) darshan sessions are open to everyone. Tourists, students, and families are welcome to arrive comfortably as guests, or call +91 96656 41509 for guidance.',
      mr: 'नाही. सकाळी ६:०० ते ९:०० आणि सायंकाळी ६:०० ते ९:०० ही दैनंदिन दर्शनाची वेळ सर्वांसाठी खुली आहे. पर्यटक, विद्यार्थी आणि कुटुंबे थेट येऊ शकतात किंवा +91 96656 41509 वर संपर्क साधू शकतात.',
    },
  },
  {
    q: {
      en: 'What should I wear when visiting the sanctuary?',
      mr: 'मंदिरात येताना कोणती वेशभूषा असावी?',
    },
    a: {
      en: 'Clean, modest, and comfortable attire—traditional Indian clothing or neat casual wear covering shoulders and knees—is appreciated inside the prayer hall.',
      mr: 'स्वच्छ, साधी आणि सभ्य वेशभूषा—पारंपारिक भारतीय कपडे किंवा खांदे व गुडघे झाकतील असे नीटनेटके कपडे—प्रार्थना सभागृहात अपेक्षित आहेत.',
    },
  },
  {
    q: {
      en: 'What should I do if I have never attended an arati or kirtan before?',
      mr: 'मी यापूर्वी कधी आरती किंवा कीर्तनाला आलो नसेन तर काय करावे?',
    },
    a: {
      en: 'Simply remove your footwear neatly at the designated entrance area, step in quietly, and sit or stand wherever comfortable. You may observe silently or sing along gently at your own pace.',
      mr: 'प्रवेशद्वाराजवळील नेमलेल्या जागी चपला-बूट व्यवस्थित काढून शांतपणे आत यावे आणि सोयीस्कर जागी बसावे किंवा उभे राहावे. तुम्ही शांतपणे दर्शन घेऊ शकता किंवा सोबत नामस्मरण करू शकता.',
    },
  },
  {
    q: {
      en: 'Are photographs allowed inside the prayer hall?',
      mr: 'प्रार्थना सभागृहात छायाचित्रण (फोटो) काढता येतात का?',
    },
    a: {
      en: 'Please place mobile phones on silent mode and refrain from flash photography or disruptive filming during arati and meditation. Always check with local volunteers before photographing altar areas.',
      mr: 'कृपया मोबाईल सायलेंट मोडवर ठेवा आणि आरती किंवा ध्यानाच्या वेळी फ्लॅश किंवा व्हिडिओ चित्रण टाळावे. गाभाऱ्याचा फोटो काढण्यापूर्वी स्थानिक स्वयंसेवकांची परवानगी घ्यावी.',
    },
  },
];

export const SUNDAY_TIMELINE: {
  step: string;
  title: LocalizedText;
  detail: LocalizedText;
}[] = [
  {
    step: '01',
    title: { en: 'Warm Guest Welcome', mr: 'आत्मीय स्वागत' },
    detail: {
      en: 'First-time guests, travelers, and local families arrive calmly, remove footwear at the entrance, and settle into the prayer hall without any formality.',
      mr: 'प्रथमच येणारे पाहुणे, प्रवासी आणि स्थानिक कुटुंबे कोणत्याही औपचारिकतेशिवाय शांतपणे सभागृहात येऊन स्थानापन्न होतात.',
    },
  },
  {
    step: '02',
    title: {
      en: 'Mantra Meditation & Sankirtan',
      mr: 'मंत्र ध्यान व सामूहिक संकीर्तन',
    },
    detail: {
      en: 'Congregational chanting of the Hare Krishna Maha-mantra accompanied by harmonium, mridanga, and brass karatalas—accessible for newcomers to sing along or listen peacefully.',
      mr: 'हार्मोनियम, मृदंग आणि करतालांच्या तालावर हरे कृष्ण महामंत्राचे सामूहिक गायन—नवीन पाहुणे देखील सहज सहभागी होऊ शकतात.',
    },
  },
  {
    step: '03',
    title: { en: 'Evening Arati', mr: 'सायंकाळची आरती' },
    detail: {
      en: 'Traditional offering of lamp, incense, and fresh flowers accompanied by heartfelt Vaishnava prayers before Sri Sri Gaura Nitai and Jagannath.',
      mr: 'श्री श्री गौर निताई आणि श्री श्री जगन्नाथ यांच्या चरणी दीप, धूप आणि ताज्या फुलांची पारंपारिक आरती वैष्णव प्रार्थनेसह संपन्न होते.',
    },
  },
  {
    step: '04',
    title: { en: 'Bhagavad Gita Discussion', mr: 'भगवद्गीता प्रवचन व चर्चा' },
    detail: {
      en: 'Practical reflection on verses from Bhagavad Gita and Srimad Bhagavatam—exploring inner steadiness, duty, and devotion in everyday life.',
      mr: 'श्रीमद्भगवद्गीता व श्रीमद्भागवतातील श्लोकांवर दैनंदिन जीवनाशी सुसंगत सोपे व व्यावहारिक मार्गदर्शन.',
    },
  },
  {
    step: '05',
    title: { en: 'Prasadam Fellowship', mr: 'महाप्रसाद वितरण' },
    detail: {
      en: 'Sanctified pure vegetarian food offered first in devotion to Lord Krishna is served warmly among attendees as a gesture of community hospitality.',
      mr: 'भगवान श्रीकृष्णांना प्रथम अर्पण केलेला शुद्ध शाकाहारी प्रसाद सर्व उपस्थितांना स्नेहाने वाढला जातो.',
    },
  },
];

// TODO(content): Add exact yearly Gregorian calendar dates for each upcoming festival
export const FESTIVALS_CALENDAR: VaishnavaFestival[] = [
  {
    id: 'janmashtami',
    name: { en: 'Sri Krishna Janmashtami', mr: 'श्रीकृष्ण जन्माष्टमी' },
    season: { en: 'Shravana (Aug – Sep)', mr: 'श्रावण (ऑगस्ट – सप्टेंबर)' },
    lunarTiming: { en: 'Shravana Krishna Ashtami', mr: 'श्रावण कृष्ण अष्टमी' },
    observance: {
      en: 'Kirtan, Special Pooja & Fasting',
      mr: 'कीर्तन, अभिषेक व उपवास',
    },
    description: {
      en: 'Celebrating the divine appearance of Lord Sri Krishna with devotional bhajans, special altar offerings, and spiritual discourses.',
      mr: 'भक्तिमय भजन, विशेष अभिषेक, फुलांची सजावट आणि कथा-प्रवचनासह भगवान श्रीकृष्णांचा जन्मोत्सव साजरा केला जातो.',
    },
  },
  {
    id: 'radhashtami',
    name: { en: 'Sri Radhashtami', mr: 'श्री राधाष्टमी' },
    season: { en: 'Bhadrapada (Sep)', mr: 'भाद्रपद (सप्टेंबर)' },
    lunarTiming: { en: 'Bhadrapada Shukla Ashtami', mr: 'भाद्रपद शुक्ल अष्टमी' },
    observance: {
      en: 'Morning Prayers & Kirtan',
      mr: 'सकाळची प्रार्थना व कीर्तन',
    },
    description: {
      en: 'Honoring the appearance day of Srimati Radharani with devotional songs, floral offerings, and scriptural remembrance.',
      mr: 'श्रीमती राधाराणींच्या प्राकट्य दिनानिमित्त भक्तिगीते, पुष्प अर्पण आणि कीर्तनाचे आयोजन केले जाते.',
    },
  },
  {
    id: 'gaura-purnima',
    name: { en: 'Sri Gaura Purnima', mr: 'श्री गौर पौर्णिमा' },
    season: { en: 'Phalguna (Feb – Mar)', mr: 'फाल्गुन (फेब्रुवारी – मार्च)' },
    lunarTiming: { en: 'Phalguna Shukla Purnima', mr: 'फाल्गुन शुक्ल पौर्णिमा' },
    observance: {
      en: 'Sankirtan & Moonrise Observance',
      mr: 'संकीर्तन व चंद्रोदय उत्सव',
    },
    description: {
      en: 'Commemorating the appearance of Sri Chaitanya Mahaprabhu, pioneer of congregational Hare Krishna Sankirtan.',
      mr: 'हरे कृष्ण संकीर्तनाचे प्रणेते श्रीचैतन्य महाप्रभू यांचा प्राकट्य महोत्सव भक्तिभावाने साजरा केला जातो.',
    },
  },
  {
    id: 'gita-jayanti',
    name: { en: 'Bhagavad Gita Jayanti', mr: 'भगवद्गीता जयंती' },
    season: { en: 'Margashirsha (Nov – Dec)', mr: 'मार्गशीर्ष (नोव्हेंबर – डिसेंबर)' },
    lunarTiming: { en: 'Mokshada Ekadashi', mr: 'मोक्षदा एकादशी' },
    observance: {
      en: 'Gita Recitation & Study',
      mr: 'गीता पठण व स्वाध्याय',
    },
    description: {
      en: 'Honoring the speaking of the Bhagavad Gita by Lord Krishna through sacred verse recitation and philosophical study.',
      mr: 'भगवान श्रीकृष्णांनी अर्जुनाला दिलेल्या गीता उपदेशाच्या स्मरणार्थ पवित्र श्लोक पठण व अध्ययन केले जाते.',
    },
  },
];

export const PHILOSOPHY_TOPICS: PhilosophyTopic[] = [
  {
    id: 'who-is-krishna',
    number: '01',
    question: { en: 'Who is Krishna?', mr: 'श्रीकृष्ण कोण आहेत?' },
    summary: {
      en: 'The all-attractive Supreme Personality of Godhead, source of all existence, and loving well-wisher of every living being.',
      mr: 'सर्व जीवांचे परम हितचिंतक, संपूर्ण सृष्टीचे मूळ स्रोत आणि सर्वाकर्षक पूर्ण पुरुषोत्तम परमेश्वर.',
    },
    verseRef: 'Bhagavad Gita 10.8',
    sanskrit:
      'अहं सर्वस्य प्रभवो मत्तः सर्वं प्रवर्तते ।\nइति मत्वा भजन्ते मां बुधा भावसमन्विताः ॥',
    transliteration:
      'ahaṁ sarvasya prabhavo mattaḥ sarvaṁ pravartate\niti matvā bhajante māṁ budhā bhāva-samanvitāḥ',
    englishTranslation:
      'I am the source of all spiritual and material worlds. Everything emanates from Me. The wise who perfectly know this engage in My devotional service and worship Me with all their hearts.',
    marathiTranslation:
      'मी सर्व आध्यात्मिक व भौतिक जगाचा मूळ स्रोत आहे; सर्व काही माझ्यापासूनच प्रवृत्त होते. हे पूर्णपणे जाणणारे बुद्धिमान भक्त अत्यंत भक्तीभावाने माझे भजन करतात.',
    explanation: [
      {
        en: 'In Sanskrit, the name Krishna means “the all-attractive One.” Rather than an abstract force or merely a historical king, Krishna is understood in Vedic wisdom as the Supreme Personality of Godhead—possessing boundless wisdom, beauty, strength, and compassion.',
        mr: 'संस्कृतमध्ये ‘कृष्ण’ या शब्दाचा अर्थ ‘सर्वांना आकर्षित करणारा’ असा होतो. वैदिक ज्ञानानुसार श्रीकृष्ण ही केवळ निराकार शक्ती नसून, अमर्याद ज्ञान, सौंदर्य, सामर्थ्य आणि करुणा यांनी युक्त असे पूर्ण पुरुषोत्तम परमेश्वर आहेत.',
      },
      {
        en: 'Over five thousand years ago at Kurukshetra, Krishna spoke the Bhagavad Gita to His friend Arjuna, revealing not only cosmic truth but also His personal closeness to every sincere heart.',
        mr: 'पाच हजार वर्षांपूर्वी कुरुक्षेत्रावर श्रीकृष्णांनी आपला सखा अर्जुनाला भगवद्गीता सांगितली—ज्यात त्यांनी विश्वसत्यासोबतच प्रत्येक प्रामाणिक भक्ताशी असलेले आपले जिव्हाळ्याचे नाते प्रकट केले.',
      },
    ],
    practicalApplication: {
      en: 'Remember that life is not an accidental collision of matter—you are known, cared for, and personally guided when you turn toward Krishna with sincerity.',
      mr: 'जीवन हा केवळ योगायोग नाही; तुम्ही प्रामाणिक अंतःकरणाने भगवंतांकडे वळल्यास ते सदैव तुमची काळजी घेतात आणि मार्गदर्शन करतात.',
    },
    nextTopicId: 'what-is-soul',
    image: '/assets/aistudio/image_210a6446.webp',
    imageWidth: 343,
    imageHeight: 583,
    imageAlt: {
      en: 'Devotional artwork of young Sri Krishna with peacock feather and tilak',
      mr: 'मोरपंख आणि वैष्णव तिलक धारण केलेल्या बाल श्रीकृष्णाचे भक्तिमय चित्र',
    },
    imageCaption: {
      en: 'Sri Krishna — The All-Attractive Supreme Personality of Godhead',
      mr: 'श्रीकृष्ण — सर्वाकर्षक पूर्ण पुरुषोत्तम परमेश्वर',
    },
  },
  {
    id: 'what-is-soul',
    number: '02',
    question: { en: 'What is the Soul (Atma)?', mr: 'आत्मा म्हणजे काय?' },
    summary: {
      en: 'Your eternal conscious identity beyond the changing physical body and restless mind.',
      mr: 'बदलणाऱ्या भौतिक शरीरापलीकडील आपली शाश्वत, चेतन ओळख.',
    },
    verseRef: 'Bhagavad Gita 2.20',
    sanskrit:
      'न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः ।\nअजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे ॥',
    transliteration:
      'na jāyate mriyate vā kadācin nāyaṁ bhūtvā bhavitā vā na bhūyaḥ\najo nityaḥ śāśvato ’yaṁ purāṇo na hanyate hanyamāne śarīre',
    englishTranslation:
      'For the soul there is neither birth nor death at any time. He has not come into being, does not come into being, and will not come into being. He is unborn, eternal, ever-existing, and primeval; he is not slain when the body is slain.',
    marathiTranslation:
      'आत्मा कधीही जन्माला येत नाही किंवा मरत नाही. तो अजन्मा, नित्य, शाश्वत आणि सनातन आहे; शरीराचा नाश झाला तरी आत्म्याचा नाश होत नाही.',
    explanation: [
      {
        en: 'The Bhagavad Gita opens its philosophical teaching by distinguishing between the temporary physical body and the conscious observer within. Just as a person moves from childhood to youth to old age while remaining the same conscious individual, the soul transcends bodily change.',
        mr: 'भगवद्गीतेच्या उपदेशाची सुरुवात शरीर आणि आत्मा यांच्यातील फरक स्पष्ट करून होते. ज्याप्रमाणे बालपण, तारुण्य आणि वृद्धावस्था बदलत असूनही आतली जाणीव एकच राहते, त्याचप्रमाणे आत्मा शाश्वत असतो.',
      },
      {
        en: 'By nature, the soul (atma) is sat-cit-ananda—eternal, full of awareness, and naturally joyful. Recognizing this fosters deep dignity and kindness toward every living being.',
        mr: 'आत्मा स्वभावतः सत्-चित्-आनंद म्हणजेच नित्य, ज्ञानमय आणि आनंदमय आहे. या सत्याची जाणीव आपल्यात सर्व प्राणिमात्रांविषयी आदर व करुणा निर्माण करते.',
      },
    ],
    practicalApplication: {
      en: 'Measure your worth by inner character and spiritual awareness rather than temporary external status, age, or praise.',
      mr: 'बाह्य पद, वय किंवा स्तुतीपेक्षा स्वतःचे मूल्य आंतरिक चारित्र्य आणि आध्यात्मिक जाणीवेवर मोजा.',
    },
    nextTopicId: 'what-is-karma',
  },
  {
    id: 'what-is-karma',
    number: '03',
    question: { en: 'What is Karma?', mr: 'कर्म म्हणजे काय?' },
    summary: {
      en: 'The natural moral law of action and consequence—and how selfless intention transforms work into freedom.',
      mr: 'कृती आणि फळाचा नैसर्गिक नियम—आणि निःस्वार्थ भावनेने काम केल्यास मिळणारे स्वातंत्र्य.',
    },
    verseRef: 'Bhagavad Gita 2.47',
    sanskrit:
      'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
    transliteration:
      'karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi',
    englishTranslation:
      'You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself the cause of the results of your activities, and never be attached to not doing your duty.',
    marathiTranslation:
      'तुला केवळ आपले कर्तव्यकर्म करण्याचाच अधिकार आहे, त्याच्या फळाची अपेक्षा ठेवण्याचा नाही. तू कर्मफलाचा हेतू बनू नकोस आणि अकर्मातही आसक्त होऊ नकोस.',
    explanation: [
      {
        en: 'Karma simply means action and its proportionate reaction. Every word, choice, and intention plants a seed whose outcome matures over time.',
        mr: 'कर्म म्हणजे कृती आणि तिचा योग्य परिणाम. प्रत्येक शब्द, निर्णय आणि हेतू एका बीजासारखा असतो, ज्याचे फळ योग्य वेळी मिळते.',
      },
      {
        en: 'Krishna clarifies that the path to peace is neither laziness nor anxious obsession over results. Instead, perform your responsibilities wholeheartedly as a conscientious offering without selfish attachment.',
        mr: 'श्रीकृष्ण स्पष्ट करतात की शांतीचा मार्ग आळसात नाही आणि फळाच्या चिंतेतही नाही; तर फळाची आसक्ती सोडून आपले कर्तव्य प्रामाणिकपणे ईश्वरार्पण भावनेने पार पाडण्यात आहे.',
      },
    ],
    practicalApplication: {
      en: 'During exams, career decisions, or family duties, focus 100% on honest effort and calm integrity while releasing anxiety over outcomes.',
      mr: 'शिक्षण, व्यवसाय किंवा कौटुंबिक जबाबदाऱ्या पार पाडताना निकालाची चिंता सोडून प्रामाणिक प्रयत्नांवर पूर्ण लक्ष केंद्रित करा.',
    },
    nextTopicId: 'what-is-bhakti',
  },
  {
    id: 'what-is-bhakti',
    number: '04',
    question: { en: 'What is Bhakti Yoga?', mr: 'भक्तियोग म्हणजे काय?' },
    summary: {
      en: 'The direct, joyful yoga of loving devotion—connecting everyday life with Krishna through sincerity.',
      mr: 'प्रेम आणि भक्तीद्वारे दैनंदिन जीवन थेट श्रीकृष्णांशी जोडणारा सोपा व आनंददायी योग.',
    },
    verseRef: 'Bhagavad Gita 9.26',
    sanskrit:
      'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥',
    transliteration:
      'patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati\ntad ahaṁ bhakty-upahṛtam aśnāmi prayatātmanaḥ',
    englishTranslation:
      'If one offers Me with love and devotion a leaf, a flower, a fruit, or water, I will accept it.',
    marathiTranslation:
      'जो भक्त मला प्रेमाने आणि भक्तीने पान, फूल, फळ किंवा पाणी अर्पण करतो, त्या शुद्ध अंतःकरणाच्या भक्ताची ती प्रेमभेट मी आनंदाने स्वीकारतो.',
    explanation: [
      {
        en: '“Yoga” means union or reconnection. Bhakti Yoga is the natural reconnection of the soul with the Supreme through gratitude, humility, and affectionate service.',
        mr: '‘योग’ म्हणजे जोडणे. कृतज्ञता, नम्रता आणि प्रेमपूर्ण सेवेतून आत्म्याचे परमेश्वराशी पुन्हा नाते जुळणे म्हणजेच भक्तियोग.',
      },
      {
        en: 'Unlike paths that demand elaborate rituals or withdrawal from society, Bhakti Yoga values the sincerity of the heart—even simple vegetarian food, water, or a tulsi leaf offered with love becomes sacred.',
        mr: 'कठोर विधी किंवा संसार त्यागाची अट न घालता भक्तियोग केवळ मनातील प्रामाणिक भावना पाहतो—प्रेमाने अर्पण केलेले तुळशीचे पान किंवा साधे पाणीही भगवंत आनंदाने स्वीकारतात.',
      },
    ],
    practicalApplication: {
      en: 'Begin your morning with a quiet moment of gratitude before meals or work, offering your day mentally to Krishna.',
      mr: 'दररोज सकाळी कामाची किंवा जेवणाची सुरुवात कृतज्ञतेने करा आणि आपला दिवस मनापासून श्रीकृष्णांना अर्पण करा.',
    },
    nextTopicId: 'what-is-dharma',
  },
  {
    id: 'what-is-dharma',
    number: '05',
    question: { en: 'What is Dharma?', mr: 'धर्म म्हणजे काय?' },
    summary: {
      en: 'The soul’s innate spiritual duty of harmony, integrity, and loving surrender to the Supreme.',
      mr: 'सत्य, सौहार्द आणि परमेश्वराप्रती प्रेममय शरणभाव हा आत्म्याचा सनातन स्वभाव.',
    },
    verseRef: 'Bhagavad Gita 18.66',
    sanskrit:
      'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज ।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ॥',
    transliteration:
      'sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja\nahaṁ tvāṁ sarva-pāpebhyo mokṣayiṣyāmi mā śucaḥ',
    englishTranslation:
      'Abandon all varieties of religion and just surrender unto Me. I shall deliver you from all sinful reactions. Do not fear.',
    marathiTranslation:
      'सर्व प्रकारचे धर्म त्यागून केवळ मलाच शरण ये. मी तुला सर्व पापांपासून मुक्त करीन; तू शोक करू नकोस.',
    explanation: [
      {
        en: 'While social and family duties change across stages of life, deeper sanatana-dharma refers to the eternal nature of the soul—just as sweetness belongs to sugar and warmth belongs to fire, loving service belongs to the soul.',
        mr: 'सामाजिक व कौटुंबिक कर्तव्ये काळानुसार बदलतात, पण सनातन धर्म म्हणजे आत्म्याचा मूळ स्वभाव—जसा साखरेचा गोडवा किंवा अग्नीची उष्णता, तशीच भगवंतांची प्रेममय सेवा हा आत्म्याचा नैसर्गिक धर्म आहे.',
      },
      {
        en: 'In the culminating instruction of the Bhagavad Gita, Krishna reassures Arjuna that trusting the Supreme whole-heartedly harmonizes all lesser duties without fear.',
        mr: 'भगवद्गीतेच्या अंतिम उपदेशात श्रीकृष्ण अर्जुनाला अभय देतात की परमेश्वरावर पूर्ण विश्वास ठेवल्याने सर्व कर्तव्ये निर्भयपणे व सुसंवादाने पूर्ण होतात.',
      },
    ],
    practicalApplication: {
      en: 'Fulfill your family and civic responsibilities faithfully while anchoring your deepest trust in spiritual truth rather than passing circumstances.',
      mr: 'कौटुंबिक आणि सामाजिक जबाबदाऱ्या निष्ठेने पार पाडताना आपला अंतिम विश्वास शाश्वत आध्यात्मिक सत्यावर ठेवा.',
    },
    nextTopicId: 'what-is-bhagavad-gita',
  },
  {
    id: 'what-is-bhagavad-gita',
    number: '06',
    question: { en: 'What is Bhagavad Gita?', mr: 'श्रीमद्भगवद्गीता म्हणजे काय?' },
    summary: {
      en: 'The timeless 700-verse dialogue spoken by Lord Krishna—a universal manual for clarity, courage, and devotion.',
      mr: 'भगवान श्रीकृष्णांनी सांगितलेला ७०० श्लोकांचा कालातीत संवाद—स्पष्टता, धैर्य आणि भक्तीचे मार्गदर्शन.',
    },
    verseRef: 'Bhagavad Gita 4.7',
    sanskrit:
      'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत ।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ॥',
    transliteration:
      'yadā yadā hi dharmasya glānir bhavati bhārata\nabhyutthānam adharmasya tadātmānaṁ sṛjāmy aham',
    englishTranslation:
      'Whenever and wherever there is a decline in religious practice, O descendant of Bharata, and a predominant rise of irreligion—at that time I descend Myself.',
    marathiTranslation:
      'हे भारता (अर्जुना), जेव्हा जेव्हा धर्माची ग्लानी होते आणि अधर्माची वाढ होते, तेव्हा तेव्हा मी स्वतः अवतार घेतो.',
    explanation: [
      {
        en: 'Spoken on the battlefield of Kurukshetra when Arjuna stood paralyzed by moral confusion and grief, the Bhagavad Gita addresses the most urgent human questions: Who am I? Why do we struggle? How should I act with courage and compassion?',
        mr: 'कुरुक्षेत्राच्या रणांगणावर जेव्हा अर्जुन नैतिक संभ्रमात आणि शोकात बुडाला होता, तेव्हा त्याला मिळालेले गीता ज्ञान आजही प्रत्येक मानवाच्या मूलभूत प्रश्नांची उत्तरे देते.',
      },
      {
        en: 'Across eighteen chapters, Krishna gently guides Arjuna from anxiety to wisdom, illuminating karma-yoga, jnana-yoga, dhyana-yoga, and culminating in bhakti-yoga.',
        mr: 'अठरा अध्यायांतून श्रीकृष्ण अर्जुनाला चिंतेतून ज्ञानाकडे नेतात—कर्मयोग, ज्ञानयोग, ध्यानयोग आणि शेवटी सर्वोच्च भक्तियोगाचा उलगडा करतात.',
      },
    ],
    practicalApplication: {
      en: 'Read even one verse a day from Bhagavad Gita As It Is; steady daily reflection builds resilience long before a crisis arrives.',
      mr: 'दररोज ‘भगवद्गीता जशी आहे तशी’ मधून किमान एक श्लोक वाचा; नियमित चिंतनाने कठीण प्रसंगीही मन स्थिर राहते.',
    },
    nextTopicId: 'what-is-meditation',
    image: '/assets/aistudio/image_9c753726.webp',
    imageWidth: 415,
    imageHeight: 739,
    imageAlt: {
      en: 'Photograph of Shrimad Bhagavad Gita Yatharoop edition with peacock feather',
      mr: 'मोरपिसासह श्रीमद्भगवद्गीता यथारूप ग्रंथाचे छायाचित्र',
    },
    imageCaption: {
      en: 'Shrimad Bhagavad Gita As It Is — Presented by Srila Prabhupada',
      mr: 'श्रीमद्भगवद्गीता यथारूप — श्रील प्रभुपाद प्रणीत',
    },
  },
  {
    id: 'what-is-meditation',
    number: '07',
    question: { en: 'What is Meditation?', mr: 'ध्यान आणि मंत्र-साधना म्हणजे काय?' },
    summary: {
      en: 'Calming and redirecting the restless mind through sacred sound vibration—Mantra Meditation and Kirtan.',
      mr: 'पवित्र मंत्रध्वनी आणि कीर्तनाद्वारे चंचल मनाला शांत व एकाग्र करण्याची प्रक्रिया.',
    },
    verseRef: 'Bhagavad Gita 9.14',
    sanskrit:
      'सततं कीर्तयन्तो मां यतन्तश्च दृढव्रताः ।\nनमस्यन्तश्च मां भक्त्या नित्ययुक्ता उपासते ॥',
    transliteration:
      'satataṁ kīrtayanto māṁ yatantaś ca dṛḍha-vratāḥ\nnamasyantaś ca māṁ bhaktyā nitya-yuktā upāsate',
    englishTranslation:
      'Always chanting My glories, endeavoring with great determination, bowing down before Me, these great souls perpetually worship Me with devotion.',
    marathiTranslation:
      'दृढ निश्चयाने प्रयत्न करणारे हे महात्मा सदैव माझे कीर्तन करत, भक्तीभावाने नमस्कार करत नित्ययुक्त होऊन माझी उपासना करतात.',
    explanation: [
      {
        en: 'Trying to force the mind completely blank often creates frustration. Vedic meditation works harmoniously with our nature by resting attention on transcendent sound.',
        mr: 'मन जबरदस्तीने रिकामे करण्याचा प्रयत्न केल्यास थकवा येतो. वैदिक ध्यानपद्धती मनाला पवित्र नामध्वनीवर एकाग्र करून सहज शांतता प्रदान करते.',
      },
      {
        en: 'The Hare Krishna Maha-mantra—Hare Krishna, Hare Krishna, Krishna Krishna, Hare Hare / Hare Rama, Hare Rama, Rama Rama, Hare Hare—is chanted softly on tulsi beads (Japa) or sung joyfully together (Kirtan) without barriers of age or background.',
        mr: 'हरे कृष्ण महामंत्र—तुळशीच्या माळेवर जप करून किंवा कीर्तनात एकत्र गाऊन—कोणत्याही वयाचे लोक सहजपणे मनाची शांतता अनुभवू शकतात.',
      },
    ],
    practicalApplication: {
      en: 'Set aside five quiet minutes each morning to chant the Hare Krishna Maha-mantra aloud and listen attentively to the sound.',
      mr: 'दररोज सकाळी पाच मिनिटे शांत बसून हरे कृष्ण महामंत्राचा स्पष्ट उच्चार करा आणि त्या ध्वनीकडे लक्ष देऊन ऐका.',
    },
    nextTopicId: 'what-is-krishna-consciousness',
  },
  {
    id: 'what-is-krishna-consciousness',
    number: '08',
    question: {
      en: 'What is Krishna Consciousness?',
      mr: 'कृष्णभावनामृत म्हणजे काय?',
    },
    summary: {
      en: 'Weaving remembrance of Krishna, compassion, and mindful devotion into every aspect of modern life.',
      mr: 'आधुनिक जीवनातील प्रत्येक कामात श्रीकृष्णांचे स्मरण, करुणा आणि भक्ती जोडण्याची जीवनशैली.',
    },
    verseRef: 'Bhagavad Gita 18.65',
    sanskrit:
      'मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु ।\nमामेवैष्यसि सत्यं ते प्रतिजाने प्रियोऽसि मे ॥',
    transliteration:
      'man-manā bhava mad-bhakto mad-yājī māṁ namaskuru\nmām evaiṣyasi satyaṁ te pratijāne priyo ’si me',
    englishTranslation:
      'Always think of Me, become My devotee, worship Me, and offer your homage unto Me. Thus you will come to Me without fail. I promise you this because you are My very dear friend.',
    marathiTranslation:
      'सदैव माझे चिंतन कर, माझा भक्त हो, माझी पूजा कर आणि मला नमस्कार कर; असे केल्यास तू निश्चयाने मलाच प्राप्त होशील. तू माझा अत्यंत प्रिय असल्याने मी तुला हे सत्य वचन देतो.',
    explanation: [
      {
        en: 'Krishna consciousness is not a sectarian label—it is the awakening of our natural awareness that everything belongs to the Supreme and every soul is part of one spiritual family.',
        mr: 'कृष्णभावनामृत हा कोणताही वेगळा पंथ नसून, सर्व सृष्टी भगवंतांची आहे आणि आपण सर्व एकाच आध्यात्मिक कुटुंबाचा भाग आहोत या मूळ जाणीवेचे जागरण आहे.',
      },
      {
        en: 'As shared globally by Srila Prabhupada, practicing Krishna consciousness means living cleanly, eating sanctified vegetarian food, speaking kindly, studying wisdom texts, and gathering in fellowship like the Sunday Feast.',
        mr: 'श्रील प्रभुपादांनी सांगितल्याप्रमाणे स्वच्छ जीवनशैली, सात्त्विक प्रसाद, नम्र वाणी, गीता स्वाध्याय आणि रविवारच्या सत्संगातील सहवास यामुळे जीवन आनंदी बनते.',
      },
    ],
    practicalApplication: {
      en: 'Join evening kirtan or a Sunday gathering at Bandhkarwadi to experience how community association keeps spiritual joy natural and steady.',
      mr: 'बांधकरवाडी येथील सायंकाळच्या कीर्तनाला किंवा रविवारच्या सत्संगाला भेट देऊन भक्तसंगतीचा आनंद अनुभवा.',
    },
    nextTopicId: 'who-is-krishna',
  },
];

export const KONKAN_VERSE = {
  devanagari: 'पृथिवीते आछे यत नगरादि ग्राम। सर्वत्र प्रचार होइबे मोर नाम॥',
  translit: 'pṛthivīte āche yata nagarādi grāma · sarvatra pracāra haibe mora nāma',
  source: 'Sri Chaitanya Bhagavata (Antya 4.126)',
  attribution: {
    en: 'Spoken by Sri Chaitanya Mahaprabhu · Written by Srila Vrindavana dasa Thakura',
    mr: 'श्रीचैतन्य महाप्रभूंचे वचन · लेखक: श्रील वृंदावनदास ठाकूर',
  },
  shortMeaning: {
    en: '“In every town and village on earth, My holy name will be chanted.”',
    mr: '“पृथ्वीवरील प्रत्येक शहर आणि गावागावांत माझ्या पवित्र नामाचा प्रसार होईल.”',
  },
};

export const GITA_VERSES: GitaVerse[] = [
  {
    id: 'bg-9-26',
    chapterVerse: 'Bhagavad Gita 9.26',
    theme: { en: 'Simplicity of Devotion', mr: 'भक्तीची सहजता' },
    sanskrit:
      'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥',
    transliteration:
      'patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati\ntad ahaṁ bhakty-upahṛtam aśnāmi prayatātmanaḥ',
    englishTranslation:
      'If one offers Me with love and devotion a leaf, a flower, a fruit, or water, I will accept it.',
    marathiTranslation:
      'जो भक्त मला प्रेमाने आणि भक्तीने पान, फूल, फळ किंवा पाणी अर्पण करतो, त्या शुद्ध अंतःकरणाच्या भक्ताची ती प्रेमभेट मी स्वीकारतो.',
    reflection: {
      en: 'Bhakti asks for sincerity of heart rather than wealth—even a humble tulsi leaf or clean water offered with love connects directly to Krishna.',
      mr: 'भक्तीसाठी संपत्तीची नाही तर अंतःकरणाच्या प्रामाणिकपणाची गरज असते—प्रेमाने अर्पण केलेले एक तुळशीचे पान किंवा पाणी देखील श्रीकृष्णांना प्रिय असते.',
    },
  },
  {
    id: 'bg-2-47',
    chapterVerse: 'Bhagavad Gita 2.47',
    theme: { en: 'Steadiness in Duty', mr: 'कर्तव्यनिष्ठा आणि समत्व' },
    sanskrit:
      'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
    transliteration:
      'karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi',
    englishTranslation:
      'You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.',
    marathiTranslation:
      'तुला केवळ आपले कर्तव्यकर्म करण्याचाच अधिकार आहे, त्याच्या फळाची अपेक्षा ठेवण्याचा नाही.',
    reflection: {
      en: 'Peace in daily work arises when we give our best effort with integrity while letting go of anxious attachment to outcomes.',
      mr: 'फळाच्या काळजीशिवाय प्रामाणिकपणे आपले कर्तव्य पार पाडल्यास दैनंदिन कामातही मानसिक शांतता लाभते.',
    },
  },
  {
    id: 'bg-18-65',
    chapterVerse: 'Bhagavad Gita 18.65',
    theme: { en: 'Essence of Remembrance', mr: 'नित्य स्मरणाचे सार' },
    sanskrit:
      'मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु ।\nमामेवैष्यसि सत्यं ते प्रतिजाने प्रियोऽसि मे ॥',
    transliteration:
      'man-manā bhava mad-bhakto mad-yājī māṁ namaskuru\nmām evaiṣyasi satyaṁ te pratijāne priyo ’si me',
    englishTranslation:
      'Always think of Me, become My devotee, worship Me, and offer your homage unto Me. Thus you will come to Me without fail.',
    marathiTranslation:
      'सदैव माझे चिंतन कर, माझा भक्त हो, माझी पूजा कर आणि मला नमस्कार कर; असे केल्यास तू निश्चयाने मलाच प्राप्त होशील.',
    reflection: {
      en: 'Invites us to weave simple remembrance and mantra meditation into everyday family life.',
      mr: 'कौटुंबिक जीवनासोबतच रोजच्या व्यवहारात भगवंतांचे साधे स्मरण आणि नामजप जोडण्याची प्रेरणा देतो.',
    },
  },
];

export const MEDIA_ITEMS: MediaCollectionItem[] = [
  {
    id: 'media-altar',
    category: 'temple-gallery',
    categoryLabel: { en: 'ISKCON Kankavli Altar', mr: 'इस्कॉन कणकवली गाभारा' },
    format: 'photograph',
    title: {
      en: 'Sri Sri Jagannath, Baladeva, Subhadra & Sri Sri Gaura Nitai',
      mr: 'श्री श्री जगन्नाथ, बलदेव, सुभद्रा व श्री श्री गौर निताई',
    },
    caption: {
      en: 'Authentic darshan photograph of the sacred altar at ISKCON Kankavli, adorned with fresh garlands, Pancha-Tattva, and Sri Nrsimhadeva.',
      mr: 'इस्कॉन कणकवली मंदिरातील फुलांच्या माळांनी सजलेल्या पवित्र गाभाऱ्याचे वास्तविक दर्शन छायाचित्र.',
    },
    image: '/assets/aistudio/image_46807067.webp',
    width: 551,
    height: 726,
    imageAlt: {
      en: 'Authentic photograph of the ISKCON Kankavli altar featuring Lord Jagannath, Baladeva, Subhadra and Sri Sri Gaura Nitai',
      mr: 'इस्कॉन कणकवलीतील श्री श्री जगन्नाथ, बलदेव, सुभद्रा व श्री श्री गौर निताई यांचे दर्शन छायाचित्र',
    },
    note: {
      en: 'Authentic on-site darshan photograph from ISKCON Kankavli.',
      mr: 'इस्कॉन कणकवली येथील प्रत्यक्ष दर्शन छायाचित्र.',
    },
    isAuthenticPhoto: true,
  },
  {
    id: 'media-prabhupada',
    category: 'heritage',
    categoryLabel: { en: 'Founder-Acharya & Lineage', mr: 'संस्थापकाचार्य व परंपरा' },
    format: 'photograph',
    title: {
      en: 'His Divine Grace A.C. Bhaktivedanta Swami Prabhupada',
      mr: 'श्री श्रीमद् ए. सी. भक्तिवेदांत स्वामी प्रभुपाद',
    },
    caption: {
      en: 'Authentic archival portrait of ISKCON’s Founder-Acharya, whose translations and tireless compassion brought Krishna consciousness worldwide.',
      mr: 'इस्कॉनचे संस्थापकाचार्य श्रील प्रभुपाद यांचे ऐतिहासिक छायाचित्र, ज्यांच्या ग्रंथांनी जगभर कृष्णभक्ती पोहोचवली.',
    },
    image: '/assets/aistudio/image_72a17597.webp',
    width: 710,
    height: 920,
    imageAlt: {
      en: 'Archival photograph of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada walking outdoors in traditional robes and Vaishnava tilak',
      mr: 'वैष्णव तिलक आणि भगव्या वस्त्रांतील श्रील प्रभुपाद यांचे ऐतिहासिक छायाचित्र',
    },
    note: {
      en: 'Authentic historical photograph of Srila Prabhupada.',
      mr: 'श्रील प्रभुपादांचे प्रामाणिक ऐतिहासिक छायाचित्र.',
    },
    isAuthenticPhoto: true,
  },
  {
    id: 'media-gita-book',
    category: 'wisdom',
    categoryLabel: { en: 'Spiritual Knowledge', mr: 'आध्यात्मिक ज्ञान' },
    format: 'photograph',
    title: {
      en: 'Shrimad Bhagavad Gita Yatharoop',
      mr: 'श्रीमद्भगवद्गीता यथारूप',
    },
    caption: {
      en: 'Authentic photograph of Bhagavad Gita As It Is by His Divine Grace A.C. Bhaktivedanta Swami Prabhupada with a sacred peacock feather.',
      mr: 'श्रील प्रभुपाद रचित श्रीमद्भगवद्गीता यथारूप ग्रंथाचे पवित्र मोरपिसासह वास्तविक छायाचित्र.',
    },
    image: '/assets/aistudio/image_9c753726.webp',
    width: 415,
    height: 739,
    imageAlt: {
      en: 'Photograph of Shrimad Bhagavad Gita Yatharoop edition with peacock feather resting on the cover',
      mr: 'मोरपिसासह श्रीमद्भगवद्गीता यथारूप ग्रंथाचे छायाचित्र',
    },
    note: {
      en: 'Authentic photograph of Bhagavad Gita As It Is.',
      mr: 'श्रीमद्भगवद्गीता यथारूप ग्रंथाचे प्रामाणिक छायाचित्र.',
    },
    isAuthenticPhoto: true,
  },
  {
    id: 'media-krishna-art',
    category: 'wisdom',
    categoryLabel: { en: 'Devotional Art', mr: 'भक्ती कला' },
    format: 'artwork',
    title: {
      en: 'Sri Krishna — The All-Attractive Supreme Lord',
      mr: 'श्रीकृष्ण — सर्वाकर्षक पूर्ण परमेश्वर',
    },
    caption: {
      en: 'Serene devotional artwork of young Sri Krishna wearing a peacock feather crown and Vaishnava tilak.',
      mr: 'मोरपंख आणि वैष्णव तिलक धारण केलेल्या बाल श्रीकृष्णाचे शांत भक्तिमय चित्र.',
    },
    image: '/assets/aistudio/image_210a6446.webp',
    width: 343,
    height: 583,
    imageAlt: {
      en: 'Devotional artwork of young Sri Krishna with peacock feather and tilak',
      mr: 'मोरपंख आणि तिलकासह बाल श्रीकृष्णाचे भक्तिमय चित्र',
    },
    note: {
      en: 'Devotional illustration featured in our Spiritual Knowledge Centre.',
      mr: 'गीता ज्ञान केंद्रातील भक्तिमय चित्र.',
    },
  },
  {
    id: 'media-kirtan',
    category: 'kirtan',
    categoryLabel: { en: 'Kirtan & Bhajans', mr: 'कीर्तन व भजन' },
    format: 'kirtan-note',
    title: {
      en: 'Congregational Hare Krishna Sankirtan',
      mr: 'सामूहिक हरे कृष्ण संकीर्तन',
    },
    caption: {
      en: 'Illustrative scene depicting mridanga, harmonium, and brass karatalas during uplifting devotional chanting.',
      mr: 'मृदंग, हार्मोनियम आणि करतालांच्या साथीने चालणाऱ्या भक्तीमय संकीर्तनाचे प्रातिनिधिक दृश्य.',
    },
    image: kirtanSatsangImg,
    width: 1200,
    height: 896,
    imageAlt: {
      en: 'Illustrative devotional kirtan scene with mridanga drum and brass karatalas',
      mr: 'मृदंग आणि करतालांसह भक्तिमय कीर्तनाचे प्रातिनिधिक दृश्य',
    },
    note: {
      en: 'Everyone is welcome to join kirtan or listen peacefully during evening and weekly programs.',
      mr: 'सायंकाळच्या आणि साप्ताहिक कार्यक्रमांत सर्वजण शांतपणे किंवा सहभागी होऊन कीर्तनाचा आनंद घेऊ शकतात.',
    },
  },
  {
    id: 'media-prasadam',
    category: 'sunday-feast',
    categoryLabel: { en: 'Sunday Feast', mr: 'रविवार महाप्रसाद' },
    format: 'artwork',
    title: {
      en: 'Sanctified Pure Vegetarian Prasadam',
      mr: 'पवित्र शुद्ध शाकाहारी महाप्रसाद',
    },
    caption: {
      en: 'Illustrative presentation of sattvic vegetarian prasadam garnished with a fresh tulsi leaf.',
      mr: 'कांदा-लसूण विरहित आणि तुळशीपत्रासह अर्पण केलेल्या सात्त्विक प्रसादाचे प्रातिनिधिक चित्र.',
    },
    image: prasadamAnnadaanImg,
    width: 1200,
    height: 896,
    imageAlt: {
      en: 'Illustrative vegetarian temple thali offered on banana leaf and brassware',
      mr: 'केळीच्या पानावर व पितळी ताटात सात्त्विक शाकाहारी प्रसादाचे प्रातिनिधिक चित्र',
    },
    note: {
      en: 'Prepared without onion or garlic, offered with devotion, and shared warmly as community hospitality.',
      mr: 'कांदा-लसूण न वापरता भक्तिभावाने बनवलेला प्रसाद सर्वांना आदराने वाढला जातो.',
    },
  },
  {
    id: 'media-festivals',
    category: 'festivals',
    categoryLabel: { en: 'Festivals', mr: 'उत्सव' },
    format: 'artwork',
    title: {
      en: 'Janmashtami, Radhashtami & Gaura Purnima',
      mr: 'जन्माष्टमी, राधाष्टमी व गौर पौर्णिमा',
    },
    caption: {
      en: 'Major Vaishnava festivals bring floral offerings, devotional kirtan, and joyful fellowship across Sindhudurg.',
      mr: 'प्रमुख वैष्णव सणांना फुलांची सजावट, कीर्तन आणि भक्तांच्या एकत्र येण्याने मंदिर परिसर मंगलमय होतो.',
    },
    image: heroSanctuaryImg,
    width: 1376,
    height: 768,
    imageAlt: {
      en: 'Illustrative festival floral decoration and brass lamps inside temple hall',
      mr: 'मंदिर सभागृहातील दिवे आणि फुलांच्या सजावटीचे प्रातिनिधिक दृश्य',
    },
    note: {
      en: 'Call +91 96656 41509 or visit Bandhkarwadi for seasonal festival timings.',
      mr: 'सणांच्या वेळापत्रकासाठी +91 96656 41509 वर संपर्क साधा किंवा बांधकरवाडी येथे भेट द्या.',
    },
  },
  {
    id: 'media-seva',
    category: 'seva',
    categoryLabel: { en: 'Community Seva', mr: 'सामाजिक व मंदिर सेवा' },
    format: 'artwork',
    title: {
      en: 'Selfless Seva & Sacred Hospitality',
      mr: 'निःस्वार्थ सेवा आणि पाहुणचार',
    },
    caption: {
      en: 'Serving the sanctuary through flower garlands, kitchen care, cleanliness, and warmly welcoming first-time guests.',
      mr: 'फुलांच्या माळा गुंफणे, प्रसाद व्यवस्था, स्वच्छता आणि प्रथम येणाऱ्या पाहुण्यांचे स्वागत अशी सेवा.',
    },
    image: prasadamAnnadaanImg,
    width: 1200,
    height: 896,
    imageAlt: {
      en: 'Illustrative devotional food offering prepared for community hospitality',
      mr: 'सामुदायिक प्रसादासाठी तयार केलेल्या सात्त्विक भोजनाचे प्रातिनिधिक दृश्य',
    },
    note: {
      en: 'Guests wishing to volunteer can connect with the temple desk at +91 96656 41509.',
      mr: 'स्वयंसेवेसाठी इच्छुक भाविक +91 96656 41509 वर संपर्क साधू शकतात.',
    },
  },
];

export const SEVA_AREAS: {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    id: 'sunday-prasadam',
    title: { en: 'Sunday Prasadam Seva', mr: 'रविवार महाप्रसाद सेवा' },
    description: {
      en: 'Supports pure vegetarian ingredients and preparation for sanctified community meals shared warmly with guests.',
      mr: 'रविवारच्या सत्संगात सर्व पाहुण्यांना वाढल्या जाणाऱ्या शुद्ध शाकाहारी महाप्रसादाच्या तयारीसाठी सहाय्य.',
    },
  },
  {
    id: 'gita-distribution',
    title: { en: 'Bhagavad Gita Distribution', mr: 'श्रीमद्भगवद्गीता वितरण सेवा' },
    description: {
      en: 'Helps place authentic Bhagavad Gita As It Is editions into the hands of students, travelers, and Konkan families.',
      mr: 'विद्यार्थी, प्रवासी आणि कोकणातील कुटुंबांपर्यंत श्रीमद्भगवद्गीता यथारूप पोहोचवण्यास मदत.',
    },
  },
  {
    id: 'temple-worship',
    title: { en: 'Daily Temple Worship & Lamps', mr: 'दैनिक पूजा व दीप सेवा' },
    description: {
      en: 'Contributes toward fresh flowers, garlands, incense, and pure oil or ghee lamps used in daily morning and evening aratis.',
      mr: 'सकाळ व संध्याकाळच्या आरतीसाठी ताजी फुले, हार, धूप आणि तेल-तुपाच्या दिव्यांसाठी सेवा.',
    },
  },
  {
    id: 'community-festivals',
    title: { en: 'Community Programs & Festivals', mr: 'उत्सव व सत्संग कार्यक्रम सेवा' },
    description: {
      en: 'Supports Janmashtami, Radhashtami, Gaura Purnima, Gita Jayanti, and regular kirtan gatherings in Kankavli.',
      mr: 'जन्माष्टमी, राधाष्टमी, गौर पौर्णिमा, गीता जयंती आणि नियमित कीर्तन कार्यक्रमांसाठी योगदान.',
    },
  },
];

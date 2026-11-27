import gitaScriptureImg from '../assets/images/gita_scripture_lamp_1795201220801.jpg';
import heroSanctuaryImg from '../assets/images/hero_temple_sanctuary_1795201220098.jpg';
import kirtanSatsangImg from '../assets/images/kirtan_satsang_1795201220647.jpg';
import prasadamAnnadaanImg from '../assets/images/prasadam_annadaan_1795201220424.jpg';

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
  question: string;
  summary: string;
  verseRef: string;
  sanskrit: string;
  transliteration: string;
  englishTranslation: string;
  marathiTranslation: string;
  explanation: string[];
  practicalApplication: string;
  nextTopicId: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface GitaVerse {
  id: string;
  chapterVerse: string;
  theme: string;
  sanskrit: string;
  transliteration: string;
  englishTranslation: string;
  marathiTranslation: string;
  reflection: string;
}

export interface VaishnavaFestival {
  id: string;
  name: string;
  season: string;
  lunarTiming: string;
  observance: string;
  description: string;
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
  categoryLabel: string;
  format: 'photograph' | 'artwork' | 'kirtan-note';
  title: string;
  caption: string;
  image: string;
  imageAlt: string;
  note: string;
  isAuthenticPhoto?: boolean;
}

export const TEMPLE_INFO = {
  name: 'ISKCON Kankavli',
  fullTitle: 'International Society for Krishna Consciousness — Kankavli Center',
  founder: 'His Divine Grace A.C. Bhaktivedanta Swami Prabhupada',
  addressLine1: 'Bandhkarwadi (Near School No. 2)',
  addressLine2: 'Kankavli, Sindhudurg District',
  statePin: 'Maharashtra 416602, India',
  phoneDisplay: '+91 96656 41509',
  phoneShort: '96656 41509',
  phoneHref: 'tel:+919665641509',
  whatsappHref: 'https://wa.me/919665641509',
  morningHours: '6:00 AM – 9:00 AM',
  eveningHours: '6:00 PM – 9:00 PM',
  hoursDisclaimer:
    'General daily darshan hours. Timings may vary on Ekadashi, festivals, or weekly satsang evenings; call +91 96656 41509 to confirm.',
  artworkDisclaimer:
    'Temple altar, Srila Prabhupada, and Bhagavad Gita photographs are authentic; ambient kirtan and prasadam scenes are illustrative devotional artwork.',
  logoImage: '/assets/aistudio/image_9eea6a91.png',
  prabhupadaImage: '/assets/aistudio/image_72a17597.png',
  altarImage: '/assets/aistudio/image_46807067.png',
  krishnaArtImage: '/assets/aistudio/image_210a6446.png',
  gitaBookImage: '/assets/aistudio/image_9c753726.png',
  images: {
    hero: heroSanctuaryImg,
    kirtan: kirtanSatsangImg,
    prasadam: prasadamAnnadaanImg,
    scripture: gitaScriptureImg,
  },
};

export const PAGE_LABELS: Record<PageId, string> = {
  home: 'Home',
  about: 'About',
  visit: 'Visit Us',
  sunday: 'Sunday Feast',
  philosophy: 'Philosophy',
  media: 'Media',
  donate: 'Donate',
};

export const ABOUT_SECTIONS = [
  {
    id: 'what-is-iskcon',
    title: 'What is ISKCON?',
    paragraphs: [
      'The International Society for Krishna Consciousness (ISKCON), widely known as the Hare Krishna movement, is a global spiritual community dedicated to practicing and sharing bhakti-yoga—the yoga of loving devotion to Lord Sri Krishna.',
      'ISKCON centers welcome people from every background to study authentic Vedic texts, sing the Hare Krishna Maha-mantra together in kirtan, honor pure vegetarian prasadam, and cultivate inner stillness amidst everyday responsibilities.',
    ],
  },
  {
    id: 'history-of-iskcon',
    title: 'History of ISKCON',
    paragraphs: [
      'ISKCON was founded in July 1966 in New York City by His Divine Grace A.C. Bhaktivedanta Swami Prabhupada at the age of seventy, after he journeyed across the ocean from India carrying translations of the Srimad Bhagavatam and a lifelong dedication to his spiritual master’s instruction.',
      'Over the following eleven years, Srila Prabhupada circled the globe fourteen times, establishing more than a hundred temples, rural communities, and publishing trusts so that timeless spiritual wisdom could be studied in everyday languages worldwide.',
    ],
  },
  {
    id: 'srila-prabhupada',
    title: 'Life & Teachings of Srila Prabhupada',
    paragraphs: [
      'Born Abhay Charan De in Calcutta in 1896, Srila Prabhupada met his spiritual master, Srila Bhaktisiddhanta Sarasvati Thakura, in 1922 and devoted his life to presenting Vedic philosophy clearly and without dilution.',
      'His landmark works—including Bhagavad Gita As It Is, Srimad Bhagavatam, and Sri Chaitanya-charitamrita—combine scholarly faithfulness to ancient Sanskrit commentaries with practical warmth for modern seekers.',
    ],
  },
  {
    id: 'gaudiya-vaishnava',
    title: 'The Gaudiya Vaishnava Tradition',
    paragraphs: [
      'ISKCON belongs to the Brahma-Madhva-Gaudiya Vaishnava sampradaya, an unbroken disciplic lineage rooted in the teachings of Lord Krishna and revitalized five hundred years ago by Sri Chaitanya Mahaprabhu.',
      'Sri Chaitanya Mahaprabhu taught that in this present age, heartfelt congregational chanting of God’s holy names—Sankirtan—is the simplest, most joyful way to awaken compassion, humility, and spiritual clarity.',
    ],
  },
  {
    id: 'kankavli-mission',
    title: 'ISKCON Kankavli’s Mission & Community',
    paragraphs: [
      'Nestled in Bandhkarwadi (near School No. 2) in Kankavli, Sindhudurg, our center serves Sri Sri Jagannath, Baladeva, Subhadra and Sri Sri Gaura Nitai as a serene neighborhood doorway into Krishna consciousness for Konkan residents, students, families, and travelers.',
      'Regular life at the center revolves around morning and evening darshan, Hare Krishna Maha-mantra kirtan, Bhagavad Gita and Srimad Bhagavatam readings, weekly congregational satsangs, vegetarian hospitality, and annual Vaishnava festival observances.',
    ],
  },
];

export const VISIT_FAQS = [
  {
    q: 'Do I need prior registration or permission to visit ISKCON Kankavli?',
    a: 'No. Daily morning (6:00 AM – 9:00 AM) and evening (6:00 PM – 9:00 PM) darshan sessions are open to everyone. Tourists, students, and families are welcome to arrive comfortably as guests, or call +91 96656 41509 for guidance.',
  },
  {
    q: 'What should I wear when visiting the sanctuary?',
    a: 'Clean, modest, and comfortable attire—traditional Indian clothing or neat casual wear covering shoulders and knees—is appreciated inside the prayer hall.',
  },
  {
    q: 'What should I do if I have never attended an arati or kirtan before?',
    a: 'Simply remove your footwear neatly at the designated entrance area, step in quietly, and sit or stand wherever comfortable. You may observe silently or sing along gently at your own pace.',
  },
  {
    q: 'Are photographs allowed inside the prayer hall?',
    a: 'Please place mobile phones on silent mode and refrain from flash photography or disruptive filming during arati and meditation. Always check with local volunteers before photographing altar areas.',
  },
];

export const SUNDAY_TIMELINE = [
  {
    step: '01',
    title: 'Warm Guest Welcome',
    detail:
      'First-time guests, travelers, and local families arrive calmly, remove footwear at the entrance, and settle into the prayer hall without any formality.',
  },
  {
    step: '02',
    title: 'Mantra Meditation & Sankirtan',
    detail:
      'Congregational chanting of the Hare Krishna Maha-mantra accompanied by harmonium, mridanga, and brass karatalas—accessible for newcomers to sing along or listen peacefully.',
  },
  {
    step: '03',
    title: 'Evening Arati',
    detail:
      'Traditional offering of lamp, incense, and fresh flowers accompanied by heartfelt Vaishnava prayers before Sri Sri Gaura Nitai and Jagannath.',
  },
  {
    step: '04',
    title: 'Bhagavad Gita Discussion',
    detail:
      'Practical reflection on verses from Bhagavad Gita and Srimad Bhagavatam—exploring inner steadiness, duty, and devotion in everyday life.',
  },
  {
    step: '05',
    title: 'Prasadam Fellowship',
    detail:
      'Sanctified pure vegetarian food offered first in devotion to Lord Krishna is served warmly among attendees as a gesture of community hospitality.',
  },
];

export const FESTIVALS_CALENDAR: VaishnavaFestival[] = [
  {
    id: 'janmashtami',
    name: 'Sri Krishna Janmashtami',
    season: 'Shravana (Aug – Sep)',
    lunarTiming: 'Shravana Krishna Ashtami',
    observance: 'Kirtan, Special Pooja & Fasting',
    description:
      'Celebrating the divine appearance of Lord Sri Krishna with devotional bhajans, special altar offerings, and spiritual discourses.',
  },
  {
    id: 'radhashtami',
    name: 'Sri Radhashtami',
    season: 'Bhadrapada (Sep)',
    lunarTiming: 'Bhadrapada Shukla Ashtami',
    observance: 'Morning Prayers & Kirtan',
    description:
      'Honoring the appearance day of Srimati Radharani with devotional songs, floral offerings, and scriptural remembrance.',
  },
  {
    id: 'gaura-purnima',
    name: 'Sri Gaura Purnima',
    season: 'Phalguna (Feb – Mar)',
    lunarTiming: 'Phalguna Shukla Purnima',
    observance: 'Sankirtan & Moonrise Observance',
    description:
      'Commemorating the appearance of Sri Chaitanya Mahaprabhu, pioneer of congregational Hare Krishna Sankirtan.',
  },
  {
    id: 'gita-jayanti',
    name: 'Bhagavad Gita Jayanti',
    season: 'Margashirsha (Nov – Dec)',
    lunarTiming: 'Mokshada Ekadashi',
    observance: 'Gita Recitation & Study',
    description:
      'Honoring the speaking of the Bhagavad Gita by Lord Krishna through sacred verse recitation and philosophical study.',
  },
];

export const PHILOSOPHY_TOPICS: PhilosophyTopic[] = [
  {
    id: 'who-is-krishna',
    number: '01',
    question: 'Who is Krishna?',
    summary:
      'The all-attractive Supreme Personality of Godhead, source of all existence, and loving well-wisher of every living being.',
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
      'In Sanskrit, the name Krishna means “the all-attractive One.” Rather than an abstract force or merely a historical king, Krishna is understood in Vedic wisdom as the Supreme Personality of Godhead—possessing boundless wisdom, beauty, strength, and compassion.',
      'Over five thousand years ago at Kurukshetra, Krishna spoke the Bhagavad Gita to His friend Arjuna, revealing not only cosmic truth but also His personal closeness to every sincere heart.',
    ],
    practicalApplication:
      'Remember that life is not an accidental collision of matter—you are known, cared for, and personally guided when you turn toward Krishna with sincerity.',
    nextTopicId: 'what-is-soul',
    image: '/assets/aistudio/image_210a6446.png',
    imageAlt:
      'Devotional artwork of young Sri Krishna with peacock feather and tilak',
    imageCaption: 'Sri Krishna — The All-Attractive Supreme Personality of Godhead',
  },
  {
    id: 'what-is-soul',
    number: '02',
    question: 'What is the Soul (Atma)?',
    summary:
      'Your eternal conscious identity beyond the changing physical body and restless mind.',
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
      'The Bhagavad Gita opens its philosophical teaching by distinguishing between the temporary physical body and the conscious observer within. Just as a person moves from childhood to youth to old age while remaining the same conscious individual, the soul transcends bodily change.',
      'By nature, the soul (atma) is sat-cit-ananda—eternal, full of awareness, and naturally joyful. Recognizing this fosters deep dignity and kindness toward every living being.',
    ],
    practicalApplication:
      'Measure your worth by inner character and spiritual awareness rather than temporary external status, age, or praise.',
    nextTopicId: 'what-is-karma',
  },
  {
    id: 'what-is-karma',
    number: '03',
    question: 'What is Karma?',
    summary:
      'The natural moral law of action and consequence—and how selfless intention transforms work into freedom.',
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
      'Karma simply means action and its proportionate reaction. Every word, choice, and intention plants a seed whose outcome matures over time.',
      'Krishna clarifies that the path to peace is neither laziness nor anxious obsession over results. Instead, perform your responsibilities wholeheartedly as a conscientious offering without selfish attachment.',
    ],
    practicalApplication:
      'During exams, career decisions, or family duties, focus 100% on honest effort and calm integrity while releasing anxiety over outcomes.',
    nextTopicId: 'what-is-bhakti',
  },
  {
    id: 'what-is-bhakti',
    number: '04',
    question: 'What is Bhakti Yoga?',
    summary:
      'The direct, joyful yoga of loving devotion—connecting everyday life with Krishna through sincerity.',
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
      '“Yoga” means union or reconnection. Bhakti Yoga is the natural reconnection of the soul with the Supreme through gratitude, humility, and affectionate service.',
      'Unlike paths that demand elaborate rituals or withdrawal from society, Bhakti Yoga values the sincerity of the heart—even simple vegetarian food, water, or a tulsi leaf offered with love becomes sacred.',
    ],
    practicalApplication:
      'Begin your morning with a quiet moment of gratitude before meals or work, offering your day mentally to Krishna.',
    nextTopicId: 'what-is-dharma',
  },
  {
    id: 'what-is-dharma',
    number: '05',
    question: 'What is Dharma?',
    summary:
      'The soul’s innate spiritual duty of harmony, integrity, and loving surrender to the Supreme.',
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
      'While social and family duties change across stages of life, deeper sanatana-dharma refers to the eternal nature of the soul—just as sweetness belongs to sugar and warmth belongs to fire, loving service belongs to the soul.',
      'In the culminating instruction of the Bhagavad Gita, Krishna reassures Arjuna that trusting the Supreme whole-heartedly harmonizes all lesser duties without fear.',
    ],
    practicalApplication:
      'Fulfill your family and civic responsibilities faithfully while anchoring your deepest trust in spiritual truth rather than passing circumstances.',
    nextTopicId: 'what-is-bhagavad-gita',
  },
  {
    id: 'what-is-bhagavad-gita',
    number: '06',
    question: 'What is Bhagavad Gita?',
    summary:
      'The timeless 700-verse dialogue spoken by Lord Krishna—a universal manual for clarity, courage, and devotion.',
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
      'Spoken on the battlefield of Kurukshetra when Arjuna stood paralyzed by moral confusion and grief, the Bhagavad Gita addresses the most urgent human questions: Who am I? Why do we struggle? How should I act with courage and compassion?',
      'Across eighteen chapters, Krishna gently guides Arjuna from anxiety to wisdom, illuminating karma-yoga, jnana-yoga, dhyana-yoga, and culminating in bhakti-yoga.',
    ],
    practicalApplication:
      'Read even one verse a day from Bhagavad Gita As It Is; steady daily reflection builds resilience long before a crisis arrives.',
    nextTopicId: 'what-is-meditation',
    image: '/assets/aistudio/image_9c753726.png',
    imageAlt:
      'Photograph of Shrimad Bhagavad Gita Yatharoop (Bhagavad Gita As It Is) edition with peacock feather',
    imageCaption: 'Shrimad Bhagavad Gita As It Is — Presented by Srila Prabhupada',
  },
  {
    id: 'what-is-meditation',
    number: '07',
    question: 'What is Meditation?',
    summary:
      'Calming and redirecting the restless mind through sacred sound vibration—Mantra Meditation and Kirtan.',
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
      'Trying to force the mind completely blank often creates frustration. Vedic meditation works harmoniously with our nature by resting attention on transcendent sound.',
      'The Hare Krishna Maha-mantra—Hare Krishna, Hare Krishna, Krishna Krishna, Hare Hare / Hare Rama, Hare Rama, Rama Rama, Hare Hare—is chanted softly on tulsi beads (Japa) or sung joyfully together (Kirtan) without barriers of age or background.',
    ],
    practicalApplication:
      'Set aside five quiet minutes each morning to chant the Hare Krishna Maha-mantra aloud and listen attentively to the sound.',
    nextTopicId: 'what-is-krishna-consciousness',
  },
  {
    id: 'what-is-krishna-consciousness',
    number: '08',
    question: 'What is Krishna Consciousness?',
    summary:
      'Weaving remembrance of Krishna, compassion, and mindful devotion into every aspect of modern life.',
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
      'Krishna consciousness is not a sectarian label—it is the awakening of our natural awareness that everything belongs to the Supreme and every soul is part of one spiritual family.',
      'As shared globally by Srila Prabhupada, practicing Krishna consciousness means living cleanly, eating sanctified vegetarian food, speaking kindly, studying wisdom texts, and gathering in fellowship like the Sunday Feast.',
    ],
    practicalApplication:
      'Join evening kirtan or a Sunday gathering at Bandhkarwadi to experience how community association keeps spiritual joy natural and steady.',
    nextTopicId: 'who-is-krishna',
  },
];

export const KONKAN_VERSE = {
  devanagari: 'पृथिवीते आछे यत नगरादि ग्राम। सर्वत्र प्रचार होइबे मोर नाम॥',
  translit: 'pṛthivīte āche yata nagarādi grāma · sarvatra pracāra haibe mora nāma',
  source: 'Sri Chaitanya Bhagavata (Antya 4.126)',
  attribution:
    'Spoken by Sri Chaitanya Mahaprabhu · Written by Srila Vrindavana dasa Thakura',
  shortMeaning:
    '“In every town and village on earth, My holy name will be chanted.”',
};

export const GITA_VERSES: GitaVerse[] = [
  {
    id: 'bg-9-26',
    chapterVerse: 'Bhagavad Gita 9.26',
    theme: 'Simplicity of Devotion',
    sanskrit:
      'पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति ।\nतदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ॥',
    transliteration:
      'patraṁ puṣpaṁ phalaṁ toyaṁ yo me bhaktyā prayacchati\ntad ahaṁ bhakty-upahṛtam aśnāmi prayatātmanaḥ',
    englishTranslation:
      'If one offers Me with love and devotion a leaf, a flower, a fruit, or water, I will accept it.',
    marathiTranslation:
      'जो भक्त मला प्रेमाने आणि भक्तीने पान, फूल, फळ किंवा पाणी अर्पण करतो, त्या शुद्ध अंतःकरणाच्या भक्ताची ती प्रेमभेट मी स्वीकारतो.',
    reflection:
      'Bhakti asks for sincerity of heart rather than wealth—even a humble tulsi leaf or clean water offered with love connects directly to Krishna.',
  },
  {
    id: 'bg-2-47',
    chapterVerse: 'Bhagavad Gita 2.47',
    theme: 'Steadiness in Duty',
    sanskrit:
      'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन ।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥',
    transliteration:
      'karmaṇy evādhikāras te mā phaleṣu kadācana\nmā karma-phala-hetur bhūr mā te saṅgo ’stv akarmaṇi',
    englishTranslation:
      'You have a right to perform your prescribed duties, but you are not entitled to the fruits of your actions.',
    marathiTranslation:
      'तुला केवळ आपले कर्तव्यकर्म करण्याचाच अधिकार आहे, त्याच्या फळाची अपेक्षा ठेवण्याचा नाही.',
    reflection:
      'Peace in daily work arises when we give our best effort with integrity while letting go of anxious attachment to outcomes.',
  },
  {
    id: 'bg-18-65',
    chapterVerse: 'Bhagavad Gita 18.65',
    theme: 'Essence of Remembrance',
    sanskrit:
      'मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु ।\nमामेवैष्यसि सत्यं ते प्रतिजाने प्रियोऽसि मे ॥',
    transliteration:
      'man-manā bhava mad-bhakto mad-yājī māṁ namaskuru\nmām evaiṣyasi satyaṁ te pratijāne priyo ’si me',
    englishTranslation:
      'Always think of Me, become My devotee, worship Me, and offer your homage unto Me. Thus you will come to Me without fail.',
    marathiTranslation:
      'सदैव माझे चिंतन कर, माझा भक्त हो, माझी पूजा कर आणि मला नमस्कार कर; असे केल्यास तू निश्चयाने मलाच प्राप्त होशील.',
    reflection:
      'Invites us to weave simple remembrance and mantra meditation into everyday family life.',
  },
];

export const MEDIA_ITEMS: MediaCollectionItem[] = [
  {
    id: 'media-altar',
    category: 'temple-gallery',
    categoryLabel: 'ISKCON Kankavli Altar',
    format: 'photograph',
    title: 'Sri Sri Jagannath, Baladeva, Subhadra & Sri Sri Gaura Nitai',
    caption:
      'Authentic darshan photograph of the sacred altar at ISKCON Kankavli, adorned with fresh garlands, Pancha-Tattva, and Sri Nrsimhadeva.',
    image: '/assets/aistudio/image_46807067.png',
    imageAlt:
      'Authentic photograph of the ISKCON Kankavli altar featuring Lord Jagannath, Baladeva, Subhadra and Sri Sri Gaura Nitai',
    note: 'Authentic on-site darshan photograph from ISKCON Kankavli.',
    isAuthenticPhoto: true,
  },
  {
    id: 'media-prabhupada',
    category: 'heritage',
    categoryLabel: 'Founder-Acharya & Lineage',
    format: 'photograph',
    title: 'His Divine Grace A.C. Bhaktivedanta Swami Prabhupada',
    caption:
      'Authentic archival portrait of ISKCON’s Founder-Acharya, whose translations and tireless compassion brought Krishna consciousness worldwide.',
    image: '/assets/aistudio/image_72a17597.png',
    imageAlt:
      'Archival photograph of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada walking outdoors in traditional robes and Vaishnava tilak',
    note: 'Authentic historical photograph of Srila Prabhupada.',
    isAuthenticPhoto: true,
  },
  {
    id: 'media-gita-book',
    category: 'wisdom',
    categoryLabel: 'Spiritual Knowledge',
    format: 'photograph',
    title: 'Shrimad Bhagavad Gita Yatharoop',
    caption:
      'Authentic photograph of Bhagavad Gita As It Is by His Divine Grace A.C. Bhaktivedanta Swami Prabhupada with a sacred peacock feather.',
    image: '/assets/aistudio/image_9c753726.png',
    imageAlt:
      'Photograph of Shrimad Bhagavad Gita Yatharoop edition with peacock feather resting on the cover',
    note: 'Authentic photograph of Bhagavad Gita As It Is.',
    isAuthenticPhoto: true,
  },
  {
    id: 'media-krishna-art',
    category: 'wisdom',
    categoryLabel: 'Devotional Art',
    format: 'artwork',
    title: 'Sri Krishna — The All-Attractive Supreme Lord',
    caption:
      'Serene devotional artwork of young Sri Krishna wearing a peacock feather crown and Vaishnava tilak.',
    image: '/assets/aistudio/image_210a6446.png',
    imageAlt:
      'Devotional artwork of young Sri Krishna with peacock feather and tilak',
    note: 'Devotional illustration featured in our Spiritual Knowledge Centre.',
  },
  {
    id: 'media-kirtan',
    category: 'kirtan',
    categoryLabel: 'Kirtan & Bhajans',
    format: 'kirtan-note',
    title: 'Congregational Hare Krishna Sankirtan',
    caption:
      'Illustrative scene depicting mridanga, harmonium, and brass karatalas during uplifting devotional chanting.',
    image: kirtanSatsangImg,
    imageAlt:
      'Illustrative devotional kirtan scene with mridanga drum and brass karatalas',
    note: 'Everyone is welcome to join kirtan or listen peacefully during evening and weekly programs.',
  },
  {
    id: 'media-prasadam',
    category: 'sunday-feast',
    categoryLabel: 'Sunday Feast',
    format: 'artwork',
    title: 'Sanctified Pure Vegetarian Prasadam',
    caption:
      'Illustrative presentation of sattvic vegetarian prasadam garnished with a fresh tulsi leaf.',
    image: prasadamAnnadaanImg,
    imageAlt:
      'Illustrative vegetarian temple thali offered on banana leaf and brassware',
    note: 'Prepared without onion or garlic, offered with devotion, and shared warmly as community hospitality.',
  },
  {
    id: 'media-festivals',
    category: 'festivals',
    categoryLabel: 'Festivals',
    format: 'artwork',
    title: 'Janmashtami, Radhashtami & Gaura Purnima',
    caption:
      'Major Vaishnava festivals bring floral offerings, devotional kirtan, and joyful fellowship across Sindhudurg.',
    image: heroSanctuaryImg,
    imageAlt:
      'Illustrative festival floral decoration and brass lamps inside temple hall',
    note: 'Call +91 96656 41509 or visit Bandhkarwadi for seasonal festival timings.',
  },
  {
    id: 'media-seva',
    category: 'seva',
    categoryLabel: 'Community Seva',
    format: 'artwork',
    title: 'Selfless Seva & Sacred Hospitality',
    caption:
      'Serving the sanctuary through flower garlands, kitchen care, cleanliness, and warmly welcoming first-time guests.',
    image: prasadamAnnadaanImg,
    imageAlt:
      'Illustrative devotional food offering prepared for community hospitality',
    note: 'Guests wishing to volunteer can connect with the temple desk at +91 96656 41509.',
  },
];

export const SEVA_AREAS = [
  {
    id: 'sunday-prasadam',
    title: 'Sunday Prasadam Seva',
    description:
      'Supports pure vegetarian ingredients and preparation for sanctified community meals shared warmly with guests.',
  },
  {
    id: 'gita-distribution',
    title: 'Bhagavad Gita Distribution',
    description:
      'Helps place authentic Bhagavad Gita As It Is editions into the hands of students, travelers, and Konkan families.',
  },
  {
    id: 'temple-worship',
    title: 'Daily Temple Worship & Lamps',
    description:
      'Contributes toward fresh flowers, garlands, incense, and pure oil or ghee lamps used in daily morning and evening aratis.',
  },
  {
    id: 'community-festivals',
    title: 'Community Programs & Festivals',
    description:
      'Supports Janmashtami, Radhashtami, Gaura Purnima, Gita Jayanti, and regular kirtan gatherings in Kankavli.',
  },
];

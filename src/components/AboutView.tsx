import { useRef } from 'react';
import { ArrowRight, BookOpen, Heart, Sparkles } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ABOUT_SECTIONS,
  MEDIA_ITEMS,
  t,
  TEMPLE_INFO,
  type Language,
  type PageId,
} from '../data/templeData';
import { ResilientImage } from './ResilientImage';
import { SacredOrnament } from './SacredDivider';

interface AboutViewProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

interface SacredScrollShowcaseProps {
  src: string;
  alt: string;
  title: string;
  caption: string;
  aspectClass: string;
  objectPositionClass?: string;
}

function SacredScrollShowcase({
  src,
  alt,
  title,
  caption,
  aspectClass,
  objectPositionClass = 'object-top',
}: SacredScrollShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['-4%', '4%']);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.02, 1]);

  return (
    <motion.figure
      ref={containerRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="group relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[#0D131F] shadow-[0_14px_38px_-14px_rgba(10,14,23,0.45)]"
    >
      <div className={`relative w-full overflow-hidden ${aspectClass}`}>
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          className="w-full h-full will-change-transform"
        >
          <ResilientImage
            src={src}
            alt={alt}
            className={`w-full h-full object-cover ${objectPositionClass} transition-transform duration-700 group-hover:scale-[1.03]`}
          />
        </motion.div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D131F] via-[#0D131F]/40 via-[26%] to-transparent"
        />

        <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5 space-y-0.5">
          <p className="font-serif text-lg sm:text-xl font-semibold text-[#FAF7F0] leading-snug">
            {title}
          </p>
          <p className="text-xs sm:text-sm text-[#D6CFC4] leading-relaxed">
            {caption}
          </p>
        </figcaption>
      </div>
    </motion.figure>
  );
}

export function AboutView({ lang, onNavigate }: AboutViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-10 sm:space-y-16">
      {/* Page Header */}
      <header className="max-w-3xl space-y-3 sm:space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron-text)]">
          {lang === 'mr' ? 'इस्कॉन कणकवलीविषयी' : 'About ISKCON Kankavli'}
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          {lang === 'mr'
            ? 'सिंधुदुर्गातील कृष्णभक्तीचे शांत प्रवेशद्वार'
            : 'A Peaceful Doorway into Krishna Consciousness in Sindhudurg'}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {lang === 'mr'
            ? 'कृष्णकृपामूर्ती श्रील प्रभुपाद यांनी स्थापन केलेल्या गौडीय वैष्णव परंपरेत रुजलेले आमचे बांधकरवाडी केंद्र सर्व साधक, विद्यार्थी, कुटुंबे आणि कोकणातील प्रवाशांचे प्रेमपूर्वक स्वागत करते.'
            : 'Rooted in the Gaudiya Vaishnava tradition established globally by His Divine Grace A.C. Bhaktivedanta Swami Prabhupada, our Bandhkarwadi center welcomes seekers, students, families, and Konkan travelers with humility and warmth.'}
        </p>
      </header>

      <SacredOrnament />

      {/* Editorial Feature + Authentic Portrait */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-start">
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <figure className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface)] max-w-sm mx-auto lg:max-w-none">
            <div className="aspect-[710/820] overflow-hidden bg-[var(--bg-elevated)]">
              <ResilientImage
                src={TEMPLE_INFO.prabhupadaImage}
                width={TEMPLE_INFO.prabhupadaWidth}
                height={TEMPLE_INFO.prabhupadaHeight}
                alt={t(MEDIA_ITEMS[1].imageAlt, lang)}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <figcaption className="p-5 sm:p-6 space-y-2">
              <p className="font-serif text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                {t(TEMPLE_INFO.founder, lang)}
              </p>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {lang === 'mr'
                  ? 'आंतरराष्ट्रीय कृष्णभावनामृत संघाचे (ISKCON) संस्थापकाचार्य, स्थापना १९६६.'
                  : 'Founder-Acharya of the International Society for Krishna Consciousness (ISKCON), established in 1966.'}
              </p>
              <p className="text-xs text-[var(--accent-gold-text)] font-semibold border-t border-[var(--border-subtle)] pt-2">
                {lang === 'mr'
                  ? 'ऐतिहासिक प्रामाणिक छायाचित्र.'
                  : 'Authentic archival portrait photograph.'}
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-7 space-y-5 sm:space-y-7">
          {ABOUT_SECTIONS.map((section, idx) => {
            const isHistory = section.id === 'history-of-iskcon';
            const isTradition = section.id === 'gaudiya-vaishnava';

            return (
              <motion.article
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-4 sm:space-y-5"
              >
                <div className="space-y-3">
                  <span className="tabular-nums text-xs font-semibold text-[var(--accent-gold-text)]">
                    0{idx + 1}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                    {t(section.title, lang)}
                  </h2>
                  <div className="space-y-3">
                    {section.paragraphs.map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-base text-[var(--text-secondary)] leading-relaxed"
                      >
                        {t(p, lang)}
                      </p>
                    ))}
                  </div>
                </div>

                {/* History of ISKCON — Scroll-linked Nagar Sankirtan Artwork */}
                {isHistory && (
                  <SacredScrollShowcase
                    src="/assets/aistudio/image_e291ea03.webp"
                    alt={
                      lang === 'mr'
                        ? 'श्रीचैतन्य महाप्रभू व पंचतत्त्व नगर संकीर्तन'
                        : 'Sri Chaitanya Mahaprabhu and Pancha-Tattva leading Sankirtan'
                    }
                    title={
                      lang === 'mr'
                        ? 'श्रीचैतन्य महाप्रभूंचे विश्वव्यापी संकीर्तन आंदोलन'
                        : 'The Global Sankirtan Vision'
                    }
                    caption={
                      lang === 'mr'
                        ? 'पाचशे वर्षांपूर्वी सुरू झालेली नामसंकीर्तनाची धारा श्रील प्रभुपादांनी १९६६ मध्ये जगभर पोहोचवली.'
                        : 'Sri Chaitanya Mahaprabhu’s ecstatic congregational chanting carried across continents by Srila Prabhupada from 1966 onward.'
                    }
                    aspectClass="aspect-[16/10]"
                    objectPositionClass="object-[center_18%]"
                  />
                )}

                {/* Gaudiya Vaishnava Tradition — Scroll-linked Pancha-Tattva Artwork */}
                {isTradition && (
                  <div className="pt-1">
                    <SacredScrollShowcase
                      src="/assets/aistudio/image_1190c878.webp"
                      alt={
                        lang === 'mr'
                          ? 'कमळाच्या आसनावर विराजमान श्री श्री पंचतत्त्व'
                          : 'Sri Sri Pancha-Tattva standing upon golden lotus pedestals'
                      }
                      title={
                        lang === 'mr'
                          ? 'श्री श्री पंचतत्त्व — ब्रह्म-मध्व-गौडीय संप्रदाय'
                          : 'Sri Sri Pancha-Tattva · Five Manifestations of Bhakti'
                      }
                      caption={
                        lang === 'mr'
                          ? 'श्रीचैतन्य महाप्रभू, नित्यानंद प्रभू, अद्वैत आचार्य, गदाधर पंडित व श्रीवास ठाकूर.'
                          : 'Sri Chaitanya Mahaprabhu, Nityananda Prabhu, Advaita Acharya, Gadadhara Pandita, and Srivasa Thakura.'
                      }
                      aspectClass="aspect-[4/5] sm:aspect-[5/6] max-w-md mx-auto"
                      objectPositionClass="object-top"
                    />
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Core Practice Pillars */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-5 sm:p-10 space-y-6 sm:space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            {lang === 'mr'
              ? 'दैनंदिन जीवनात भक्ती कशी जोडली जाते'
              : 'How Bhakti Connects to Everyday Life'}
          </h2>
          <p className="text-sm sm:text-base text-[var(--text-secondary)]">
            {lang === 'mr'
              ? 'सकाळच्या शांत दर्शनापासून रविवारच्या सत्संगापर्यंत, तीन सोपे आधार मनाला स्थैर्य देतात.'
              : 'Whether you spend ten minutes in morning prayer or join a Sunday gathering, three gentle practices nourish inner steadiness.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/55 transition-colors p-5 sm:p-6 space-y-2">
            <Sparkles
              className="w-5 h-5 text-[var(--accent-saffron-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {lang === 'mr' ? 'मंत्र आणि कीर्तन' : 'Mantra & Kirtan'}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'हरे कृष्ण महामंत्राचे स्मरण मनातील चंचलता शांत करते आणि कृतज्ञता जागवते.'
                : 'Anchoring the mind in the Hare Krishna Maha-mantra softens daily restlessness and awakens quiet gratitude.'}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/55 transition-colors p-5 sm:p-6 space-y-2">
            <BookOpen
              className="w-5 h-5 text-[var(--accent-blue-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {lang === 'mr' ? 'विचारपूर्ण अभ्यास' : 'Thoughtful Study'}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'भगवद्गीता यथारूपच्या वाचनातून कर्तव्य, नातेसंबंध आणि मानसिक समतोलाची स्पष्ट दिशा मिळते.'
                : 'Reading Bhagavad Gita As It Is offers clear perspective on duties, relationships, and emotional steadiness.'}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent-gold)]/55 transition-colors p-5 sm:p-6 space-y-2">
            <Heart
              className="w-5 h-5 text-[var(--accent-maroon-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {lang === 'mr' ? 'सात्त्विक पाहुणचार' : 'Sattvic Hospitality'}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'भक्तीभावाने अर्पण केलेला शुद्ध शाकाहारी प्रसाद तन, मन आणि समुदायाला एकत्र जोडतो.'
                : 'Pure vegetarian prasadam prepared with care reminds us that food offered with love nourishes both body and community.'}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('visit')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full bg-[var(--accent-saffron-btn)] hover:bg-[var(--accent-saffron-btn-hover)] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            {lang === 'mr'
              ? 'बांधकरवाडी भेटीचे नियोजन करा'
              : 'Plan Your Visit to Bandhkarwadi'}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('philosophy')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] text-sm font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {lang === 'mr'
              ? 'गीता ज्ञान केंद्र पहा'
              : 'Explore Philosophy Centre'}
          </button>
        </div>
      </section>
    </div>
  );
}

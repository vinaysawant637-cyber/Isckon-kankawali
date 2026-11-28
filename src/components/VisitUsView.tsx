import { useState } from 'react';
import {
  ArrowRight,
  Bus,
  CameraOff,
  ChevronDown,
  Clock,
  Footprints,
  MapPin,
  Phone,
  Plane,
  Shirt,
  Train,
  VolumeX,
} from 'lucide-react';
import {
  t,
  TEMPLE_INFO,
  VISIT_FAQS,
  type Language,
} from '../data/templeData';
import { SacredOrnament } from './SacredDivider';

interface VisitUsViewProps {
  lang: Language;
  onOpenContactModal: () => void;
}

export function VisitUsView({ lang, onOpenContactModal }: VisitUsViewProps) {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showMap, setShowMap] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      {/* Header */}
      <header className="max-w-3xl space-y-4">
        <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent-saffron-text)]">
          {lang === 'mr' ? 'मंदिर भेट आणि मार्गदर्शन' : 'Visit ISKCON Kankavli'}
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight">
          {lang === 'mr'
            ? 'तुमची पहिली मंदिर भेट—अत्यंत सोपी व सहज.'
            : 'Your First Visit, Made Easy.'}
        </h1>
        <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
          {lang === 'mr'
            ? 'येण्यासाठी कोणत्याही पूर्वपरवानगीची किंवा विशेष वेशभूषेची गरज नाही. बांधकरवाडी, कणकवली येथे येण्यापूर्वी उपयोगी माहिती खालीलप्रमाणे आहे.'
            : 'You do not need prior knowledge, special attire, or an appointment to walk in. Here is everything helpful to know before arriving at Bandhkarwadi, Kankavli.'}
        </p>
      </header>

      <SacredOrnament />

      {/* Location + Darshan Hours */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-8 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-blue-text)]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>
              {lang === 'mr'
                ? 'मंदिर पत्ता आणि संपर्क'
                : 'Temple Address & Contact'}
            </span>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              {t(TEMPLE_INFO.name, lang)}
            </h2>
            <p className="text-base text-[var(--text-primary)] font-semibold">
              {t(TEMPLE_INFO.addressLine1, lang)}
            </p>
            <p className="text-base text-[var(--text-secondary)]">
              {t(TEMPLE_INFO.addressLine2, lang)}, {t(TEMPLE_INFO.statePin, lang)}
            </p>
            <div className="pt-1 flex items-center gap-2 text-base">
              <Phone
                className="w-4 h-4 text-[var(--accent-saffron-text)]"
                aria-hidden="true"
              />
              <a
                href={TEMPLE_INFO.phoneHref}
                className="min-h-[44px] inline-flex items-center font-semibold text-[var(--text-primary)] hover:text-[var(--accent-saffron-text)] transition-colors tabular-nums"
              >
                {lang === 'mr' ? 'फोन: ' : 'Phone: '}
                {TEMPLE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div className="rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] p-4 text-sm text-[var(--text-secondary)] leading-relaxed">
            {lang === 'mr'
              ? 'महत्त्वाची खूण: कणकवली शहरातील बांधकरवाडी भागात शाळा क्र. २ जवळ. कणकवली रेल्वे स्टेशन व एसटी स्टँडवरून रिक्षाने सहज पोहोचता येते; अधिक माहितीसाठी '
              : 'Landmark note: Situated in Bandhkarwadi near School No. 2 in Kankavli town. Local auto-rickshaws from Kankavli Railway Station and ST Bus Stand know Bandhkarwadi; call '}
            <a
              href={TEMPLE_INFO.phoneHref}
              className="font-semibold text-[var(--accent-blue-text)] hover:underline tabular-nums inline-flex items-center min-h-[44px] px-1"
            >
              {TEMPLE_INFO.phoneShort}
            </a>
            {lang === 'mr'
              ? ' वर संपर्क साधा.'
              : ' if you need arrival guidance.'}
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={TEMPLE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[var(--accent-blue)] hover:bg-[var(--accent-blue-hover)] text-white text-sm font-semibold transition-colors"
            >
              {lang === 'mr' ? 'गुगल मॅप्सवर पहा' : 'Open in Google Maps'}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setShowMap((prev) => !prev)}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-gold)] text-sm font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {showMap
                ? lang === 'mr'
                  ? 'नकाशा लपवा'
                  : 'Hide Town Map'
                : lang === 'mr'
                ? 'कणकवली नकाशा पहा'
                : 'Show Kankavli Map'}
            </button>
            <button
              type="button"
              onClick={onOpenContactModal}
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent-saffron)] text-sm font-semibold text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              {lang === 'mr' ? 'भेट नियोजक उघडा' : 'Open Visit Planner'}
            </button>
          </div>

          {showMap && (
            <div className="rounded-2xl overflow-hidden border border-[#D4AF37]/40 bg-[var(--bg-elevated)]/40 mt-2">
              <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-[var(--border-subtle)] text-xs">
                <span className="font-medium text-[var(--text-primary)]">
                  Bandhkarwadi · Near School No. 2
                </span>
                <span className="text-[var(--text-secondary)]">OpenStreetMap</span>
              </div>
              <div className="h-64 bg-[var(--bg-elevated)]">
                <iframe
                  title={
                    lang === 'mr'
                      ? 'कणकवली शहर नकाशा'
                      : 'Kankavli town orientation map'
                  }
                  src={TEMPLE_INFO.osmEmbedUrl}
                  loading="lazy"
                  className="w-full h-full border-0 dark:brightness-[0.86] dark:contrast-[1.06]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Darshan Hours Card */}
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-saffron-text)]">
              <Clock className="w-4 h-4" aria-hidden="true" />
              <span>
                {lang === 'mr' ? 'दैनिक दर्शन वेळा' : 'Daily Darshan Timings'}
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              {lang === 'mr'
                ? 'सकाळ व सायंकाळ मंदिर वेळा'
                : 'Morning & Evening Sanctuary Hours'}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] p-5 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {lang === 'mr' ? 'सकाळचे सत्र' : 'Morning Session'}
                </p>
                <p className="tabular-nums text-xl font-semibold text-[var(--text-primary)]">
                  {t(TEMPLE_INFO.morningHours, lang)}
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {lang === 'mr'
                    ? 'शांत प्रार्थना व सकाळचे दर्शन'
                    : 'Quiet prayer, morning darshan & reflection'}
                </p>
              </div>

              <div className="rounded-xl bg-[var(--bg-elevated)]/70 border border-[var(--border-subtle)] p-5 space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {lang === 'mr' ? 'सायंकाळचे सत्र' : 'Evening Session'}
                </p>
                <p className="tabular-nums text-xl font-semibold text-[var(--text-primary)]">
                  {t(TEMPLE_INFO.eveningHours, lang)}
                </p>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {lang === 'mr'
                    ? 'सायंकाळची आरती व कीर्तन'
                    : 'Evening arati, kirtan & devotional atmosphere'}
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[var(--text-secondary)] border-t border-[var(--border-subtle)] pt-4 leading-relaxed">
            {t(TEMPLE_INFO.hoursDisclaimer, lang)}
          </p>
        </div>
      </section>

      {/* Reaching Kankavli */}
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] font-semibold text-[var(--accent-gold-text)]">
            {lang === 'mr' ? 'प्रवास मार्ग' : 'Travel Connections'}
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            {lang === 'mr'
              ? 'कणकवली (सिंधुदुर्ग) येथे कसे पोहोचावे'
              : 'Reaching Kankavli in Sindhudurg'}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-2.5">
            <Train
              className="w-5 h-5 text-[var(--accent-blue-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {lang === 'mr'
                ? 'रेल्वे मार्ग — कणकवली (KKW)'
                : 'By Rail — Kankavli (KKW)'}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'मुंबई, पुणे व गोव्याला जोडणाऱ्या कोकण रेल्वेवरील प्रमुख स्थानक. स्टेशनबाहेरून बांधकरवाडीसाठी रिक्षा सहज उपलब्ध असतात.'
                : 'Kankavli is a major station on the Konkan Railway line connecting Mumbai, Pune-area routes, and Goa. Auto-rickshaws are readily available outside the station for Bandhkarwadi.'}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-2.5">
            <Bus
              className="w-5 h-5 text-[var(--accent-saffron-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {lang === 'mr'
                ? 'रस्ता मार्ग — NH 66 व एसटी स्टँड'
                : 'By Road — NH 66 & ST Stand'}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'मुंबई-गोवा महामार्गावर (NH 66) वसलेले असून एसटी स्टँडवर नियमित बसेस येतात. चारचाकी वाहनांसाठी परिसरात पार्किंगची खात्री करावी.'
                : 'Located along the Mumbai–Goa Highway (NH 66) corridor with frequent MSRTC and regional buses into Kankavli ST Stand. Check neighborhood parking locally if arriving by car.'}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-2.5">
            <Plane
              className="w-5 h-5 text-[var(--accent-gold-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
              {lang === 'mr'
                ? 'विमान मार्ग — सिंधुदुर्ग (चिपी)'
                : 'By Air — Sindhudurg (Chipi)'}
            </h3>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'सिंधुदुर्ग विमानतळ (चिपी) येथून रस्तेमार्गे टॅक्सीने कणकवली शहरात येता येते. प्रवासापूर्वी टॅक्सी उपलब्धता तपासून घ्या.'
                : 'Sindhudurg Airport (Chipi) serves the district, with road taxi access via regional highways toward Kankavli town. Confirm local taxi availability prior to arrival.'}
            </p>
          </div>
        </div>
      </section>

      {/* First-Time Etiquette & Accessibility */}
      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/65 p-7 sm:p-10 space-y-6">
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
            {lang === 'mr'
              ? 'मंदिर शिष्टाचार व सोयी-सुविधा'
              : 'Simple Sanctuary Etiquette & Comfort Guide'}
          </h2>
          <p className="text-base text-[var(--text-secondary)]">
            {lang === 'mr'
              ? 'सभागृहातील शांतता जपण्यासाठी खालील साधे नियम पाळावेत.'
              : 'Nothing complicated—these thoughtful customs keep the prayer hall serene for every visitor.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-2">
            <Footprints
              className="w-5 h-5 text-[var(--accent-saffron-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              {lang === 'mr' ? 'चपला बाहेर काढा' : 'Footwear Outside'}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'प्रार्थना सभागृहात प्रवेश करण्यापूर्वी नेमलेल्या जागी चपला ठेवा.'
                : 'Please remove shoes neatly at the designated area before stepping onto the prayer hall floor.'}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-2">
            <Shirt
              className="w-5 h-5 text-[var(--accent-blue-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              {lang === 'mr' ? 'सभ्य वेशभूषा' : 'Modest Dress'}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'स्वच्छ, साधे आणि खांदे व गुडघे झाकतील असे कपडे अपेक्षित आहेत.'
                : 'Clean, modest traditional or neat casual clothing covering shoulders and knees is warmly appreciated.'}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-2">
            <VolumeX
              className="w-5 h-5 text-[var(--accent-gold-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              {lang === 'mr' ? 'फोन सायलेंट ठेवा' : 'Phones on Silent'}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'कीर्तन व प्रार्थनेत व्यत्यय येऊ नये म्हणून रिंगटोन बंद ठेवा.'
                : 'Kindly silence mobile ringtones inside the temple hall so kirtan and prayer remain undisturbed.'}
            </p>
          </div>

          <div className="rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-2">
            <CameraOff
              className="w-5 h-5 text-[var(--accent-maroon-text)]"
              aria-hidden="true"
            />
            <h3 className="font-serif text-lg font-semibold text-[var(--text-primary)]">
              {lang === 'mr' ? 'विवेकी छायाचित्रण' : 'Mindful Photography'}
            </h3>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              {lang === 'mr'
                ? 'आरतीदरम्यान फ्लॅश टाळा व स्वयंसेवकांना विचारूनच फोटो काढा.'
                : 'Avoid flash photography or intrusive video during arati; ask volunteers locally before photographing altar spaces.'}
            </p>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {lang === 'mr'
            ? 'सुलभ प्रवेश सूचना: ज्येष्ठ नागरिक किंवा विशेष बसण्याची व्यवस्था हवी असल्यास कृपया येण्यापूर्वी स्थानिक स्वयंसेवकांशी संपर्क साधा.'
            : 'Accessibility note: Bandhkarwadi center is a neighborhood space; seniors or guests needing step-free entry or seating assistance are encouraged to verify entrance access locally ahead of arrival.'}
        </p>
      </section>

      {/* First-Time Visitor FAQs Accordion */}
      <section className="max-w-4xl space-y-6">
        <h2 className="font-serif text-3xl font-semibold text-[var(--text-primary)]">
          {lang === 'mr'
            ? 'नेहमी विचारले जाणारे प्रश्न'
            : 'Frequently Asked Visitor Questions'}
        </h2>

        <div className="divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] overflow-hidden">
          {VISIT_FAQS.map((faq, idx) => {
            const isOpen = openFaqIdx === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[48px] text-left px-6 py-5 flex items-center justify-between gap-4 hover:bg-[var(--bg-elevated)]/40 transition-colors cursor-pointer"
                >
                  <span className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                    {t(faq.q, lang)}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`w-5 h-5 text-[var(--text-secondary)] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {t(faq.a, lang)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

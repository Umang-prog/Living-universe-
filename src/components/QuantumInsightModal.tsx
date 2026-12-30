import {useCallback, useEffect, useRef, useState, type TouchEvent} from 'react';
import {BookOpen, Sparkles, X} from 'lucide-react';
import {motion, AnimatePresence} from 'motion/react';
import type {ArchiveEntry} from '../types/universe';
import {useLanguage} from '../context/LanguageContext';
import {useTheme} from '../context/ThemeContext';
import {CyberVedicFrame, SacredMandalaCrest} from './HudFrame';
import {ResilientImage} from './ResilientImage';

interface QuantumInsightModalProps {
  entry: ArchiveEntry | null;
  isOpen: boolean;
  onClose: () => void;
  onOpenReader: (entry: ArchiveEntry) => void;
}

export function QuantumInsightModal({
  entry,
  isOpen,
  onClose,
  onOpenReader,
}: QuantumInsightModalProps) {
  const {language, t} = useLanguage();
  const {isVedicModern} = useTheme();
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const sheetRef = useRef<HTMLDivElement | null>(null);
  const dragActiveRef = useRef(false);
  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const startTimeRef = useRef(0);

  useEffect(() => {
    if (!isOpen) {
      setDragY(0);
      setIsDragging(false);
      dragActiveRef.current = false;
    }
  }, [isOpen]);

  const handleTouchStart = useCallback((e: TouchEvent) => {
    if (e.touches.length !== 1) return;
    if (typeof window !== 'undefined' && window.innerWidth >= 640) return;
    if (sheetRef.current && sheetRef.current.scrollTop > 2) {
      dragActiveRef.current = false;
      return;
    }
    const touch = e.touches[0];
    if (!touch) return;
    dragActiveRef.current = true;
    startXRef.current = touch.clientX;
    startYRef.current = touch.clientY;
    startTimeRef.current = Date.now();
  }, []);

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!dragActiveRef.current || e.touches.length !== 1) return;
      if (sheetRef.current && sheetRef.current.scrollTop > 2) {
        dragActiveRef.current = false;
        setIsDragging(false);
        setDragY(0);
        return;
      }
      const touch = e.touches[0];
      if (!touch) return;
      const dx = touch.clientX - startXRef.current;
      const dy = touch.clientY - startYRef.current;
      if (dy < -8 || (!isDragging && Math.abs(dx) > Math.abs(dy) * 1.1 && Math.abs(dx) > 10)) {
        dragActiveRef.current = false;
        setIsDragging(false);
        setDragY(0);
        return;
      }
      if (dy > 8) {
        setIsDragging(true);
        setDragY(Math.min(340, dy));
      }
    },
    [isDragging],
  );

  const handleTouchEnd = useCallback(() => {
    if (!dragActiveRef.current) return;
    dragActiveRef.current = false;
    const elapsed = Math.max(1, Date.now() - startTimeRef.current);
    const velocity = dragY / elapsed;
    const shouldDismiss = dragY > 84 || (velocity > 0.42 && dragY > 32);
    setIsDragging(false);
    if (shouldDismiss) {
      navigator.vibrate?.(10);
      setDragY(0);
      onClose();
    } else {
      setDragY(0);
    }
  }, [dragY, onClose]);

  if (!isOpen || !entry) return null;

  const isVanmaya = entry.realm === 'vanmaya';
  const tone = isVanmaya ? 'gold' : 'cyan';
  const title = language === 'hi' && entry.titleHi ? entry.titleHi : entry.title;
  const subtitle = language === 'hi' && entry.subtitleHi ? entry.subtitleHi : entry.subtitle;

  const getSynthesis = () => {
    if (
      entry.id.includes('nasadiya') ||
      entry.id.includes('rigveda') ||
      entry.category === 'vedas' ||
      entry.category === 'brahmana_aranyaka'
    ) {
      return {
        bridgeTitle: t('Cosmic Vacuum & Nāsadīya Resonance', 'ब्रह्माण्डीय निर्वात व नासदीय साम्य'),
        vedicPillar: t('Nāsadīya Sūkta (RV 10.129): "That One breathed breathless by its own nature."', 'नासदीय सूक्त (ऋग्वेद १०.१२९): "तत् एकम् अव्यातम् स्वधया आनीत्—वह एक तत्त्व बिना वायु के अपनी स्वधा से श्वास ले रहा था।"'),
        sciencePillar: t('Quantum Zero-Point Field: Vacuum fluctuations generating virtual particle pairs without external agency.', 'क्वांटम ज़ीरो-पॉइंट फील्ड: निर्वात के शून्य-बिन्दु दोलन जो बिना किसी बाह्य बल के आभासी कण युग्म उत्पन्न करते हैं।'),
        synthesis: t(
          'Both classical Vedic cosmology and modern quantum field theory converge on the astonishing realization that primordial reality is not inert emptiness, but a dynamic, self-organizing field pregnant with unmanifest potential.',
          'प्राचीन वैदिक ब्रह्माण्डिकी और आधुनिक क्वांटम क्षेत्र सिद्धांत दोनों इस अद्भुत सत्य पर मिलते हैं कि मूल वास्तविकता कोई जड़ शून्य नहीं, बल्कि अव्यक्त संभावनाओं से परिपूर्ण एक गतिशील और स्वतः-संगठन क्षेत्र है।'
        ),
      };
    }
    if (entry.category === 'vedangas' || entry.category === 'sutra_literature') {
      return {
        bridgeTitle: t('Vedic Formal Systems & Algorithmic Geometry', 'वैदिक सूत्र-पद्धति एवं गणितीय ज्यामिति'),
        vedicPillar: t('Pāṇini Aṣṭādhyāyī, Piṅgala Chandaḥ & Baudhāyana Śulba (1.48): Generative rules, binary combinatorics, and √2 geometry.', 'पाणिनीय अष्टाध्यायी, पिङ्गल छन्द व बौधायन शुल्व सूत्र (१.४८): संरचनात्मक नियम, द्वयाधारी गणित व √२ ज्यामिति।'),
        sciencePillar: t('Formal Grammar, Information Theory & Euclidean Geometry: Axiomatic rule compression and spatial invariance.', 'औपचारिक व्याकरण, सूचना सिद्धान्त एवं ज्यामिति: न्यूनतम सूत्रों में सम्पूर्ण प्रणाली का सटीक निरूपण।'),
        synthesis: t(
          'The Six Vedāṅgas and Kalpa Sūtras pioneered formal rule compression, phonetic taxonomy, astronomical timekeeping, and exact geometric proofs centuries before modern formal sciences.',
          'षड्वेदाङ्ग और सूत्र साहित्य ने ध्वनि-विज्ञान, औपचारिक व्याकरण, खगोल-गणना और ज्यामितीय प्रमेयों को सूत्र-शैली में संगठित कर ज्ञान-विज्ञान की अद्वितीय आधारशिला रखी।'
        ),
      };
    }
    if (entry.category === 'shad_darshana' || entry.category === 'itihasa') {
      return {
        bridgeTitle: t('Pramāṇa Logic, Dharma & Observer Consciousness', 'प्रमाण मीमांसा, धर्म एवं साक्षी चेतना'),
        vedicPillar: t('Ṣaḍ Darśana & Itihāsa: Unified inquiry spanning Sāṅkhya-Yoga psychology, Nyāya-Vaiśeṣika atomism, Vedānta & Bhagavad Gītā.', 'षड्दर्शन व इतिहास: सांख्य-योग मनोविज्ञान, न्याय-वैशेषिक परमाणुवाद, वेदान्त एवं भगवद्गीता का समग्र चिन्तन।'),
        sciencePillar: t('Scientific Epistemology & Systems Ethics: Rigorous empirical verification harmonized with human agency and clarity.', 'वैज्ञानिक ज्ञानमीमांसा व प्रणाली नीतिशास्त्र: प्रमाण-आधारित तर्क के साथ मानवीय कर्तव्य और चेतना का समन्वय।'),
        synthesis: t(
          'India’s Six Darśanas and Epics unite logical verification, atomic physics, and meditative self-inquiry into a cohesive vision of truth in action.',
          'भारत के षड्दर्शन और इतिहास महाकाव्य प्रमाण-आधारित तर्क, परमाणु चिन्तन और ध्यानात्मक आत्म-बोध को कर्मशील जीवन-दर्शन में एकाकार करते हैं।'
        ),
      };
    }
    if (entry.category === 'neuroscience' || entry.id.includes('brain')) {
      return {
        bridgeTitle: t('Predictive Processing & Advaita Witness Consciousness', 'पूर्वानुमान मस्तिष्क व अद्वैत साक्षी चेतना'),
        vedicPillar: t('Vedānta Sākṣin: The silent witness consciousness behind all mental projections and sensory constructs.', 'वेदान्त साक्षी चैतन्य: समस्त मानसिक प्रक्षेपों और संवेदी निर्मितियों के पीछे स्थित द्रष्टा एवं दृष्टा भाव।'),
        sciencePillar: t('Predictive Processing Framework: The brain as a hierarchical inference machine projecting controlled sensory hypotheses.', 'प्रेडिक्टिव प्रोसेसिंग ढाँचा: मस्तिष्क का एक पदानुक्रमित अनुमान इंजन के रूप में कार्य करना जो नियंत्रित संवेदी परिकल्पनाएँ प्रक्षेपित करता है।'),
        synthesis: t(
          'Modern cognitive science describes everyday perception as a "controlled hallucination" governed by top-down priors—mirroring classical epistemology which posits that objective reality is filtered through internal cognitive vrittis.',
          'आधुनिक संज्ञानात्मक विज्ञान सामान्य प्रत्यक्ष को शीर्ष-से-नीचे की पूर्व-धारणाओं द्वारा रचित "नियंत्रित भ्रम" बताता है—जो प्राचीन ज्ञानमीमांसा के उस सिद्धांत से मेल खाता है जहाँ बाह्य जगत चित्त की वृत्तियों से प्रच्छन्न होता है।'
        ),
      };
    }
    if (entry.category === 'biology' || entry.id.includes('morphogenesis')) {
      return {
        bridgeTitle: t('Morphogenetic Fields & Bioelectric Pattern Memory', 'आकारजनक क्षेत्र व जैविक विद्युत स्मृति'),
        vedicPillar: t('Vedic Ṛta & Sūkṣma Śarīra: Inherent self-ordering cosmic and biological formative order.', 'वैदिक ऋत एवं सूक्ष्म शरीर: प्रकृति और जीव में निहित स्वतः-व्यवस्थित आकारजनक और नियमबद्ध चेतना।'),
        sciencePillar: t('Developmental Bioelectricity & Turing Morphogenesis: Reaction-diffusion and voltage gradients directing anatomical form.', 'विकासात्मक जैव-विद्युत व ट्यूरिंग आकारजनन: रासायनिक विसरण और वोल्टेज प्रवणता जो शारीरिक आकार का निर्धारण करती हैं।'),
        synthesis: t(
          'Organismal form does not reside statically in genomic DNA; it emerges through dynamic bioelectric and reaction-diffusion fields, echoing the classical view of formative template fields guiding living growth.',
          'जीव का शारीरिक आकार केवल डीएनए में स्थतिक रूप से नहीं रहता; यह गतिशील जैव-विद्युत और प्रतिक्रिया-विसरण क्षेत्रों से प्रकट होता है, जो आकार देने वाले सांचे के प्राचीन सिद्धांतों की याद दिलाता है।'
        ),
      };
    }
    return {
      bridgeTitle: t('Epistemological Convergence', 'ज्ञानमीमांसिक एवं प्रायोगिक साम्य'),
      vedicPillar: language === 'hi' && entry.subtitleHi ? entry.subtitleHi : entry.subtitle,
      sciencePillar: language === 'hi' && entry.titleHi ? entry.titleHi : entry.title,
      synthesis: t(
        'An integrated exploration connecting empirical investigation with profound classical Sanskrit epistemology.',
        'प्रायोगिक अनुसंधान और गहन शास्त्रीय संस्कृत ज्ञानमीमांसा को जोड़ने वाला एक एकीकृत अन्वेषण।'
      ),
    };
  };

  const insight = getSynthesis();

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        onClick={onClose}
        className={`fixed inset-0 z-[70] flex items-end justify-center p-0 backdrop-blur-xl sm:items-center sm:p-6 ${
          isVedicModern ? 'bg-[#1C1B18]/45' : 'bg-[#03050A]/85'
        }`}
      >
        <motion.div
          ref={sheetRef}
          initial={{opacity: 0, y: 40}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: 40}}
          transition={{type: 'spring', stiffness: 360, damping: 34}}
          onClick={(e) => e.stopPropagation()}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          style={{
            transform: dragY > 0 ? `translate3d(0, ${dragY}px, 0)` : undefined,
            transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className={`relative max-h-[88dvh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-t-[28px] border-t border-x p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] sm:rounded-3xl sm:border sm:p-8 ${
            isVedicModern
              ? 'border-[#D5C9B6] bg-[#FBF9F4] text-[#1C1B18] shadow-[0_-18px_52px_rgba(28,27,24,0.2)] sm:shadow-[0_28px_72px_rgba(28,27,24,0.22)]'
              : `bg-[#080C16] shadow-[0_-20px_64px_rgba(0,0,0,0.85)] sm:shadow-[0_30px_90px_rgba(0,0,0,0.9)] ${
                  isVanmaya ? 'border-[#F2B84B]/50' : 'border-[#38D4FF]/50'
                }`
          }`}
        >
          <div className="mb-3 flex justify-center sm:hidden" aria-hidden="true">
            <div
              className={`h-1 rounded-full transition-all ${isDragging ? 'w-12 opacity-90' : 'w-10'} ${
                isVedicModern ? 'bg-[#C4B497]' : 'bg-white/25'
              }`}
            />
          </div>
          <CyberVedicFrame tone={tone} activeTrails={!isVedicModern} corners="ornate" />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <SacredMandalaCrest size="sm" tone={tone} spinning />
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                    isVedicModern
                      ? isVanmaya
                        ? 'text-[#8A6529]'
                        : 'text-[#154734]'
                      : isVanmaya
                        ? 'text-[#F5C96B]'
                        : 'text-[#7CE4FF]'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t('Quantum Insight Synthesis', 'क्वांटम इन्साइट संश्लेषण')}</span>
                </span>
                <h3
                  className={`font-display text-xl font-bold sm:text-2xl mt-0.5 ${
                    isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                  }`}
                >
                  {insight.bridgeTitle}
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                isVedicModern
                  ? 'border-[#D5C9B6] bg-[#F3EDE0] text-[#5C564D] hover:text-[#1C1B18]'
                  : 'border-white/[0.15] bg-white/[0.04] text-[#A8B4C8] hover:text-white'
              }`}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div
            className={`relative z-10 mt-5 overflow-hidden rounded-2xl border ${
              isVedicModern
                ? 'border-[#DCD2C1] bg-[#F4EFE4]'
                : 'border-white/[0.12] bg-[#04070E]'
            }`}
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden">
              <ResilientImage
                src={entry.imageUrl}
                alt={entry.imageAlt}
                objectPosition={entry.imageFocus || 'center'}
                fallbackTitle={title}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className={
                  isVedicModern
                    ? 'absolute inset-0 bg-gradient-to-t from-[#1C1B18]/40 via-transparent to-transparent'
                    : 'absolute inset-0 bg-gradient-to-t from-[#080C16] via-[#080C16]/40 to-transparent'
                }
              />
            </div>
            <div className="p-4">
              <span
                className={`font-mono text-xs ${
                  isVedicModern ? 'text-[#154734]' : 'text-[#82E2FF]'
                }`}
              >
                {entry.indexLabel} ◇ {language === 'hi' && entry.categoryLabelHi ? entry.categoryLabelHi : entry.categoryLabel}
              </span>
              <h4
                className={`font-display text-lg font-bold mt-0.5 ${
                  isVedicModern ? 'text-[#1C1B18]' : 'text-[#FFF8EC]'
                }`}
              >
                {title}
              </h4>
              <p
                className={`mt-1 text-xs line-clamp-2 ${
                  isVedicModern ? 'text-[#524D44]' : 'text-[#C2CCE0]'
                }`}
              >
                {subtitle}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-5 space-y-4 text-xs sm:text-sm">
            <div
              className={`rounded-2xl border p-4 ${
                isVedicModern
                  ? 'border-[#D5C5A8] bg-[#F6EFE2]'
                  : 'border-[#F2B84B]/30 bg-[#120D07]/80'
              }`}
            >
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                  isVedicModern ? 'text-[#8A6529]' : 'text-[#F5C96B]'
                }`}
              >
                {t('Classical / Vedic Epistemology', 'शास्त्रीय एवं वैदिक ज्ञानमीमांसा')}
              </span>
              <p
                className={`mt-1.5 font-devanagari text-xs sm:text-sm leading-relaxed ${
                  isVedicModern ? 'text-[#2D261C]' : 'text-[#FFEABF]'
                }`}
              >
                {insight.vedicPillar}
              </p>
            </div>

            <div
              className={`rounded-2xl border p-4 ${
                isVedicModern
                  ? 'border-[#C2D4CA] bg-[#EDF4F0]'
                  : 'border-[#38D4FF]/30 bg-[#06111D]/80'
              }`}
            >
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                  isVedicModern ? 'text-[#154734]' : 'text-[#7CE4FF]'
                }`}
              >
                {t('Modern Empirical Science', 'आधुनिक प्रायोगिक विज्ञान')}
              </span>
              <p
                className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                  isVedicModern ? 'text-[#1E332B]' : 'text-[#D4F4FF]'
                }`}
              >
                {insight.sciencePillar}
              </p>
            </div>

            <div
              className={`rounded-2xl border p-4 ${
                isVedicModern
                  ? 'border-[#DED5C5] bg-[#F3EDE0]'
                  : 'border-white/[0.12] bg-white/[0.04]'
              }`}
            >
              <span
                className={`font-mono text-[11px] font-semibold uppercase tracking-wider ${
                  isVedicModern ? 'text-[#1C1B18]' : 'text-white'
                }`}
              >
                {t('Synthesized Bridge', 'एकीकृत दार्शनिक पुल')}
              </span>
              <p
                className={`mt-1.5 text-xs sm:text-sm leading-relaxed ${
                  isVedicModern ? 'text-[#3D3932]' : 'text-[#E2E8F8]'
                }`}
              >
                {insight.synthesis}
              </p>
            </div>
          </div>

          <div className="relative z-10 mt-6 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenReader(entry);
              }}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-xl border px-6 py-2.5 text-xs font-bold transition-all shadow-sm ${
                isVedicModern
                  ? 'border-[#154734] bg-[#154734] text-[#FBF9F4] hover:bg-[#103829]'
                  : isVanmaya
                    ? 'border-[#F2B84B]/60 bg-gradient-to-r from-[#F2B84B] to-[#C88826] text-[#110C04] hover:shadow-[0_0_20px_rgba(242,184,75,0.4)]'
                    : 'border-[#38D4FF]/60 bg-gradient-to-r from-[#38D4FF] to-[#1491C7] text-[#050B14] hover:shadow-[0_0_20px_rgba(56,212,255,0.4)]'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              <span>{t('Open Full Reader Chamber', 'पूर्ण अध्ययन कक्ष खोलें')}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

import {
  buildBookIntroduction,
  buildDeepLiteraryChapters,
  type DeepChapterInput,
  type EnrichedBookChapter,
  type LiterarySection,
} from './books/longFormProseEngine';

export type {EnrichedBookChapter, LiterarySection};

export type LearningBookDomain =
  | 'all'
  | 'intention-mindset'
  | 'emotional-mastery'
  | 'human-psychology'
  | 'purpose-longevity'
  | 'strategic-dynamics'
  | 'habit-architecture';

export type LearningBookChapter = EnrichedBookChapter;

interface RawLearningBook {
  id: string;
  domain: Exclude<LearningBookDomain, 'all'>;
  domainLabel: string;
  domainLabelHi: string;
  seriesTag: string;
  seriesTagHi: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  tagline: string;
  taglineHi: string;
  readTime: string;
  readTimeHi: string;
  difficulty: string;
  difficultyHi: string;
  coverImageUrl: string;
  coverImageAlt: string;
  accentColor: string;
  secondaryColor: string;
  coverSymbol:
    | 'compass'
    | 'prism'
    | 'labyrinth'
    | 'bonsai'
    | 'chess'
    | 'lattice'
    | 'hourglass'
    | 'mirror'
    | 'anchor'
    | 'flame'
    | 'neural'
    | 'lotus';
  overview: string;
  overviewHi: string;
  corePillars: string[];
  corePillarsHi: string[];
  chapters: DeepChapterInput[];
}

export interface LearningBook extends Omit<RawLearningBook, 'chapters'> {
  editorialImprint: string;
  editorialImprintHi: string;
  authorPersona: string;
  authorPersonaHi: string;
  editionNote: string;
  editionNoteHi: string;
  introduction: string[];
  introductionHi: string[];
  totalWords: number;
  chapters: EnrichedBookChapter[];
}

export const LEARNING_BOOK_DOMAINS: Array<{
  id: LearningBookDomain;
  label: string;
  labelHi: string;
  description: string;
  descriptionHi: string;
}> = [
  {
    id: 'all',
    label: 'All Learning Books',
    labelHi: 'समस्त ज्ञान पुस्तकें',
    description: 'Complete collection of independent bilingual learning books across mindset, emotions, psychology, purpose, strategy, and habits.',
    descriptionHi: 'मनोविज्ञान, भावनात्मक सन्तुलन, संकल्प-शक्ति, जीवन-उद्देश्य, रणनीति और आदत-निर्माण पर मौलिक द्विभाषी अध्ययन पुस्तकों का संपूर्ण संग्रह।',
  },
  {
    id: 'intention-mindset',
    label: 'Intention & Cognitive Priming',
    labelHi: 'संकल्प एवं मानसिक आकर्षण',
    description: 'Attention filtering, intentional mindset, gratitude feedback loops, and agency-driven goal realization.',
    descriptionHi: 'ध्यान-केन्द्रण, सकारात्मक संकल्प, कृतज्ञता चक्र और लक्ष्य-प्राप्ति का व्यावहारिक मनोविज्ञान।',
  },
  {
    id: 'emotional-mastery',
    label: 'Emotional Regulation & Clarity',
    labelHi: 'भावनात्मक सन्तुलन एवं आत्म-नियन्त्रण',
    description: 'Understanding emotional triggers, calming overthinking, affect regulation, and resilient self-command.',
    descriptionHi: 'भावनात्मक प्रतिक्रियाओं को समझना, अति-चिन्तन (Overthinking) से मुक्ति और आन्तरिक स्थिरता।',
  },
  {
    id: 'human-psychology',
    label: 'Human Psychology & Behaviour',
    labelHi: 'मानव मनोविज्ञान एवं व्यवहार',
    description: 'Cognitive biases, decision architecture, subconscious drivers, social dynamics, and mental models.',
    descriptionHi: 'संज्ञानात्मक पूर्वाग्रह, निर्णय प्रक्रिया, अवचेतन मन की कार्यप्रणाली और सामाजिक व्यवहार का गहरा विश्लेषण।',
  },
  {
    id: 'purpose-longevity',
    label: 'Purposeful Living & Flow',
    labelHi: 'सार्थक जीवन, प्रवाह एवं दीर्घायु',
    description: 'Aligning daily craft, joyful vitality, community contribution, and unhurried presence.',
    descriptionHi: 'दैनिक कर्म, आन्तरिक आनन्द, सामाजिक उपयोगिता और सहज प्रवाह (Flow) का सन्तुलित जीवन-दर्शन।',
  },
  {
    id: 'strategic-dynamics',
    label: 'Strategic Wisdom & Social Dynamics',
    labelHi: 'रणनीतिक कौशल एवं सामाजिक गतिशीलता',
    description: 'Situational awareness, boundary protection, ethical negotiation, leverage, and composure under pressure.',
    descriptionHi: 'परिस्थितिजन्य समझ, संवाद में सन्तुलन, कूटनीतिक विवेक और दबाव में अविचलित रहने की कला।',
  },
  {
    id: 'habit-architecture',
    label: 'Micro-Habits & Behavioural Systems',
    labelHi: 'सूक्ष्म आदतें एवं व्यवहार तन्त्र',
    description: 'Cue-routine engineering, friction design, identity-aligned habits, and daily compounding growth.',
    descriptionHi: 'सूक्ष्म आदतों का निर्माण, वातावरण डिज़ाइन, पहचान-आधारित अनुशासन और निरन्तर प्रगति का विज्ञान।',
  },
];

const RAW_LEARNING_BOOKS: RawLearningBook[] = [
  {
    id: 'book-resonant-intention',
    domain: 'intention-mindset',
    domainLabel: 'Intention & Cognitive Priming',
    domainLabelHi: 'संकल्प एवं मानसिक आकर्षण',
    seriesTag: 'Conscious Agency Series · Vol. I',
    seriesTagHi: 'सचेत संकल्प श्रृंखला · खण्ड १',
    title: 'The Architecture of Resonant Intention',
    titleHi: 'संकल्प-ऊर्जा और मानसिक आकर्षण का विज्ञान',
    subtitle: 'How Focused Attention, Expectancy, and Aligned Action Shape Reality',
    subtitleHi: 'एकाग्र ध्यान, सकारात्मक अपेक्षा और सचेत कर्म से जीवन-निर्माण की स्वतंत्र मार्गदर्शिका',
    tagline: 'Train your perceptual filters to recognize opportunity and convert mental clarity into tangible outcomes.',
    taglineHi: 'अपने मस्तिष्क की ध्यान-प्रणाली को अवसरों की पहचान और स्पष्ट संकल्प को ठोस परिणामों में बदलने के लिए प्रशिक्षित करें।',
    readTime: '45 min study',
    readTimeHi: '४५ मिनट अध्ययन',
    difficulty: 'Foundational → Advanced',
    difficultyHi: 'सरल से उन्नत स्तर',
    coverImageUrl: '/src/assets/images/lib_intention_prism_1796116896895.webp',
    coverImageAlt: 'Golden cosmic nebula and geometric light rays symbolizing focused human intention',
    accentColor: '#F2B84B',
    secondaryColor: '#FF8A3D',
    coverSymbol: 'compass',
    overview:
      'An independent educational exploration of how human intention interacts with perception, emotional state, and behavioral execution. Rather than treating desire as passive wishing, this book unpacks the cognitive mechanisms of selective attention, expectancy effects, and disciplined action.',
    overviewHi:
      'यह मौलिक अध्ययन पुस्तक स्पष्ट करती है कि मनुष्य का संकल्प उसकी दृष्टि, भावनात्मक स्थिति और कर्म-क्षमता को कैसे प्रभावित करता है। यह केवल कल्पना करने के बजाय चयनात्मक ध्यान (Selective Attention), अपेक्षा-प्रभाव और अनुशासित प्रयास के व्यावहारिक विज्ञान को सरल व गहन रूप में प्रस्तुत करती है।',
    corePillars: [
      'Perceptual Filtering & Reticular Activation',
      'Emotional Coherence vs. Scarcity Loops',
      ' Mental Rehearsal & Motor Priming',
      'Aligned Execution & Feedback Calibration',
    ],
    corePillarsHi: [
      'चयनात्मक ध्यान और अवसर-पहचान तन्त्र',
      'भावनात्मक सामंजस्य बनाम अभाव की मानसिकता',
      'मानसिक पूर्वाभ्यास और न्यूरो-प्राइमिंग',
      'संकल्प के अनुरूप ठोस कर्म और सुधार चक्र',
    ],
    chapters: [
      {
        id: 'ri-ch-1',
        chapterNumber: 1,
        title: 'The Perceptual Lighthouse: Why You Find What You Focus On',
        titleHi: 'दृष्टि का प्रकाश-स्तम्भ: हम वही क्यों पाते हैं जिस पर ध्यान टिकाते हैं',
        subtitle: 'Understanding selective attention and mental priming in daily life',
        subtitleHi: 'दैनिक जीवन में चयनात्मक ध्यान और मानसिक प्राइमिंग की भूमिका',
        corePrinciple: 'Attention acts as a spotlight that filters billions of sensory inputs into actionable opportunities.',
        corePrincipleHi: 'हमारा ध्यान एक ऐसे प्रकाश-स्तम्भ की तरह है जो अनगिनत सूचनाओं में से केवल उन्हीं अवसरों को उजागर करता है जिन्हें हम भीतर से खोज रहे होते हैं।',
        simplifiedExplanation:
          'Every second, your senses receive far more information than your conscious mind can process. To prevent overload, your brain uses an internal filter that prioritizes whatever you repeatedly think about, fear, or value. When you set a clear, vivid intention, you are programming this internal filter to notice conversations, tools, and openings that were previously invisible to you.',
        simplifiedExplanationHi:
          'प्रत्येक क्षण हमारे मस्तिष्क को इतनी सूचनाएँ मिलती हैं कि वह उन सभी को एक साथ नहीं समझ सकता। इसलिए मस्तिष्क एक आन्तरिक छलनी (Filter) का उपयोग करता है। हम जिस विचार, लक्ष्य या भय को बार-बार दोहराते हैं, मस्तिष्क उसे महत्वपूर्ण मान लेता है। जब आप कोई स्पष्ट और सकारात्मक संकल्प लेते हैं, तो आपका मन आसपास के उन अवसरों, संसाधनों और संकेतों को तुरंत पहचानने लगता है जो पहले आपकी आँखों के सामने होते हुए भी अनदेखे रह जाते थे।',
        advancedExplanation:
          'From a cognitive neuroscience perspective, top-down attentional control modulates sensory cortices through frontoparietal networks and the reticular activating system (RAS). High-clarity goals create persistent working-memory templates—often called "attentional sets." When environmental stimuli match these templates, neural salience networks fire rapidly, lowering the threshold for conscious awareness and decision initiation.',
        advancedExplanationHi:
          'संज्ञानात्मक तंत्रिका-विज्ञान (Cognitive Neuroscience) के दृष्टिकोण से, जब हम किसी लक्ष्य को स्पष्ट रूप से परिभाषित करते हैं, तो हमारा प्रीफ्रंटल कॉर्टेक्स और रेटिकुलर एक्टिवेटिंग सिस्टम (RAS) एक "अटेंशनल टेम्पलेट" तैयार करते हैं। यह तंत्र संवेदी संकेतों की प्राथमिकता बदल देता है। परिणामस्वरूप, वातावरण में उपस्थित सूक्ष्म संभावनाएँ भी हमारे सचेत ध्यान (Salience Network) को सक्रिय कर देती हैं और निर्णय लेने की गति बढ़ जाती है।',
        originalExample:
          'Consider Aravind, an independent textile designer who spent two years complaining that local markets only cared about cheap mass imports. Once he shifted his explicit daily focus to "discovering 50 patrons who value heirloom handloom craft," he noticed a boutique architectural firm on his usual commute that curated sustainable interiors—leading to his first major commission.',
        originalExampleHi:
          'उदाहरण के लिए, अरविन्द नामक एक हथकरघा डिज़ाइनर दो वर्षों तक यही सोचता रहा कि बाज़ार में केवल सस्ते मशीनी कपड़ों की माँग है। जब उसने अपनी मानसिक दिशा बदली और यह स्पष्ट संकल्प लिया कि "मुझे ऐसे ५० कला-प्रेमी खोजने हैं जो पारम्परिक बुनाई का सम्मान करते हैं," तो उसे अपने ही प्रतिदिन के रास्ते में एक इंटीरियर आर्किटेक्चर स्टूडियो दिखाई दिया जो टिकाऊ हस्तशिल्प की तलाश में था। वहीं से उसे अपना पहला बड़ा कार्यादेश मिला।',
        practicalApplication: [
          'Write your primary 90-day intention as a concrete observable outcome rather than a vague wish.',
          'Eliminate morning input clutter for the first 30 minutes after waking to protect attentional priming.',
          'Collect three pieces of real-world evidence each evening that align with your chosen direction.',
        ],
        practicalApplicationHi: [
          'अपने ९०-दिवसीय मुख्य संकल्प को किसी अस्पष्ट इच्छा के बजाय स्पष्ट और दृश्य परिणाम के रूप में लिखें।',
          'जागने के बाद पहले ३० मिनट तक अनावश्यक डिजिटल सूचनाओं से दूर रहें ताकि मस्तिष्क की प्राइमिंग सुरक्षित रहे।',
          'प्रतिदिन रात्रि में ऐसे तीन वास्तविक अनुभव दर्ज करें जो आपके चुने हुए लक्ष्य की दिशा में प्रगति दर्शाते हों।',
        ],
        exerciseTitle: 'The 72-Hour Salience Calibration',
        exerciseTitleHi: '७२-घण्टे का ध्यान-केन्द्रण प्रयोग',
        exercisePrompt:
          'Define one specific skill or opportunity you want to cultivate this month. For the next 72 hours, carry a small notebook and record every unexpected resource, idea, or conversation related to it that crosses your path.',
        exercisePromptHi:
          'इस माह आप जिस एक विशेष कौशल या अवसर को विकसित करना चाहते हैं, उसे स्पष्ट लिखें। अगले ७२ घण्टों तक एक डायरी साथ रखें और उस विषय से जुड़े हर नए विचार, संवाद या अवसर को तुरंत लिखें जो आपके सामने आता है।',
      },
      {
        id: 'ri-ch-2',
        chapterNumber: 2,
        title: 'Breaking the Scarcity Echo: Emotional Tone and Expectancy',
        titleHi: 'अभाव के चक्रव्यूह से मुक्ति: भावनात्मक ऊर्जा और अपेक्षा का प्रभाव',
        subtitle: 'Why wishing from anxiety reinforces the feeling of lack',
        subtitleHi: 'भय या बेचैनी से की गई कामना क्यों विपरीत परिणाम देती है',
        corePrinciple: 'Your dominant emotional state determines whether you act with creative boldness or defensive hesitation.',
        corePrincipleHi: 'आपकी प्रमुख भावनात्मक स्थिति यह तय करती है कि आप रचनात्मक आत्मविश्वास से कदम बढ़ाएँगे या भयवश संकोच में घिरे रहेंगे।',
        simplifiedExplanation:
          'Many people repeat positive statements on the surface while feeling deep anxiety or unworthiness underneath. When your internal feeling is "I do not have enough," your behavior subtly reflects desperation—you rush decisions, misread social cues, or quit at the first obstacle. Cultivating genuine gratitude for what already works shifts your nervous system from threat mode into creative exploration.',
        simplifiedExplanationHi:
          'अक्सर लोग ऊपर से सकारात्मक वाक्य बोलते हैं, किन्तु उनके भीतर गहरा डर, अधूरापन या संशय बना रहता है। जब भीतर यह भाव हो कि "मेरे पास पर्याप्त नहीं है," तो व्यवहार में हड़बड़ी और असुरक्षा झलकने लगती है। इसके विपरीत, जब आप वर्तमान में उपलब्ध संसाधनों के प्रति सच्ची कृतज्ञता अनुभव करते हैं, तो आपका तंत्रिका-तंत्र भय की अवस्था से निकलकर रचनात्मक उत्साह में आ जाता है।',
        advancedExplanation:
          'Affective neuroscience demonstrates that chronic scarcity framing elevates cortisol and narrows cognitive bandwidth—a phenomenon known as tunneling. Conversely, authentic appreciation and self-efficacy expectancy activate parasympathetic regulation and dopaminergic approach circuits, broadening problem-solving flexibility and social rapport.',
        advancedExplanationHi:
          'भावनात्मक तंत्रिका-विज्ञान के अनुसार, निरन्तर अभाव या चिन्ता में रहने से कॉर्टिसोल का स्तर बढ़ता है और मस्तिष्क की सोचने की क्षमता संकुचित (Tunneling Effect) हो जाती है। वहीं, प्रामाणिक कृतज्ञता और आत्म-विश्वास पैरासिम्पैथेटिक तंत्र को सक्रिय करते हैं तथा डोपामाइन-आधारित प्रेरणा चक्र को बल देते हैं, जिससे जटिल समस्याओं का समाधान खोजना सहज हो जाता है।',
        originalExample:
          'Meera prepared for job interviews by repeating "I must get this role or I am ruined," which made her voice rigid and defensive. When she shifted her pre-interview ritual to reviewing three past problems she had solved creatively, her posture relaxed and she engaged the panel as a collaborative peer.',
        originalExampleHi:
          'मीरा जब भी साक्षात्कार के लिए जाती थी, तो मन में सोचती थी कि "यदि यह नौकरी नहीं मिली तो सब समाप्त हो जाएगा।" इस दबाव के कारण उसकी वाणी में तनाव आ जाता था। जब उसने साक्षात्कार से पूर्व अपनी पिछली तीन सफल समस्या-समाधान उपलब्धियों को कृतज्ञता के साथ याद करने का अभ्यास अपनाया, तो उसका आत्मविश्वास सहज हो गया और उसने विशेषज्ञों से बराबरी के स्तर पर संवाद किया।',
        practicalApplication: [
          'Replace "I desperately need..." with "I am actively building and ready to contribute..."',
          'Practice a 3-minute physiological sigh and gratitude inventory before high-stakes work.',
          'Audit your self-talk for hidden scarcity assumptions after setbacks.',
        ],
        practicalApplicationHi: [
          '"मुझे किसी भी तरह यह चाहिए..." के स्थान पर "मैं इसके लिए सक्षम बन रहा हूँ और योगदान देने को तैयार हूँ" का भाव अपनाएँ।',
          'किसी भी महत्वपूर्ण कार्य से पूर्व ३ मिनट गहरी श्वास लें और अपनी तीन वर्तमान शक्तियों के प्रति कृतज्ञता व्यक्त करें।',
          'असफलता या विलम्ब के समय अपने आन्तरिक संवाद की जाँच करें कि कहीं उसमें अभाव की भाषा तो नहीं है।',
        ],
        exerciseTitle: 'The Scarcity-to-Sufficiency Reframe',
        exerciseTitleHi: 'अभाव से पूर्णता की ओर रूपान्तरण अभ्यास',
        exercisePrompt:
          'List three goals you currently feel anxious about. Next to each, write the hidden fear driving the anxiety, and then rewrite the goal from a state of calm preparedness and existing capability.',
        exercisePromptHi:
          'ऐसे तीन लक्ष्य लिखें जिन्हें लेकर आप अभी तनाव महसूस करते हैं। प्रत्येक के सामने उस छिपे हुए डर को लिखें जो तनाव पैदा कर रहा है, और फिर शांत आत्मविश्वास तथा अपनी वर्तमान क्षमता के आधार पर उस संकल्प को पुनः लिखें।',
      },
      {
        id: 'ri-ch-3',
        chapterNumber: 3,
        title: 'Cognitive Rehearsal and the Bridge of Action',
        titleHi: 'मानसिक पूर्वाभ्यास और कर्म का सेतु',
        subtitle: 'Combining multisensory visualization with disciplined daily execution',
        subtitleHi: 'बहु-संवेदी मानसिक चित्रण और अनुशासित दैनिक प्रयास का समन्वय',
        corePrinciple: 'Visualization is most powerful when it rehearses the process and resilience required, not merely the trophy.',
        corePrincipleHi: 'मानसिक चित्रण तभी सर्वाधिक शक्तिशाली होता है जब उसमें केवल अंतिम पुरस्कार ही नहीं, बल्कि पूरी प्रक्रिया और चुनौतियों से उबरने का पूर्वाभ्यास शामिल हो।',
        simplifiedExplanation:
          'Picturing only a effortless fantasy can sometimes trick the brain into feeling it has already crossed the finish line, reducing actual effort. Effective mental rehearsal pictures both the desired destination and the concrete steps—feeling yourself staying calm during difficulties, solving obstacles, and executing your daily craft with excellence.',
        simplifiedExplanationHi:
          'केवल बिना श्रम के सफलता की कल्पना करने से कई बार मस्तिष्क को यह भ्रम हो जाता है कि लक्ष्य पहले ही मिल चुका है, जिससे कर्म की ऊर्जा घट जाती है। सच्चा और प्रभावी मानसिक पूर्वाभ्यास वह है जिसमें आप लक्ष्य के साथ-साथ अपनी दैनिक मेहनत, बाधाओं के बीच धैर्य बनाए रखने और कुशलतापूर्वक कार्य पूरा करने का भी सजीव चित्रण करते हैं।',
        advancedExplanation:
          'Empirical research on mental contrasting (WOOP: Wish, Outcome, Obstacle, Plan) and motor imagery shows that simulating both the target outcome and the implementation intentions ("If obstacle X arises, I will execute response Y") recruits premotor and prefrontal circuits, dramatically increasing follow-through.',
        advancedExplanationHi:
          'मनोवैज्ञानिक शोध (Mental Contrasting एवं Implementation Intentions) सिद्ध करते हैं कि जब व्यक्ति इच्छित परिणाम के साथ-साथ संभावित बाधाओं और उनके समाधान ("यदि बाधा X आएगी, तो मैं कदम Y उठाऊँगा") का मानसिक अभ्यास करता है, तो मस्तिष्क के प्री-मोटर और कार्यकारी क्षेत्र पहले से तैयार हो जाते हैं। इससे लक्ष्य-प्राप्ति की संभावना कई गुना बढ़ जाती है।',
        originalExample:
          'Before launching her community health clinic, Dr. Nandini spent ten minutes each morning visualizing not just a full waiting room, but also how she would calmly handle supply delays, skeptical patients, and long administrative evenings.',
        originalExampleHi:
          'अपना सामुदायिक स्वास्थ्य केन्द्र प्रारम्भ करने से पूर्व डॉ. नन्दिनी प्रतिदिन प्रातः १० मिनट केवल भरे हुए क्लिनिक की ही कल्पना नहीं करती थीं, बल्कि यह भी स्पष्ट देखती थीं कि सामग्री में देरी होने या कठिन रोगियों के आने पर वे कितनी शान्ति और कुशलता से समाधान निकालेंगी।',
        practicalApplication: [
          'Spend 5 minutes visualizing the joyful completion of your goal, followed immediately by 5 minutes rehearsing today’s exact work block.',
          'Create three "If-Then" responses for your most common daily distractions.',
          'Anchor every visualization session with one immediate physical action within 10 minutes.',
        ],
        practicalApplicationHi: [
          '५ मिनट लक्ष्य की सफल पूर्णता का अनुभव करें और उसके तुरंत बाद ५ मिनट आज किए जाने वाले ठोस कार्य की प्रक्रिया का मानसिक पूर्वाभ्यास करें।',
          'अपनी तीन सबसे बड़ी दैनिक बाधाओं के लिए "यदि-तो" (If-Then) समाधान पहले से तय रखें।',
          'प्रत्येक मानसिक संकल्प के १० मिनट के भीतर उससे जुड़ा कोई एक वास्तविक भौतिक कदम अवश्य उठाएँ।',
        ],
        exerciseTitle: 'Process-Anchored Mental Blueprint',
        exerciseTitleHi: 'प्रक्रिया-आधारित मानसिक ब्लूप्रिंट',
        exercisePrompt:
          'Write down your most important project. Describe: (1) The exact sensory feel of completing it, (2) The two hardest obstacles likely to appear, and (3) Your pre-decided response to each obstacle.',
        exercisePromptHi:
          'अपनी सबसे महत्वपूर्ण परियोजना का नाम लिखें। अब तीन बिन्दु स्पष्ट करें: (१) उसके पूर्ण होने पर आपको कैसा अनुभव होगा, (२) मार्ग में आने वाली दो संभावित बड़ी चुनौतियाँ कौन-सी हैं, और (३) उन चुनौतियों के आने पर आपकी पूर्व-निर्धारित प्रतिक्रिया क्या होगी।',
      },
    ],
  },
  {
    id: 'book-radiant-gratitude-field',
    domain: 'intention-mindset',
    domainLabel: 'Intention & Cognitive Priming',
    domainLabelHi: 'संकल्प एवं मानसिक आकर्षण',
    seriesTag: 'Conscious Agency Series · Vol. II',
    seriesTagHi: 'सचेत संकल्प श्रृंखला · खण्ड २',
    title: 'The Alchemical Momentum of Appreciation',
    titleHi: 'कृतज्ञता की रूपान्तरणकारी शक्ति और जीवन-प्रवाह',
    subtitle: 'Transforming Daily Perception, Relationships, and Creative Energy Through Deep Appreciation',
    subtitleHi: 'गहरी कृतज्ञता के माध्यम से दृष्टिकोण, सम्बन्धों और रचनात्मक ऊर्जा का कायाकल्प',
    tagline: 'Move beyond mechanical thank-you lists into a transformative perceptual habit that multiplies meaning and resilience.',
    taglineHi: 'औपचारिक धन्यवाद से आगे बढ़कर कृतज्ञता को एक ऐसी जीवन-दृष्टि बनाएँ जो हर परिस्थिति में ऊर्जा और समाधान उत्पन्न करे।',
    readTime: '38 min study',
    readTimeHi: '३८ मिनट अध्ययन',
    difficulty: 'All Levels',
    difficultyHi: 'सभी स्तरों के लिए',
    coverImageUrl: '/src/assets/images/lib_intention_prism_1796116896895.webp',
    coverImageAlt: 'Warm golden sunlight streaming through ancient forest canopy representing gratitude and vitality',
    accentColor: '#F59E0B',
    secondaryColor: '#FDE047',
    coverSymbol: 'lotus',
    overview:
      'Inspired by the universal principle that appreciation amplifies value, this independent volume explores how deliberate gratitude reshapes neural threat bias, heals strained relationships, and unlocks sustained creative momentum during challenging seasons.',
    overviewHi:
      'यह स्वतंत्र अध्ययन पुस्तक इस शाश्वत सिद्धान्त पर आधारित है कि हम जिस वस्तु या गुण की सराहना करते हैं, हमारे जीवन में उसका मूल्य और प्रभाव बढ़ जाता है। इसमें बताया गया है कि सचेत कृतज्ञता कैसे मस्तिष्क की नकारात्मकता-प्रवृत्ति को बदलती है और कठिन समय में भी नई राह खोलती है।',
    corePillars: [
      'Overcoming Hedonic Adaptation',
      'Relational Appreciation & Trust Repair',
      'Transmuting Setbacks into Asymmetric Lessons',
    ],
    corePillarsHi: [
      'अभ्यस्तता (Hedonic Adaptation) से बाहर निकलना',
      'सम्बन्धों में सराहना और विश्वास का पुनर्निर्माण',
      'विपरीत परिस्थितियों में छिपे अवसरों की पहचान',
    ],
    chapters: [
      {
        id: 'ag-ch-1',
        chapterNumber: 1,
        title: 'Antidote to Adaptation: Seeing the Extraordinary in the Familiar',
        titleHi: 'साधारण में असाधारण का दर्शन: अभ्यस्तता से जागृति',
        subtitle: 'Why the human brain stops noticing blessings and how to re-awaken wonder',
        subtitleHi: 'मस्तिष्क उपलब्ध सुखों को सामान्य क्यों मान लेता है और विस्मय को पुनः कैसे जगाएँ',
        corePrinciple: 'What you take for granted eventually loses its power to energize you; what you savor becomes a renewable fuel.',
        corePrincipleHi: 'जिसे हम सामान्य मानकर अनदेखा कर देते हैं वह हमें ऊर्जा देना बंद कर देता है; और जिसकी हम हृदय से सराहना करते हैं वह अक्षय ऊर्जा का स्रोत बन जाता है।',
        simplifiedExplanation:
          'Humans quickly get used to good things—a phenomenon psychologists call hedonic adaptation. Within weeks of achieving a goal, our baseline resets and we start hunting for what is missing again. Deliberate savoring breaks this cycle by training the mind to notice the depth, effort, and beauty already present in our daily environment.',
        simplifiedExplanationHi:
          'मनुष्य का स्वभाव है कि वह अच्छी परिस्थितियों या उपलब्धियों का बहुत जल्दी आदी हो जाता है। किसी बड़े लक्ष्य को पाने के कुछ ही सप्ताह बाद मन फिर से किसी नई कमी की तलाश करने लगता है। सचेत सराहना (Savoring) इस चक्र को तोड़ती है और हमें वर्तमान में मौजूद स्वास्थ्य, सम्बन्धों व अवसरों की गहराई को महसूस करने की कला सिखाती है।',
        advancedExplanation:
          'Evolutionary psychology explains negativity bias as an ancestral survival mechanism: scanning for deficits kept early humans alive. Intentional savoring counterbalances amygdala-driven deficit scanning by strengthening ventromedial prefrontal pathways associated with intrinsic reward valuation.',
        advancedExplanationHi:
          'विकासात्मक मनोविज्ञान के अनुसार, मस्तिष्क में कमियों और खतरों को पहले देखने की प्रवृत्ति (Negativity Bias) सुरक्षा के लिए विकसित हुई थी। किन्तु आधुनिक जीवन में यह निरन्तर असन्तोष पैदा करती है। जब हम सचेत रूप से कृतज्ञता का अभ्यास करते हैं, तो मस्तिष्क के रिवॉर्ड सर्किट (Ventromedial Prefrontal Cortex) सक्रिय होते हैं जो आन्तरिक सन्तुष्टि और मानसिक स्पष्टता को स्थायी बनाते हैं।',
        originalExample:
          'Rohan felt burned out in his software workshop until he instituted a "Craft Appreciation Ledger," documenting one subtle engineering triumph or helpful gesture from a teammate every afternoon. Within a month, team morale and his own creative stamina noticeably rebounded.',
        originalExampleHi:
          'रोहन अपने कार्यक्षेत्र में थकान और नीरसता महसूस कर रहा था। उसने प्रतिदिन दोपहर में "सराहना डायरी" लिखना शुरू किया, जिसमें वह अपनी टीम के किसी एक सदस्य के सहयोग या किसी छोटे तकनीकी सुधार को विस्तार से लिखता था। एक माह के भीतर न केवल उसका उत्साह लौटा, बल्कि पूरी टीम का वातावरण सकारात्मक हो गया।',
        practicalApplication: [
          'Practice "Specificity Gratitude": instead of writing "I am grateful for family," write the exact moment or sentence that moved you today.',
          'Use transition cues (like holding a cup of tea or opening your laptop) as a 10-second appreciation trigger.',
        ],
        practicalApplicationHi: [
          'सामान्य धन्यवाद के स्थान पर "विशिष्ट कृतज्ञता" लिखें—जैसे आज किस एक संवाद या सहयोग ने आपके दिन को बेहतर बनाया।',
          'दिन के छोटे कार्यों (जैसे चाय पीना या कार्य प्रारम्भ करना) को १० सेकंड के कृतज्ञता-स्मरण के संकेत के रूप में उपयोग करें।',
        ],
        exerciseTitle: 'The Subtraction Perspective Exercise',
        exerciseTitleHi: 'अनुपस्थिति-चिन्तन द्वारा मूल्य बोध',
        exercisePrompt:
          'Choose one stable support in your life right now (a skill, a person, or a tool). Imagine in detail what your week would look like if it suddenly vanished, then return to the present and write three ways to honor it today.',
        exercisePromptHi:
          'अपने जीवन के किसी एक सहज आधार (कोई कौशल, सहयोगी व्यक्ति या सुविधा) को चुनें। कल्पना करें कि यदि वह अचानक न रहे तो आपका सप्ताह कैसा होगा। अब वर्तमान में लौटकर आज ही उसका सम्मान या सदुपयोग करने के तीन तरीके लिखें।',
      },
      {
        id: 'ag-ch-2',
        chapterNumber: 2,
        title: 'Mining Gold from Friction: Appreciation in Difficult Seasons',
        titleHi: 'संघर्ष में स्वर्ण-शोधन: कठिन परिस्थितियों में विकास की दृष्टि',
        subtitle: 'Using cognitive reframing to extract strength from delays and setbacks',
        subtitleHi: 'बाधाओं और विलम्ब में छिपे शिक्षण को पहचानने की व्यावहारिक विधि',
        corePrinciple: 'Gratitude during adversity is not denial of pain; it is the refusal to waste the lesson hidden inside the struggle.',
        corePrincipleHi: 'कठिनाई के समय कृतज्ञता का अर्थ दुःख को नकारना नहीं है, बल्कि यह संकल्प लेना है कि हम इस संघर्ष में छिपी सीख को व्यर्थ नहीं जाने देंगे।',
        simplifiedExplanation:
          'Anyone can feel thankful when everything goes smoothly. True emotional power emerges when a plan fails and you ask: "What is this friction teaching me that easy success never could?" Shifting from "Why is this happening to me?" to "How can this sharpen my craft?" immediately restores your sense of agency.',
        simplifiedExplanationHi:
          'जब सब कुछ अनुकूल हो तब प्रसन्न रहना सरल है, किन्तु वास्तविक मानसिक शक्ति तब प्रकट होती है जब कोई योजना विफल हो जाए और आप स्वयं से पूछें—"यह चुनौती मुझे ऐसा क्या सिखा रही है जो सहज सफलता कभी नहीं सिखा सकती थी?" "मेरे साथ ही ऐसा क्यों हुआ?" के बजाय "मैं इससे और अधिक कुशल कैसे बन सकता हूँ?" पूछते ही आपकी शक्ति वापस लौट आती है।',
        advancedExplanation:
          'Post-traumatic growth literature highlights cognitive processing and benefit-finding as central predictors of long-term resilience. By actively identifying secondary gains—such as boundary clarity, skill acquisition, or deeper empathy—individuals prevent learned helplessness.',
        advancedExplanationHi:
          'मनोवैज्ञानिक अनुसन्धान (Post-Traumatic Growth) बताते हैं कि जो व्यक्ति विपरीत परिस्थितियों में "सार्थक सीख" (Benefit-Finding) खोजने का अभ्यास करते हैं, वे असहायता (Learned Helplessness) का शिकार नहीं होते। वे संकट को अपनी सीमाओं को समझने, नया कौशल सीखने और अधिक परिपक्व बनने के अवसर में बदल देते हैं।',
        originalExample:
          'When a sudden regulatory change canceled her food-export contract, Kavita used a structured friction audit to realize her packaging shelf-life was too fragile. Fixing that single flaw allowed her to enter three higher-margin domestic chains six months later.',
        originalExampleHi:
          'जब नियमों में अचानक बदलाव के कारण कविता का खाद्य-निर्यात अनुबन्ध रद्द हो गया, तो उसने निराश होने के बजाय उस संकट का विश्लेषण किया। उसे समझ आया कि उसकी पैकेजिंग की अवधि कम थी। उस एक कमी को सुधारने के कारण छह माह बाद उसे देश के तीन बड़े प्रीमियम बाज़ारों में स्थायी स्थान मिल गया।',
        practicalApplication: [
          'Ask the "Hidden Curriculum Question" whenever a project stalls: What weakness is this delay exposing early?',
          'Document three past crises that ultimately redirected you toward a better path.',
        ],
        practicalApplicationHi: [
          'जब भी किसी कार्य में रुकावट आए, तो "छिपे हुए पाठ्यक्रम का प्रश्न" पूछें: यह विलम्ब मुझे किस कमजोरी को समय रहते सुधारने का अवसर दे रहा है?',
          'अपने अतीत के ऐसे तीन संकटों को लिखें जिन्होंने अन्ततः आपको एक बेहतर और अधिक सशक्त मार्ग की ओर मोड़ा।',
        ],
        exerciseTitle: 'The Friction-to-Fuel Audit',
        exerciseTitleHi: 'संघर्ष-से-सामर्थ्य विश्लेषण',
        exercisePrompt:
          'Select one current frustration. Write down three concrete capabilities, boundaries, or insights this challenge is forcing you to develop right now.',
        exercisePromptHi:
          'अपनी वर्तमान किसी एक समस्या या उलझन को चुनें। ऐसे तीन ठोस कौशल, अनुशासन या समझ लिखें जिन्हें विकसित करने के लिए यह परिस्थिति आपको प्रेरित कर रही है।',
      },
    ],
  },
  {
    id: 'book-emotional-alchemy',
    domain: 'emotional-mastery',
    domainLabel: 'Emotional Regulation & Clarity',
    domainLabelHi: 'भावनात्मक सन्तुलन एवं आत्म-नियन्त्रण',
    seriesTag: 'Affective Mastery Series · Vol. I',
    seriesTagHi: 'भावनात्मक कौशल श्रृंखला · खण्ड १',
    title: 'Sovereign Over the Storm: Mastering Emotional Triggers',
    titleHi: 'भावनाओं का स्वामी: आन्तरिक तूफ़ानों और प्रतिक्रियाओं पर विजय',
    subtitle: 'A Practical Guide to Understanding Feelings, Dissolving Reactivity, and Cultivating Inner Calm',
    subtitleHi: 'भावनात्मक आवेगों को समझने, तात्कालिक क्रोध व भय को शान्त करने तथा आन्तरिक स्थिरता का व्यावहारिक ग्रन्थ',
    tagline: 'Emotions are messengers, not dictators. Learn to decode their signals without being hijacked by their intensity.',
    taglineHi: 'भावनाएँ संदेशवाहक हैं, आपकी शासक नहीं। उनके संकेतों को समझना सीखें ताकि कोई भी आवेग आपके विवेक का अपहरण न कर सके।',
    readTime: '50 min study',
    readTimeHi: '५० मिनट अध्ययन',
    difficulty: 'Foundational → Advanced',
    difficultyHi: 'सरल से उन्नत स्तर',
    coverImageUrl: '/src/assets/images/lib_emotional_calm_1796116896021.webp',
    coverImageAlt: 'Serene ocean horizon under twilight sky symbolizing emotional depth and calm self-command',
    accentColor: '#38BDF8',
    secondaryColor: '#818CF8',
    coverSymbol: 'anchor',
    overview:
      'An original, comprehensive manual on emotional intelligence and self-regulation. Drawing on modern affective science and practical cognitive tools, this book teaches you how emotions are constructed, why certain triggers provoke intense reactions, and how to widen the gap between stimulus and response.',
    overviewHi:
      'भावनात्मक बुद्धिमत्ता और आत्म-नियन्त्रण पर एक मौलिक एवं व्यावहारिक मार्गदर्शिका। आधुनिक मनोविज्ञान और संज्ञानात्मक विधियों के आधार पर यह पुस्तक सिखाती है कि हमारे भीतर भावनाएँ कैसे जन्म लेती हैं, कुछ विशेष बातें हमें तुरंत क्यों विचलित कर देती हैं, और परिस्थिति तथा प्रतिक्रिया के बीच विवेक का अंतराल कैसे बनाया जाए।',
    corePillars: [
      'The 90-Second Neurochemical Wave',
      'Affect Labeling & Cognitive Decoupling',
      'Decoding Core Ego Triggers',
      'Somatic Down-Regulation Protocols',
    ],
    corePillarsHi: [
      '९०-सेकंड की जैव-रासायनिक भावनात्मक लहर',
      'भावना-नामकरण (Affect Labeling) और साक्षी भाव',
      'आन्तरिक ट्रिगर्स और मूल असुरक्षाओं की पहचान',
      'श्वास एवं शरीर द्वारा त्वरित भावनात्मक सन्तुलन',
    ],
    chapters: [
      {
        id: 'ea-ch-1',
        chapterNumber: 1,
        title: 'The Anatomy of an Emotional Wave: Why Feelings Hijack Reason',
        titleHi: 'भावनात्मक लहर का विज्ञान: आवेग हमारे विवेक को कैसे ढक लेते हैं',
        subtitle: 'Separating the biological surge from the mental story that keeps it alive',
        subtitleHi: 'शारीरिक रासायनिक प्रतिक्रिया और उसे लम्बा खींचने वाली मानसिक कहानी में अंतर',
        corePrinciple: 'A raw emotion lasts barely ninety seconds in the bloodstream; everything after that is fuel added by repetitive thought.',
        corePrincipleHi: 'शरीर में किसी कच्ची भावना का रासायनिक प्रभाव लगभग नब्बे सेकंड तक रहता है; उसके बाद जो घण्टों चलता है वह हमारे बार-बार दोहराए गए विचारों का ईंधन होता है।',
        simplifiedExplanation:
          'When someone criticizes you or an unexpected problem strikes, your brain releases a fast surge of stress chemicals. Your heart races and your muscles tighten. If you simply observe that physical sensation without feeding it angry stories ("They always disrespect me!"), the chemical wave peaks and flushes out within a minute and a half. You regain clarity only when you stop re-triggering the wave with mental replay.',
        simplifiedExplanationHi:
          'जब कोई आपकी आलोचना करता है या अचानक कोई अप्रिय घटना घटती है, तो मस्तिष्क तुरंत तनाव के रसायन छोड़ता है। हृदय की गति बढ़ जाती है और शरीर में खिंचाव आ जाता है। यदि आप उस समय मन में क्रोध या शिकायत की कहानी ("वे हमेशा मेरा अपमान करते हैं!") न बुनें और केवल उस शारीरिक संवेदना को शांत होकर देखें, तो वह रासायनिक लहर डेढ़ मिनट के भीतर शांत होने लगती है।',
        advancedExplanation:
          'During an amygdala hijack, thalamo-amygdala pathways bypass the prefrontal cortex to initiate rapid autonomic arousal. However, once the initial catecholamine surge dissipates (~90 seconds), sustained distress requires cortico-limbic rumination loops. Interrupting narrative elaboration prevents secondary neuroendocrine cascades.',
        advancedExplanationHi:
          'तंत्रिका-विज्ञान के अनुसार, तीव्र आवेग के क्षण में थैलेमस से सीधे एमिग्डाला तक संकेत जाता है जो प्रीफ्रंटल कॉर्टेक्स (विवेक केन्द्र) को बाईपास कर देता है। किन्तु प्रारंभिक एड्रेनालिन प्रवाह लगभग ९० सेकंड में उतरने लगता है। आवेग का घण्टों या दिनों तक बने रहना "कॉर्टिको-लिम्बिक रूमिनेशन लूप" (बार-बार उसी घटना को मन में दोहराने) के कारण होता है।',
        originalExample:
          'During a heated municipal planning meeting, architect Devendra felt a surge of anger when his bridge blueprint was dismissed without review. Instead of firing back, he placed his palm flat on his notebook, tracked his breathing for 90 seconds, and then asked a calm diagnostic question that exposed a calculation error in the committee’s objection.',
        originalExampleHi:
          'एक नगर-योजना बैठक में जब आर्किटेक्ट देवेन्द्र के पुल-डिज़ाइन को बिना देखे ही अस्वीकार कर दिया गया, तो उनके भीतर तीव्र क्रोध उठा। तुरंत तीखा उत्तर देने के बजाय उन्होंने अपनी हथेली डायरी पर रखी, ९० सेकंड तक अपनी श्वास और धड़कन को शांत भाव से देखा, और फिर अत्यंत संयमित स्वर में एक तकनीकी प्रश्न पूछा जिससे समिति को अपनी गणना की भूल समझ आ गई।',
        practicalApplication: [
          'When triggered, silently start a 90-second mental timer and focus strictly on physical sensations (jaw tension, chest warmth) rather than the other person’s words.',
          'Use third-person affect labeling: say internally, "There is a wave of frustration rising right now," instead of "I am furious."',
        ],
        practicalApplicationHi: [
          'जब भी क्रोध या घबराहट उठे, मन में ९० सेकंड की गिनती शुरू करें और दूसरे व्यक्ति के शब्दों के बजाय अपने शरीर की संवेदनाओं (श्वास, कंधों का तनाव) को देखें।',
          '"मैं बहुत क्रोधित हूँ" कहने के स्थान पर साक्षी भाव से कहें—"इस समय मेरे भीतर क्षोभ की एक लहर उठ रही है।"',
        ],
        exerciseTitle: 'The 90-Second Somatic Pause',
        exerciseTitleHi: '९०-सेकंड का दैहिक साक्षी अभ्यास',
        exercisePrompt:
          'Recall a recent minor irritation. Write down: (1) Where you felt it physically in your body, (2) The exact sentence your mind repeated to keep the anger burning, and (3) How the feeling shifts when you drop the sentence and watch only the physical sensation.',
        exercisePromptHi:
          'हाल ही की किसी छोटी अप्रिय घटना को याद करें। लिखें: (१) उसका प्रभाव शरीर के किस भाग में महसूस हुआ, (२) मन ने क्रोध को बनाए रखने के लिए कौन-सा वाक्य बार-बार दोहराया, और (३) उस वाक्य को छोड़कर केवल श्वास पर ध्यान देने से अनुभव में क्या परिवर्तन आता है।',
      },
      {
        id: 'ea-ch-2',
        chapterNumber: 2,
        title: 'Naming the Shadow: Affect Labeling and Cognitive Reframing',
        titleHi: 'भावनाओं का सटीक नामकरण और दृष्टिकोण का रूपान्तरण',
        subtitle: 'How precise emotional vocabulary reduces intensity and restores choice',
        subtitleHi: 'अपनी भावना को सही नाम देकर उसकी तीव्रता कम करने की वैज्ञानिक विधि',
        corePrinciple: 'Vague emotional fog breeds helplessness; granular emotional naming activates the rational brain.',
        corePrincipleHi: 'अस्पष्ट भावनात्मक उलझन असहायता बढ़ाती है, जबकि भावना को सटीक नाम देना मस्तिष्क के विवेक-केन्द्र को तुरंत सक्रिय कर देता है।',
        simplifiedExplanation:
          'Saying "I feel bad" or "I am stressed" gives you nothing to work with. Is your stress actually "fear of disappointing a mentor," "exhaustion from poor sleep," or "resentment over an unclear boundary"? The moment you name the exact emotion with high precision, its overwhelming fog shrinks into a solvable problem.',
        simplifiedExplanationHi:
          'केवल यह कहना कि "मेरा मन खराब है" या "मैं तनाव में हूँ" समाधान का कोई मार्ग नहीं खोलता। क्या वह तनाव वास्तव में "असफल होने का डर" है, "अधूरी नींद की थकान" है, या "स्पष्ट सीमा न तय कर पाने की खीझ" है? जैसे ही आप अपनी भावना को एकदम सटीक नाम देते हैं, उसका धुँधला बोझ घट जाता है और वह एक सुलझाई जा सकने वाली समस्या बन जाती है।',
        advancedExplanation:
          'fMRI studies by Lieberman and colleagues on "affect labeling" show that putting feelings into specific words increases activity in the right ventrolateral prefrontal cortex (rvlPFC), which in turn dampens amygdala reactivity via inhibitory pathways. High emotional granularity correlates strongly with lower maladaptive coping.',
        advancedExplanationHi:
          'मस्तिष्क के fMRI अनुसन्धान दर्शाते हैं कि जब व्यक्ति अपनी भावनाओं को सटीक शब्दों में पिरोता है (Affect Labeling), तो मस्तिष्क का दायाँ वेंट्रोलेटरल प्रीफ्रंटल कॉर्टेक्स (rvlPFC) सक्रिय हो जाता है, जो एमिग्डाला की अति-सक्रियता को तुरंत शांत करता है। इसे मनोविज्ञान में "इमोशनल ग्रैन्युलैरिटी" (भावनात्मक सूक्ष्मता) कहा जाता है।',
        originalExample:
          'Priya thought she hated her new research fellowship. Through a granular emotion audit, she discovered she was not disillusioned with research at all—she was experiencing "isolation fatigue" and "ambiguity anxiety" because her supervisor gave feedback only once a month. Requesting a 15-minute weekly check-in solved the issue completely.',
        originalExampleHi:
          'प्रिया को लग रहा था कि उसे अपनी नई शोध-फ़ेलोशिप से अरुचि हो गई है। जब उसने अपनी भावना का सूक्ष्म विश्लेषण किया, तो पाया कि उसे शोध से कोई समस्या नहीं थी; वास्तव में वह "एकाकीपन की थकान" और "अस्पष्ट निर्देशों की अनिश्चितता" महसूस कर रही थी। अपने मार्गदर्शक से सप्ताह में केवल १५ मिनट की समीक्षा बैठक तय करते ही उसका उत्साह वापस आ गया।',
        practicalApplication: [
          'Replace broad labels ("stressed", "upset", "fine") with three-word precision labels ("overcommitted and under-rested", "anxious about unclear expectations").',
          'Ask yourself: "What unmet need or threatened value is this emotion trying to protect?"',
        ],
        practicalApplicationHi: [
          '"परेशान" या "तनावग्रस्त" जैसे सामान्य शब्दों के स्थान पर सटीक विवरण चुनें—जैसे "अधिक कार्यभार से थका हुआ" या "अस्पष्ट अपेक्षाओं के कारण चिन्तित"।',
          'स्वयं से पूछें: "यह भावना मेरी किस आवश्यकता या मूल्य की रक्षा करने का संकेत दे रही है?"',
        ],
        exerciseTitle: 'The Granular Emotion Decoder',
        exerciseTitleHi: 'सूक्ष्म भावना-पहचान तालिका',
        exercisePrompt:
          'Take one heavy feeling you experienced this week. Break it down into three exact components: (1) The physical state, (2) The exact specific emotion word, and (3) The concrete action or boundary that addresses the root cause.',
        exercisePromptHi:
          'इस सप्ताह अनुभव की गई किसी एक भारी भावना को चुनें। उसे तीन स्पष्ट भागों में विभाजित करें: (१) शारीरिक स्थिति, (२) भावना का एकदम सटीक नाम, और (३) उसके मूल कारण को सुलझाने वाला एक व्यावहारिक कदम।',
      },
    ],
  },
  {
    id: 'book-untangling-overthinking',
    domain: 'emotional-mastery',
    domainLabel: 'Emotional Regulation & Clarity',
    domainLabelHi: 'भावनात्मक सन्तुलन एवं आत्म-नियन्त्रण',
    seriesTag: 'Affective Mastery Series · Vol. II',
    seriesTagHi: 'भावनात्मक कौशल श्रृंखला · खण्ड २',
    title: 'Stilling the Labyrinth: Breaking the Overthinking Loop',
    titleHi: 'अति-चिन्तन के चक्रव्यूह से मुक्ति: शांत और स्पष्ट मन की कला',
    subtitle: 'How to Quiet Mental Rumination, Overcome Analysis Paralysis, and Reclaim Decisive Peace',
    subtitleHi: 'मानसिक उधेड़बुन (Rumination) को रोकने, निर्णय-जड़ता से बाहर निकलने और मानसिक शांति पाने की विधि',
    tagline: 'Thinking is a tool for action; overthinking is a simulator spinning without traction.',
    taglineHi: 'विचार करना कर्म का साधन है, किन्तु अति-चिन्तन बिना पहिए के घूमते इंजन की तरह केवल ऊर्जा नष्ट करता है।',
    readTime: '42 min study',
    readTimeHi: '४२ मिनट अध्ययन',
    difficulty: 'All Levels',
    difficultyHi: 'सभी स्तरों के लिए',
    coverImageUrl: '/src/assets/images/lib_emotional_calm_1796116896021.webp',
    coverImageAlt: 'Minimalist mountain lake reflecting clear sky symbolizing freedom from mental rumination',
    accentColor: '#2DD4BF',
    secondaryColor: '#38BDF8',
    coverSymbol: 'labyrinth',
    overview:
      'An independent practical guide to ending chronic rumination, catastrophic future-looping, and perfectionist paralysis. Learn how to distinguish productive problem-solving from circular anxiety and build reliable mental off-switches.',
    overviewHi:
      'अतीत की घटनाओं को बार-बार दोहराने और भविष्य की काल्पनिक आशंकाओं में उलझे रहने (Overthinking) से बाहर निकलने की एक स्वतंत्र एवं व्यावहारिक पुस्तक। इसमें रचनात्मक समाधान-चिन्तन और निरर्थक मानसिक उधेड़बुन के बीच का अंतर स्पष्ट किया गया है।',
    corePillars: [
      'Rumination vs. Structured Problem Solving',
      'Bounded Worry Windows & Externalization',
      'The 70% Information Action Threshold',
    ],
    corePillarsHi: [
      'रचनात्मक चिन्तन बनाम निरर्थक उधेड़बुन',
      'काग़ज़ पर बाह्यीकरण और निश्चित चिन्तन-समय',
      '७०% सूचना नियम द्वारा त्वरित निर्णय क्षमता',
    ],
    chapters: [
      {
        id: 'uo-ch-1',
        chapterNumber: 1,
        title: 'The Illusion of Control: Why the Mind Spins in Circles',
        titleHi: 'नियन्त्रण का भ्रम: मन एक ही विचार में गोल-गोल क्यों घूमता है',
        subtitle: 'Distinguishing productive reflection from anxiety-driven rumination',
        subtitleHi: 'समाधान-केन्द्रित चिन्तन और भय-प्रेरित उधेड़बुन की पहचान',
        corePrinciple: 'Overthinking feels like hard work, but it is actually a strategy to avoid the discomfort of taking an imperfect action.',
        corePrincipleHi: 'अति-चिन्तन देखने में गंभीर प्रयास जैसा लगता है, किन्तु वास्तव में यह किसी अपूर्ण कदम को उठाने के साहस से बचने का एक मानसिक बहाना होता है।',
        simplifiedExplanation:
          'Your brain hates uncertainty. When faced with a risky choice or a social mistake, it tries to simulate every possible scenario in advance, hoping that enough worrying will guarantee safety. The test is simple: if ten minutes of thinking produces a concrete next step, it is problem-solving; if it only produces more "what-ifs," it is rumination.',
        simplifiedExplanationHi:
          'मानव मस्तिष्क अनिश्चितता से घबराता है। जब सामने कोई कठिन निर्णय या जोखिम होता है, तो मन हर संभावित खतरे की कल्पना करने लगता है मानो अधिक चिंता करने से सुरक्षा मिल जाएगी। इसकी पहचान बहुत सरल है: यदि १० मिनट सोचने के बाद आपके पास अगला ठोस कदम तैयार है, तो वह समाधान-चिन्तन है; और यदि केवल "ऐसा हो गया तो क्या होगा?" के प्रश्न बढ़ रहे हैं, तो वह अति-चिन्तन है।',
        advancedExplanation:
          'Metacognitive therapy (MCT) identifies positive metacognitive beliefs about worry ("If I analyze every angle, I won’t be blindsided") as the primary driver of the Cognitive Attentional Syndrome (CAS). Shifting from content engagement to detached mindfulness interrupts Default Mode Network (DMN) hyper-connectivity.',
        advancedExplanationHi:
          'मेटाकॉग्निटिव थेरेपी (MCT) के अनुसार, हम अति-चिन्तन इसलिए करते हैं क्योंकि हमारे भीतर यह अचेतन विश्वास होता है कि "अधिक सोचने से मैं भविष्य के खतरे से बच जाऊँगा।" जब हम विचारों की सामग्री में उलझने के बजाय मस्तिष्क के डिफ़ॉल्ट मोड नेटवर्क (DMN) को किसी बाहरी शारीरिक या रचनात्मक गतिविधि में मोड़ देते हैं, तो यह चक्र टूट जाता है।',
        originalExample:
          'Siddharth spent three weeks tweaking the syllabus of his online mathematics workshop without publishing it, fearing critics would find a missing topic. By applying the "Two-Minute Imperfect Publish Rule," he launched module one, received real student questions within 48 hours, and improved the course ten times faster than solitary worrying ever could.',
        originalExampleHi:
          'सिद्धार्थ तीन सप्ताह तक अपनी ऑनलाइन गणित कार्यशाला के पाठ्यक्रम में छोटे-छोटे बदलाव करता रहा, किन्तु इस डर से उसे प्रकाशित नहीं कर पाया कि कहीं लोग उसमें कोई कमी न निकाल दें। जब उसने "अपूर्ण किन्तु त्वरित प्रारम्भ" का नियम अपनाया और पहला अध्याय जारी किया, तो ४८ घण्टों में छात्रों के वास्तविक प्रश्नों से उसे वह स्पष्टता मिल गई जो तीन सप्ताह की कोरी कल्पना से नहीं मिली थी।',
        practicalApplication: [
          'Apply the 10-Minute Litmus Test: if a thought loop has not yielded an actionable step in 10 minutes, move your body or switch to pen-and-paper.',
          'Schedule a daily 15-minute "Worry Ledger Window" at 5:00 PM; postpone all daytime "what-if" thoughts to that exact slot.',
        ],
        practicalApplicationHi: [
          '१०-मिनट की कसौटी अपनाएँ: यदि किसी विषय पर १० मिनट सोचने के बाद भी कोई व्यावहारिक कदम तय न हो, तो तुरंत उठकर स्थान बदलें या काग़ज़-कलम का प्रयोग करें।',
          'शाम ५ बजे १५ मिनट का "चिन्ता-समीक्षा समय" निर्धारित करें; दिन भर उठने वाले "क्या होगा यदि..." विचारों को उसी समय के लिए स्थगित कर दें।',
        ],
        exerciseTitle: 'The Control Dichotomy Matrix',
        exerciseTitleHi: 'नियन्त्रण-विभाजन तालिका',
        exercisePrompt:
          'Draw a vertical line down a page. On the left, list everything about your current problem that is outside your direct control. On the right, list the 2 or 3 actions completely within your control today. Cross out the left column and execute one item from the right.',
        exercisePromptHi:
          'काग़ज़ के बीच एक रेखा खींचें। बाईं ओर अपनी समस्या से जुड़ी वे सभी बातें लिखें जो आपके प्रत्यक्ष नियन्त्रण से बाहर हैं। दाईं ओर वे २-३ ठोस कार्य लिखें जो आज पूरी तरह आपके हाथ में हैं। बाएँ भाग को काट दें और दाएँ भाग के पहले कार्य को अभी प्रारम्भ करें।',
      },
      {
        id: 'uo-ch-2',
        chapterNumber: 2,
        title: 'The 70% Clarity Rule: Escaping Perfectionist Paralysis',
        titleHi: '७०% स्पष्टता का नियम: पूर्णतावाद की जड़ता से बाहर निकलना',
        subtitle: 'Why waiting for 100% certainty guarantees missed opportunities',
        subtitleHi: 'शत-प्रतिशत निश्चितता की प्रतीक्षा क्यों अवसरों को गँवाने का कारण बनती है',
        corePrinciple: 'Action creates information that pure thought can never access.',
        corePrincipleHi: 'वास्तविक कदम उठाने से वह अनुभव और ज्ञान प्राप्त होता है जो कोरे चिन्तन से कभी नहीं मिल सकता।',
        simplifiedExplanation:
          'Overthinkers often wait until they feel 100% ready and 100% certain before starting. In reality, the last 30% of clarity only becomes visible after you take the first step and interact with real feedback. If a decision is reversible—like starting a project draft, testing a skill, or having an honest conversation—decide as soon as you have roughly 70% of the information and adjust along the way.',
        simplifiedExplanationHi:
          'अति-चिन्तन करने वाले लोग प्रायः किसी कार्य को शुरू करने से पहले १००% तैयारी और १००% गारंटी की प्रतीक्षा करते हैं। जबकि वास्तविकता यह है कि अंतिम ३०% स्पष्टता केवल पहला कदम उठाने और वास्तविक अनुभव से टकराने के बाद ही मिलती है। यदि कोई निर्णय सुधारा जा सकता है (Reversible Decision), तो ७०% जानकारी मिलते ही कार्य प्रारम्भ कर दें और मार्ग में सुधार करते चलें।',
        advancedExplanation:
          'Decision theory distinguishes between Type-A irreversible commitments and Type-B reversible experiments. Applying high-threshold deliberation to reversible choices incurs severe opportunity cost and cognitive fatigue without improving outcome accuracy.',
        advancedExplanationHi:
          'निर्णय-विज्ञान (Decision Theory) अपरिवर्तनीय निर्णयों और सुधारे जा सकने वाले प्रयोगों में स्पष्ट भेद करता है। जिन निर्णयों को आगे सुधारा जा सकता है, उनमें अत्यधिक सोच-विचार करने से केवल समय और मानसिक ऊर्जा नष्ट होती है, जबकि छोटे प्रयोग तुरंत सटीक डेटा प्रदान करते हैं।',
        originalExample:
          'Instead of spending six months designing a complex bakery menu in her head, chef Avantika tested four sourdough loaves at a Sunday farmers’ market. Customer feedback in three hours taught her more about local taste preferences than six months of theoretical spreadsheets.',
        originalExampleHi:
          'छह महीने तक केवल काग़ज़ पर बेकरी का मेन्यू बनाते रहने के बजाय अवन्तिका ने रविवार के साप्ताहिक बाज़ार में केवल चार प्रकार की ब्रेड बनाकर प्रस्तुत कीं। तीन घण्टे में ग्राहकों की प्रत्यक्ष प्रतिक्रिया से उसे वह व्यावहारिक ज्ञान मिल गया जो छह महीने की कल्पना से संभव नहीं था।',
        practicalApplication: [
          'Ask before any stalled choice: "Is this decision a one-way door or a two-way reversible experiment?"',
          'Set a 24-hour decision deadline for all reversible choices and commit to learning from the first prototype.',
        ],
        practicalApplicationHi: [
          'किसी भी रुके हुए निर्णय से पूर्व स्वयं से पूछें: "क्या यह एकतरफ़ा दरवाज़ा है या सुधारा जा सकने वाला प्रयोग?"',
          'सुधारे जा सकने वाले सभी निर्णयों के लिए २४ घण्टे की समय-सीमा तय करें और पहले छोटे प्रयोग से सीखना प्रारम्भ करें।',
        ],
        exerciseTitle: 'The Reversible Experiment Launch',
        exerciseTitleHi: 'लघु-प्रयोग प्रारम्भ अभ्यास',
        exercisePrompt:
          'Name one decision you have postponed for more than two weeks. Design a small, low-risk 48-hour test that will give you real-world data instead of more speculation.',
        exercisePromptHi:
          'किसी ऐसे एक निर्णय या कार्य का नाम लिखें जिसे आप दो सप्ताह से अधिक समय से टाल रहे हैं। अब कोरी कल्पना के बजाय वास्तविक अनुभव प्राप्त करने के लिए ४८ घण्टे का एक छोटा और सुरक्षित प्रयोग तैयार करें।',
      },
    ],
  },
  {
    id: 'book-hidden-architects-mind',
    domain: 'human-psychology',
    domainLabel: 'Human Psychology & Behaviour',
    domainLabelHi: 'मानव मनोविज्ञान एवं व्यवहार',
    seriesTag: 'Behavioral Science & Mind Series · Vol. I',
    seriesTagHi: 'मानव मन एवं व्यवहार विज्ञान · खण्ड १',
    title: 'The Hidden Architects of Human Behaviour',
    titleHi: 'मानव मन के अदृश्य सूत्रधार: व्यवहार और निर्णय का मनोविज्ञान',
    subtitle: 'Decoding Cognitive Biases, Subconscious Motives, and Why People Act the Way They Do',
    subtitleHi: 'संज्ञानात्मक पूर्वाग्रहों, अवचेतन प्रेरणाओं और मानवीय निर्णयों के पीछे छिपे मनोवैज्ञानिक नियमों का अध्ययन',
    tagline: 'Understand the invisible mental shortcuts that govern human judgment, persuasion, and self-deception.',
    taglineHi: 'उन अदृश्य मानसिक शॉर्टकट्स और अवचेतन प्रक्रियाओं को समझें जो मनुष्य के निर्णयों, विश्वासों और सामाजिक व्यवहार को संचालित करती हैं।',
    readTime: '55 min study',
    readTimeHi: '५५ मिनट अध्ययन',
    difficulty: 'Intermediate → Advanced',
    difficultyHi: 'मध्यम से उन्नत स्तर',
    coverImageUrl: '/src/assets/images/lib_psychology_mind_1796116896754.webp',
    coverImageAlt: 'Intricate architectural light and shadow perspective representing the human mind and cognitive patterns',
    accentColor: '#A855F7',
    secondaryColor: '#38BDF8',
    coverSymbol: 'neural',
    overview:
      'A comprehensive, independent exploration of human psychology—covering dual-process decision making, cognitive biases, social conformity, defensive rationalization, and emotional projection. Designed to make you a clearer thinker and a wiser observer of human nature.',
    overviewHi:
      'मानव मनोविज्ञान का एक स्वतंत्र और गहन अध्ययन—जिसमें मस्तिष्क की द्वि-स्तरीय निर्णय प्रणाली (तेज़ सहज ज्ञान बनाम धीमा तार्किक विश्लेषण), संज्ञानात्मक पूर्वाग्रह, सामाजिक दबाव और आत्म-औचित्य (Rationalization) की व्याख्या की गई है। यह पुस्तक आपको स्वयं के और दूसरों के व्यवहार को गहराई से समझने की दृष्टि देती है।',
    corePillars: [
      'Fast Intuitive Heuristics vs. Slow Deliberative Logic',
      'Confirmation Bias, Sunk Cost & Halo Effects',
      'Social Proof, Identity Defense & Cognitive Dissonance',
    ],
    corePillarsHi: [
      'त्वरित सहज वृत्ति बनाम धीमा तार्किक चिन्तन',
      'पुष्टिकरण पूर्वाग्रह (Confirmation Bias) और डूबी लागत का मोह',
      'सामाजिक अनुकरण, अहंकार-रक्षा और संज्ञानात्मक असंगति',
    ],
    chapters: [
      {
        id: 'ha-ch-1',
        chapterNumber: 1,
        title: 'Two Minds in One Skull: The Fast Pilot and the Slow Navigator',
        titleHi: 'एक मस्तिष्क, दो प्रणालियाँ: त्वरित चालक और शांत मार्गदर्शक',
        subtitle: 'Why brilliant people make predictable errors under speed, fatigue, and emotion',
        subtitleHi: 'बुद्धिमान व्यक्ति भी जल्दबाज़ी, थकान या भावनात्मक आवेग में अनुमानित गलतियाँ क्यों कर बैठते हैं',
        corePrinciple: 'Your brain defaults to energy-saving shortcuts; wisdom is knowing when to override the autopilot.',
        corePrincipleHi: 'हमारा मस्तिष्क ऊर्जा बचाने के लिए हमेशा शॉर्टकट चुनना चाहता है; वास्तविक बुद्धिमत्ता यह जानने में है कि कब ऑटोपायलट को रोककर गहन तर्क का उपयोग करना है।',
        simplifiedExplanation:
          'Most of your daily decisions are made by an automatic, lightning-fast mental mode that relies on gut impressions, familiarity, and stereotypes. You also possess a slower, analytical mode capable of rigorous logic—but because it consumes heavy mental energy, it stays lazy unless deliberately summoned. Understanding when your fast autopilot is being tricked is the foundation of psychological literacy.',
        simplifiedExplanationHi:
          'हमारे दैनिक जीवन के अधिकांश निर्णय मस्तिष्क की एक अत्यंत तेज़ और स्वचालित प्रणाली द्वारा लिए जाते हैं, जो पूर्व-अनुमानों और आदतों पर चलती है। हमारे भीतर एक दूसरी, गहन तार्किक प्रणाली भी है, किन्तु वह अधिक मानसिक ऊर्जा खर्च करती है इसलिए जब तक उसे सचेत रूप से न जगाया जाए, वह निष्क्रिय रहती है। यह समझना कि कब हमारी तेज़ स्वचालित प्रणाली भ्रम का शिकार हो रही है, मनोवैज्ञानिक साक्षरता की पहली सीढ़ी है।',
        advancedExplanation:
          'Dual-process theories in cognitive psychology distinguish between Type 1 processing (autonomous, associative, low working-memory load) and Type 2 processing (controlled, rule-based, high working-memory dependency). Cognitive biases—such as availability heuristics, anchoring, and framing effects—arise systematically when Type 1 substitutes an easier question for a complex probabilistic one.',
        advancedExplanationHi:
          'संज्ञानात्मक मनोविज्ञान का द्वि-प्रक्रिया सिद्धान्त (Dual-Process Theory) टाइप-१ (स्वचालित, साहचर्य-आधारित) और टाइप-२ (नियन्त्रित, वर्किंग-मेमोरी आधारित तार्किक) प्रक्रियाओं में भेद करता है। एंकरिंग, उपलब्धता पूर्वाग्रह (Availability Heuristic) और फ्रेमिंग प्रभाव तब उत्पन्न होते हैं जब मस्तिष्क किसी जटिल प्रश्न के स्थान पर किसी सरल भावनात्मक प्रश्न का उत्तर दे देता है।',
        originalExample:
          'An investment committee nearly approved a flashy logistics startup simply because the founder spoke with charismatic certainty (Halo Effect) and cited one dramatic news headline (Availability Bias). By enforcing a mandatory "Pre-Mortem Checklist," the committee engaged slow analytical review and uncovered fatal unit-economics flaws.',
        originalExampleHi:
          'एक निवेश समिति एक स्टार्टअप को केवल इसलिए स्वीकृति देने वाली थी क्योंकि उसका संस्थापक अत्यंत प्रभावशाली ढंग से बोलता था (Halo Effect)। जब समिति ने निर्णय से पूर्व अनिवार्य "प्री-मॉर्टम जाँच-सूची" (यह मानकर विश्लेषण करना कि यदि यह योजना विफल हुई तो उसके क्या कारण होंगे) लागू की, तो उनकी तार्किक प्रणाली सक्रिय हुई और उन्हें वित्तीय मॉडल की गंभीर त्रुटियाँ स्पष्ट दिखाई दे गईं।',
        practicalApplication: [
          'Never make irreversible financial or relational decisions when hungry, sleep-deprived, or emotionally rushed.',
          'Actively search for disconfirming evidence: ask "What would have to be true for my current belief to be wrong?"',
        ],
        practicalApplicationHi: [
          'थकान, नींद की कमी या तीव्र भावनात्मक दबाव की स्थिति में कोई भी बड़ा आर्थिक या व्यक्तिगत निर्णय न लें।',
          'अपने विश्वास के विपरीत प्रमाण खोजने का अभ्यास करें: स्वयं से पूछें—"मेरी वर्तमान धारणा किस स्थिति में गलत सिद्ध हो सकती है?"',
        ],
        exerciseTitle: 'The Cognitive Bias Self-Audit',
        exerciseTitleHi: 'संज्ञानात्मक पूर्वाग्रह आत्म-परीक्षण',
        exercisePrompt:
          'Identify one project or belief you have invested heavily in. Write down three reasons you might be continuing solely due to the Sunk Cost Fallacy, and evaluate the decision as if you were starting from zero today.',
        exercisePromptHi:
          'किसी ऐसी योजना या निर्णय को चुनें जिसमें आप पहले ही बहुत समय या धन लगा चुके हैं। विचार करें कि क्या आप केवल "डूबी हुई लागत के मोह" (Sunk Cost Fallacy) के कारण तो इसे आगे नहीं खींच रहे? यदि आज आपको शून्य से शुरुआत करनी हो, तो क्या आप फिर से यही चुनाव करेंगे?',
      },
      {
        id: 'ha-ch-2',
        chapterNumber: 2,
        title: 'Masks, Mirrors, and Cognitive Dissonance',
        titleHi: 'अहंकार की रक्षा, प्रक्षेपण और संज्ञानात्मक असंगति',
        subtitle: 'Why people justify their mistakes and project their insecurities onto others',
        subtitleHi: 'मनुष्य अपनी गलतियों को सही क्यों ठहराता है और अपनी कमियाँ दूसरों में क्यों देखता है',
        corePrinciple: 'When actions clash with self-image, the untrained mind bends the truth to protect its ego.',
        corePrincipleHi: 'जब मनुष्य के कर्म उसकी आत्म-छवि से टकराते हैं, तो अप्रशिक्षित मन अपने अहंकार की रक्षा के लिए सत्य को ही मोड़ देता है।',
        simplifiedExplanation:
          'Almost everyone wants to believe they are fair, intelligent, and kind. When someone acts unfairly or makes a foolish error, an uncomfortable inner tension—called cognitive dissonance—arises. Instead of admitting "I made a mistake," the ego often invents excuses or blames the victim. Recognizing this mechanism in yourself and others prevents pointless arguments and builds deep psychological maturity.',
        simplifiedExplanationHi:
          'प्रत्येक व्यक्ति स्वयं को न्यायप्रिय, समझदार और नेक मानना चाहता है। जब उससे कोई अनुचित व्यवहार या भूल हो जाती है, तो भीतर एक गहरा मानसिक तनाव उत्पन्न होता है जिसे "संज्ञानात्मक असंगति" (Cognitive Dissonance) कहते हैं। अपनी भूल स्वीकार करने के बजाय अहंकार अक्सर बहाने गढ़ता है या सामने वाले पर ही दोष मढ़ देता है। इस सूक्ष्म प्रक्रिया को समझ लेने से आप अनावश्यक विवादों से बच जाते हैं।',
        advancedExplanation:
          'Festinger’s cognitive dissonance theory and classical ego-defense taxonomy (projection, rationalization, reaction formation) reveal how self-concept maintenance operates below conscious awareness. Direct confrontation often triggers the "backfire effect," whereas face-saving curiosity lowers defensive resistance.',
        advancedExplanationHi:
          'फेस्टिंगर का संज्ञानात्मक असंगति सिद्धान्त और रक्षा-तन्त्र (Defense Mechanisms—जैसे प्रक्षेपण/Projection और औचित्य-स्थापन/Rationalization) स्पष्ट करते हैं कि अहंकार अपनी छवि बचाने के लिए अचेतन स्तर पर तथ्यों को बदल देता है। इसलिए किसी व्यक्ति पर सीधा आक्रमण करने से उसका रक्षा-कवच और कठोर हो जाता है, जबकि सम्मानजनक संवाद सुधार का मार्ग खोलता है।',
        originalExample:
          'When a senior editor missed a critical deadline, he immediately complained that the junior designers were disorganized. Recognizing defensive dissonance, the team lead avoided public blame and privately offered a revised workflow schedule, allowing the editor to correct course without feeling humiliated.',
        originalExampleHi:
          'जब एक वरिष्ठ संपादक से समय-सीमा चूक गई, तो उन्होंने अपनी भूल छिपाने के लिए तुरंत कनिष्ठ डिज़ाइनरों पर अव्यवस्था का दोष लगा दिया। टीम प्रमुख ने इस मनोवैज्ञानिक रक्षा-प्रतिक्रिया को समझा; उन्होंने सार्वजनिक बहस करने के बजाय अकेले में कार्य-प्रणाली की नई समय-सारणी प्रस्तुत की, जिससे संपादक ने बिना अपमानित महसूस किए अपनी गलती सुधार ली।',
        practicalApplication: [
          'Notice the exact moment you feel a defensive tightening in your chest during feedback—pause and say, "Let me examine that point objectively."',
          'When dealing with difficult people, allow them a dignified exit ramp rather than cornering their ego.',
        ],
        practicalApplicationHi: [
          'आलोचना सुनते समय जैसे ही भीतर बचाव या क्रोध की जकड़न महसूस हो, एक क्षण रुकें और कहें—"मैं इस बिन्दु पर निष्पक्ष होकर विचार करूँगा।"',
          'संवाद में सामने वाले के अहंकार को कटघरे में खड़ा करने के बजाय उसे अपनी भूल सुधारने का सम्मानजनक मार्ग दें।',
        ],
        exerciseTitle: 'The Ego-Defense Mirror',
        exerciseTitleHi: 'आत्म-औचित्य दर्पण अभ्यास',
        exercisePrompt:
          'Think of a trait in another person that intensely irritates you. Reflect honestly on where a subtle version of that same trait—or its opposite extreme—exists within your own habits.',
        exercisePromptHi:
          'दूसरे व्यक्ति के किसी ऐसे एक स्वभाव पर विचार करें जो आपको अत्यधिक विचलित करता है। अब पूरी ईमानदारी से आत्म-निरीक्षण करें कि क्या उसी स्वभाव का कोई सूक्ष्म रूप—अथवा उसका विपरीत अतिरेक—आपकी अपनी आदतों में भी कहीं छिपा है?',
      },
    ],
  },
  {
    id: 'book-cognitive-sovereignty',
    domain: 'human-psychology',
    domainLabel: 'Human Psychology & Behaviour',
    domainLabelHi: 'मानव मनोविज्ञान एवं व्यवहार',
    seriesTag: 'Behavioral Science & Mind Series · Vol. II',
    seriesTagHi: 'मानव मन एवं व्यवहार विज्ञान · खण्ड २',
    title: 'Social Mirrors & Dark Persuasion Defense',
    titleHi: 'सामाजिक मनोविज्ञान और मानसिक हेरफेर से आत्म-रक्षा',
    subtitle: 'Recognizing Manipulation, Groupthink, and Emotional Leverage in Modern Life',
    subtitleHi: 'समूह-मानसिकता, भावनात्मक दबाव और सूक्ष्म मनोवैज्ञानिक हेरफेर को पहचानने तथा उनसे सुरक्षित रहने की कला',
    tagline: 'Empathy without discernment is vulnerability; psychological awareness turns kindness into strength.',
    taglineHi: 'विवेक के बिना संवेदनशीलता कमजोरी बन सकती है; मनोवैज्ञानिक समझ आपकी सज्जनता को अपराजेय शक्ति बनाती है।',
    readTime: '46 min study',
    readTimeHi: '४६ मिनट अध्ययन',
    difficulty: 'Intermediate',
    difficultyHi: 'मध्यम स्तर',
    coverImageUrl: '/src/assets/images/lib_psychology_mind_1796116896754.webp',
    coverImageAlt: 'Glass prism splitting light into clear spectrum lines symbolizing psychological discernment',
    accentColor: '#C084FC',
    secondaryColor: '#F472B6',
    coverSymbol: 'mirror',
    overview:
      'An independent educational guide to social psychology and defensive mental sovereignty. Learn how urgency traps, guilt leverage, intermittent reinforcement, and crowd conformity work—and how to maintain clear, ethical boundaries.',
    overviewHi:
      'सामाजिक मनोविज्ञान और मानसिक आत्म-रक्षा पर एक मौलिक अध्ययन पुस्तक। इसमें बताया गया है कि कृत्रिम जल्दबाज़ी, अपराध-बोध का जाल, अनिश्चित प्रशंसा (Intermittent Reinforcement) और भीड़ का दबाव कैसे काम करते हैं, तथा अपनी मानसिक स्वतंत्रता की रक्षा कैसे की जाए।',
    corePillars: [
      'Artificial Urgency & Reciprocity Traps',
      'Intermittent Reinforcement & Approval Loops',
      'Calm Boundary Architecture',
    ],
    corePillarsHi: [
      'कृत्रिम तात्कालिकता और एहसान का मनोवैज्ञानिक जाल',
      'अनिश्चित पुरस्कार और स्वीकृति की लत से मुक्ति',
      'शांत किन्तु अडिग व्यक्तिगत सीमाओं (Boundaries) का निर्माण',
    ],
    chapters: [
      {
        id: 'cs-ch-1',
        chapterNumber: 1,
        title: 'The Mechanics of Unseen Leverage: Guilt, Urgency, and Reciprocity',
        titleHi: 'अदृश्य दबाव के तीन अस्त्र: अपराध-बोध, जल्दबाज़ी और एहसान का जाल',
        subtitle: 'How high-pressure environments bypass your rational consent',
        subtitleHi: 'दबावपूर्ण परिस्थितियाँ हमारी तार्किक सहमति को कैसे प्रभावित करती हैं',
        corePrinciple: 'Any request that demands an immediate decision while punishing pause is designed to benefit the requester, not you.',
        corePrincipleHi: 'कोई भी ऐसा प्रस्ताव जो विचार करने का समय दिए बिना तुरंत निर्णय की माँग करे, वह प्रायः आपके हित के बजाय सामने वाले के स्वार्थ के लिए रचा गया होता है।',
        simplifiedExplanation:
          'Manipulative actors—whether aggressive salespeople or controlling acquaintances—rarely use brute force. Instead, they pull three psychological levers: creating fake urgency ("Decide right now or lose out"), offering a small unsolicited favor to make you feel indebted, or weaponizing guilt ("If you really cared, you wouldn’t hesitate"). Recognizing the lever immediately dissolves its spell.',
        simplifiedExplanationHi:
          'मनोवैज्ञानिक दबाव डालने वाले लोग शायद ही कभी प्रत्यक्ष बल का प्रयोग करते हैं। वे तीन सूक्ष्म सूत्रों का सहारा लेते हैं: कृत्रिम जल्दबाज़ी पैदा करना ("अभी निर्णय लो अन्यथा अवसर चला जाएगा"), बिना माँगे छोटा उपकार करके आपको एहसान के बोझ तले दबाना, या अपराध-बोध जगाना ("यदि तुम्हें वास्तव में परवाह होती तो तुम मना नहीं करते")। जैसे ही आप इस सूत्र को पहचान लेते हैं, उसका प्रभाव समाप्त हो जाता है।',
        advancedExplanation:
          'Social influence research demonstrates that the norm of reciprocity and scarcity heuristics operate as pre-conscious compliance triggers. Inserting a mandatory temporal buffer ("I have a personal rule to review all commitments overnight") restores prefrontal executive evaluation.',
        advancedExplanationHi:
          'सामाजिक प्रभाव (Social Influence) के शोध बताते हैं कि पारस्परिकता का नियम (Reciprocity Norm) और कृत्रिम दुर्लभता मस्तिष्क में अचेतन आज्ञाकारिता जगाते हैं। जब आप किसी भी प्रस्ताव और अपनी स्वीकृति के बीच एक अनिवार्य समय-अंतराल ("मेरा नियम है कि मैं किसी भी नई प्रतिबद्धता पर एक दिन विचार करके उत्तर देता हूँ") रख देते हैं, तो आपका तार्किक विवेक पुनः सक्रिय हो जाता है।',
        originalExample:
          'When a business acquaintance offered Vikram free VIP conference tickets and two hours later asked him to co-sign a rushed vendor guarantee, Vikram recognized the reciprocity-plus-urgency trap. He warmly thanked him for the tickets, declined the guarantee without over-explaining, and offered to pay for his own seat.',
        originalExampleHi:
          'जब एक परिचित व्यवसायी ने विक्रम को निःशुल्क वीआईपी सम्मेलन टिकट भेंट किए और दो घण्टे बाद ही एक जोखिम भरे अनुबन्ध पर तुरंत सह-हस्ताक्षर करने का आग्रह किया, तो विक्रम ने "उपकार + जल्दबाज़ी" के मनोवैज्ञानिक जाल को पहचान लिया। उसने शांत विनम्रता से अनुबन्ध के लिए मना कर दिया और टिकट का मूल्य स्वयं चुकाने की पेशकश की।',
        practicalApplication: [
          'Adopt a universal 24-Hour Buffer Phrase: "Thank you for thinking of me; let me check my schedule and reply tomorrow."',
          'Never justify a boundary with ten excuses—manipulators treat excuses as negotiation points. State your decision simply and warmly.',
        ],
        practicalApplicationHi: [
          'एक सार्वभौमिक २४-घण्टे का सूत्र अपनाएँ: "इस प्रस्ताव के लिए धन्यवाद; मैं अपनी प्राथमिकताओं की समीक्षा करके कल उत्तर दूँगा।"',
          'अपनी "ना" के पीछे दस कमज़ोर बहाने न जोड़ें—हेरफेर करने वाले लोग बहानों को बहस का अवसर बना लेते हैं। विनम्र किन्तु संक्षिप्त स्पष्टता रखें।',
        ],
        exerciseTitle: 'The Compliance Trigger Inventory',
        exerciseTitleHi: 'दबाव-संकेत पहचान अभ्यास',
        exercisePrompt:
          'Recall the last three times you said "yes" to something you genuinely wanted to decline. Identify which lever was pulled (Guilt, Flattery, Urgency, or Debt) and write a one-sentence boundary response you will use next time.',
        exercisePromptHi:
          'पिछले ऐसे तीन अवसर याद करें जब आप भीतर से मना करना चाहते थे फिर भी आपने "हाँ" कह दिया। पहचानें कि वहाँ कौन-सा दबाव काम कर रहा था (अपराध-बोध, प्रशंसा, जल्दबाज़ी या एहसान) और भविष्य के लिए एक-पंक्ति का शांत एवं स्पष्ट उत्तर लिखें।',
      },
      {
        id: 'cs-ch-2',
        chapterNumber: 2,
        title: 'Breaking Intermittent Approval Loops and Crowd Conformity',
        titleHi: 'अनिश्चित प्रशंसा के जाल और भीड़ के अंधानुकरण से मुक्ति',
        subtitle: 'Why unpredictable validation is addictive and how to anchor internal self-worth',
        subtitleHi: 'कभी प्रशंसा और कभी उपेक्षा का व्यवहार मन को क्यों बाँध लेता है तथा आत्म-मूल्य को स्वतंत्र कैसे रखें',
        corePrinciple: 'When you outsource your self-respect to erratic external approval, you hand away the steering wheel of your mind.',
        corePrincipleHi: 'जब आप अपने आत्म-सम्मान की चाबी दूसरों की अनिश्चित प्रशंसा के हाथ में सौंप देते हैं, तो आप अपनी मानसिक स्वतंत्रता खो बैठते हैं।',
        simplifiedExplanation:
          'Psychologists discovered long ago that steady rewards are far less addictive than unpredictable rewards. When a toxic colleague, leader, or social platform gives you warm praise one day and cold withdrawal the next, your brain can become obsessed with winning back their approval. Recognizing this "slot-machine dynamic" breaks the trance and returns your focus to your own internal standards.',
        simplifiedExplanationHi:
          'मनोवैज्ञानिकों ने पाया है कि निश्चित पुरस्कार की तुलना में "अनिश्चित पुरस्कार" (कभी अत्यधिक प्रशंसा और कभी अचानक उपेक्षा) मस्तिष्क में कहीं अधिक गहरी लत पैदा करता है। जब कोई व्यक्ति या सोशल प्लेटफ़ॉर्म एक दिन आपको सिर पर बिठाए और अगले दिन अनदेखा कर दे, तो मन उसकी स्वीकृति पाने के लिए बेचैन हो उठता है। इस मनोवैज्ञानिक खेल को समझते ही आप बाहरी स्वीकृति की गुलामी से मुक्त हो जाते हैं।',
        advancedExplanation:
          'Operant conditioning schedules (Skinner) show that variable-ratio reinforcement produces the highest resistance to extinction and strongest dopaminergic craving spikes. Anchoring self-evaluation in intrinsic process metrics neutralizes external variable-reinforcement hooks.',
        advancedExplanationHi:
          'व्यवहारिक मनोविज्ञान (Variable-Ratio Reinforcement) स्पष्ट करता है कि अनियमित अंतराल पर मिलने वाली प्रशंसा मस्तिष्क में सबसे तीव्र डोपामाइन-उत्कंठा जगाती है। जब आप अपने मूल्यांकन का आधार दूसरों की प्रतिक्रिया के बजाय अपने आन्तरिक नैतिक व व्यावसायिक मानकों को बनाते हैं, तो यह बाहरी जाल स्वतः निष्प्रभावी हो जाता है।',
        originalExample:
          'Graphic illustrator Neha noticed she was checking her phone every ten minutes after posting artwork, feeling elated on high-engagement days and crushed on quiet days. By shifting her benchmark to completing four mastered portfolio pieces per month regardless of algorithm swings, her anxiety vanished and her craft deepened.',
        originalExampleHi:
          'चित्रकार नेहा ने देखा कि वह अपनी कलाकृति साझा करने के बाद हर दस मिनट में फ़ोन देखती थी—अधिक प्रशंसा मिलने पर उत्साहित होती और कम मिलने पर निराश। जब उसने अपना पैमाना बाहरी प्रतिक्रिया के स्थान पर "प्रतिमाह चार उच्च-स्तरीय कलाकृतियों का निर्माण" तय किया, तो उसकी मानसिक अस्थिरता समाप्त हो गई और कला में नई गहराई आ गई।',
        practicalApplication: [
          'Define three internal quality standards for your work before sharing it publicly so external praise or silence cannot destabilize you.',
          'In group meetings, write down your independent judgment on paper before listening to the crowd’s consensus.',
        ],
        practicalApplicationHi: [
          'अपने किसी भी कार्य को सार्वजनिक करने से पूर्व अपनी गुणवत्ता के तीन आन्तरिक मानक स्वयं तय करें ताकि बाहरी प्रशंसा या उपेक्षा आपको विचलित न कर सके।',
          'समूह बैठकों में भीड़ की राय सुनने से पहले अपना स्वतंत्र और तर्कसंगत विचार काग़ज़ पर लिख लें।',
        ],
        exerciseTitle: 'The Internal Scorecard Design',
        exerciseTitleHi: 'आन्तरिक मूल्यांकन-पत्रक निर्माण',
        exercisePrompt:
          'Identify one person or platform whose fluctuating approval affects your mood. Write three objective, self-verified metrics you will use to judge your own daily integrity and craft instead.',
        exercisePromptHi:
          'किसी ऐसे एक व्यक्ति या माध्यम को पहचानें जिसकी बदलती प्रतिक्रिया आपकी मनःस्थिति को प्रभावित करती है। अब उसके स्थान पर अपने दैनिक कर्म और निष्ठा को परखने के तीन आत्म-निर्भर मापदण्ड लिखें।',
      },
    ],
  },
  {
    id: 'book-harmonious-purpose',
    domain: 'purpose-longevity',
    domainLabel: 'Purposeful Living & Flow',
    domainLabelHi: 'सार्थक जीवन, प्रवाह एवं दीर्घायु',
    seriesTag: 'Living Purpose & Longevity Series · Vol. I',
    seriesTagHi: 'सार्थक जीवन एवं दीर्घायु श्रृंखला · खण्ड १',
    title: 'The Four Pillars of a Harmonious Life',
    titleHi: 'सार्थक जीवन की चार धुरी: उद्देश्य, प्रवाह और सहज आनंद',
    subtitle: 'Aligning Daily Craft, Joyful Vitality, Community Contribution, and Sustainable Livelihood',
    subtitleHi: 'प्रेमपूर्ण कर्म, निपुणता, सामाजिक उपयोगिता और आजीविका के सन्तुलन से दीर्घायु एवं प्रसन्न जीवन का दर्शन',
    tagline: 'Purpose is not found by waiting for a lightning bolt; it is woven daily where craft meets contribution.',
    taglineHi: 'जीवन का उद्देश्य किसी चमत्कार की प्रतीक्षा करने से नहीं मिलता, बल्कि दैनिक कर्म, निपुणता और सेवा के संगम से प्रतिदिन निर्मित होता है।',
    readTime: '48 min study',
    readTimeHi: '४८ मिनट अध्ययन',
    difficulty: 'All Levels',
    difficultyHi: 'सभी स्तरों के लिए',
    coverImageUrl: '/src/assets/images/lib_purpose_ikigai_1796116902667.webp',
    coverImageAlt: 'Serene traditional garden pathway at dawn with mist and pine trees symbolizing purposeful longevity',
    accentColor: '#10B981',
    secondaryColor: '#F2B84B',
    coverSymbol: 'bonsai',
    overview:
      'Inspired by time-tested philosophies of purposeful living and longevity traditions, this independent book explores how to align what brings you alive, what you master through dedication, what serves the world around you, and what sustains your household—while cultivating micro-rituals of flow and unhurried vitality.',
    overviewHi:
      'सार्थक जीवन और दीर्घायु के विश्वव्यापी दर्शन से प्रेरित यह मौलिक पुस्तक सिखाती है कि हम अपने आनंद, अपनी दक्षता, समाज की आवश्यकता और अपनी आजीविका के बीच सन्तुलन कैसे स्थापित करें। साथ ही इसमें दैनिक कार्यों में सहज प्रवाह (Flow) और दीर्घकालिक जीवन-ऊर्जा के व्यावहारिक सूत्र दिए गए हैं।',
    corePillars: [
      'The Convergence of Passion, Mastery, Service & Livelihood',
      'Micro-Flow in Everyday Craft',
      'Unhurried Rhythm, Moderate Nourishment & Social Roots',
    ],
    corePillarsHi: [
      'रुचि, दक्षता, लोक-उपयोगिता और आजीविका का चतुर्मुखी संगम',
      'दैनिक कर्म में तल्लीनता (Flow State) का अनुभव',
      'सहज गति, मिताहार और गहरे सामुदायिक सम्बन्ध',
    ],
    chapters: [
      {
        id: 'hp-ch-1',
        chapterNumber: 1,
        title: 'The Living Compass: Balancing the Four Spheres of Meaning',
        titleHi: 'जीवन का चतुर्मुखी कम्पास: सार्थकता के चार स्तम्भों का सन्तुलन',
        subtitle: 'Why chasing only one dimension leaves a subtle emptiness',
        subtitleHi: 'केवल एक ही आयाम के पीछे भागने से जीवन में अधूरापन क्यों रह जाता है',
        corePrinciple: 'Fulfillment stabilizes when your personal curiosity, trained skill, useful service, and economic sustainability reinforce one another.',
        corePrincipleHi: 'जीवन में स्थायी पूर्णता तब आती है जब आपकी आन्तरिक रुचि, आपकी प्रशिक्षित कुशलता, समाज के प्रति आपकी उपयोगिता और आपकी आजीविका एक-दूसरे को पोषित करने लगती हैं।',
        simplifiedExplanation:
          'When you do only what pays well without caring about the craft, you feel hollow. When you pursue only what you love without developing rare skill or serving others’ real needs, you struggle with frustration and financial strain. True life purpose is an evolving overlap of four circles: what sparks your curiosity, what you practice until you excel, what solves real problems for others, and what sustains your independence.',
        simplifiedExplanationHi:
          'जब व्यक्ति केवल धन के लिए ऐसा कार्य करता है जिसमें उसका हृदय नहीं लगता, तो भीतर सूनापन पैदा होता है। दूसरी ओर, यदि कोई केवल अपनी रुचि का काम करे किन्तु उसमें उच्च कौशल न विकसित करे या समाज की वास्तविक आवश्यकता से न जुड़े, तो आर्थिक व मानसिक संघर्ष बना रहता है। सार्थक जीवन चार वृत्तों के संगम पर खिलता है—आपकी रुचि, आपकी निपुणता, दूसरों के लिए उपयोगिता और स्वावलम्बी आजीविका।',
        advancedExplanation:
          'Self-Determination Theory (Deci & Ryan) demonstrates that human flourishing requires three psychological nutrients: Autonomy (intrinsic interest), Competence (mastery), and Relatedness (prosocial contribution). Integrating economic viability creates a self-sustaining feedback loop that prevents mid-career existential burnout.',
        advancedExplanationHi:
          'मनोविज्ञान का सेल्फ-डिटर्मिनेशन सिद्धान्त (Deci & Ryan) बताता है कि मनुष्य के पूर्ण विकास के लिए तीन तत्व अनिवार्य हैं—स्वायत्तता (Autonomy), दक्षता (Competence) और सामाजिक जुड़ाव (Relatedness)। जब इनके साथ आर्थिक स्वावलम्बन जुड़ जाता है, तो जीवन में एक ऐसा स्व-पोषित चक्र बनता है जो व्यक्ति को थकान और भटकाव से बचाता है।',
        originalExample:
          'Ananya was an accountant who loved botanical illustration. Instead of impulsively quitting her job, she spent evenings creating visual guides for urban balcony gardeners. Within eighteen months, nurseries and schools licensed her guides, bridging her financial discipline, artistic joy, and community education.',
        originalExampleHi:
          'अनन्या एक लेखाकार (Accountant) थीं जिन्हें वनस्पतियों के चित्र बनाने से गहरा प्रेम था। अपनी नौकरी अचानक छोड़ने के बजाय उन्होंने शाम के समय शहरी घरों में बागवानी सीखने वालों के लिए सचित्र मार्गदर्शिकाएँ बनाना शुरू किया। अठारह महीनों में विद्यालयों और नर्सरियों ने उनकी पुस्तिकाओं को अपनाया, जिससे उनकी कला, समाज की आवश्यकता और आय का सुंदर संगम बन गया।',
        practicalApplication: [
          'Audit your current week across the four spheres: rate Joy, Mastery, Service, and Livelihood from 1 to 10 to spot which pillar needs attention.',
          'Add a 30-minute daily "Craft & Service" block to nurture your weakest pillar without blowing up your current stability.',
        ],
        practicalApplicationHi: [
          'अपने वर्तमान सप्ताह का चारों स्तम्भों (आनंद, निपुणता, सेवा और आजीविका) पर १ से १० के पैमाने पर मूल्यांकन करें ताकि पता चले किस क्षेत्र में सुधार आवश्यक है।',
          'अपनी वर्तमान स्थिरता को भंग किए बिना सबसे कमजोर स्तम्भ को मजबूत करने के लिए प्रतिदिन ३० मिनट का समर्पित समय निकालें।',
        ],
        exerciseTitle: 'The Four-Sphere Convergence Map',
        exerciseTitleHi: 'चतुर्मुखी जीवन-संगम मानचित्र',
        exercisePrompt:
          'List: (1) Three activities that make you lose track of time, (2) Three skills people frequently ask your help with, and (3) One practical problem in your community you could solve by combining a item from list 1 and list 2.',
        exercisePromptHi:
          'तीन सूचियाँ बनाएँ: (१) वे तीन कार्य जिन्हें करते समय आप समय भूल जाते हैं, (२) वे तीन कौशल जिनमें लोग अक्सर आपकी सहायता माँगते हैं, और (३) आपके समाज या कार्यक्षेत्र की कोई एक वास्तविक आवश्यकता जिसे सूची १ और २ को मिलाकर पूरा किया जा सके।',
      },
      {
        id: 'hp-ch-2',
        chapterNumber: 2,
        title: 'The Art of Unhurried Flow and Longevity Rituals',
        titleHi: 'सहज प्रवाह (Flow) और दीर्घजीवी जीवन-शैली के सूत्र',
        subtitle: 'Turning ordinary daily tasks into meditative absorption',
        subtitleHi: 'साधारण दैनिक कार्यों को ध्यानपूर्ण तल्लीनता और ऊर्जा में बदलने की विधि',
        corePrinciple: 'Hurry fragments the mind; single-pointed presence turns even simple labor into restorative flow.',
        corePrincipleHi: 'हड़बड़ी मन को खण्डित करती है, जबकि एकाग्र उपस्थिति साधारण कार्य को भी ध्यान और आनंद के प्रवाह में बदल देती है।',
        simplifiedExplanation:
          'Longevity cultures rarely retire into total inactivity. Instead, they stay gently active—tending gardens, perfecting a craft, sharing unhurried meals with neighbors, and stopping before total exhaustion. When you give one task your undivided attention at a challenge level just slightly above your current skill, your mind enters "Flow"—a state where ego anxiety disappears and energy renews itself.',
        simplifiedExplanationHi:
          'दीर्घायु और स्वस्थ समाजों में लोग कभी भी पूरी तरह निष्क्रिय नहीं बैठते। वे जीवन भर किसी न किसी सार्थक कार्य, बागवानी, हस्तशिल्प और मित्रों के साथ आत्मीय संवाद में सक्रिय रहते हैं। जब आप एक समय में केवल एक ही कार्य पर पूरा ध्यान लगाते हैं और अपनी क्षमता से थोड़ा-सा ऊँचा लक्ष्य चुनते हैं, तो मन "प्रवाह" (Flow) की अवस्था में प्रवेश कर जाता है जहाँ तनाव समाप्त हो जाता है।',
        advancedExplanation:
          'Csikszentmihalyi’s flow research shows that optimal experience occurs when perceived challenge matches high skill engagement with immediate feedback, transiently down-regulating the medial prefrontal cortex (self-conscious monitoring) while elevating intrinsic neurochemical reward.',
        advancedExplanationHi:
          'मनोवैज्ञानिक मिहाली चिकसेंटमिहाली के "फ़्लो" अनुसन्धान बताते हैं कि जब कार्य की चुनौती और व्यक्ति के कौशल में सन्तुलन होता है तथा ध्यान पूरी तरह वर्तमान क्रिया पर टिकता है, तो मस्तिष्क का आत्म-आलोचना करने वाला भाग शांत हो जाता है और व्यक्ति गहन रचनात्मक आनंद का अनुभव करता है।',
        originalExample:
          'Master woodworker Harish begins every morning by sharpening his chisels by hand for twelve minutes without checking his phone. That sensory ritual transitions his nervous system into deep concentration before he touches a single piece of timber.',
        originalExampleHi:
          'काष्ठ-शिल्पी हरीश जी प्रतिदिन प्रातः फोन देखे बिना बारह मिनट तक अपने औज़ारों को हाथ से धार लगाते हैं। यह शांत संवेदी नियम उनके मन को भटकाव से समेटकर गहरी एकाग्रता में ले आता है, जिसके बाद उनका पूरा दिन सहज प्रवाह में बीतता है।',
        practicalApplication: [
          'Practice Single-Task Immersion: choose one 45-minute task daily where all notifications are off and your only goal is craftsmanship.',
          'Follow the 80% Vitality Principle: stop eating when 80% full, and end your work session while you still know the first step for tomorrow.',
        ],
        practicalApplicationHi: [
          'एकल-कार्य तल्लीनता (Single-Task Immersion): प्रतिदिन ४५ मिनट का एक ऐसा कार्य चुनें जिसमें सभी डिजिटल व्यवधान बंद हों और आपका पूरा ध्यान केवल कार्य की गुणवत्ता पर हो।',
          '८०% सन्तुलन सूत्र अपनाएँ: भूख से थोड़ा कम (८०%) भोजन करें, और दिन का कार्य तब विराम दें जब अगले दिन का पहला कदम आपके मन में स्पष्ट हो।',
        ],
        exerciseTitle: 'Designing Your Daily Flow Ritual',
        exerciseTitleHi: 'दैनिक प्रवाह-अनुष्ठान का निर्माण',
        exercisePrompt:
          'Choose one routine daily activity you normally rush through. Redesign it with three deliberate steps: a 60-second preparation ritual, a clear quality benchmark, and zero multitasking for 25 minutes.',
        exercisePromptHi:
          'अपने दिन के किसी एक ऐसे कार्य को चुनें जिसे आप प्रायः जल्दबाज़ी में निपटाते हैं। उसे तीन चरणों में नया रूप दें: ६० सेकंड की शांत तैयारी, गुणवत्ता का एक स्पष्ट मानक, और २५ मिनट तक बिना किसी मल्टीटास्किंग के पूर्ण एकाग्रता।',
      },
    ],
  },
  {
    id: 'book-strategic-sovereignty',
    domain: 'strategic-dynamics',
    domainLabel: 'Strategic Wisdom & Social Dynamics',
    domainLabelHi: 'रणनीतिक कौशल एवं सामाजिक गतिशीलता',
    seriesTag: 'Strategic Wisdom & Leadership Series · Vol. I',
    seriesTagHi: 'रणनीतिक विवेक एवं नेतृत्व श्रृंखला · खण्ड १',
    title: 'The Chessboard of Quiet Influence',
    titleHi: 'रणनीतिक विवेक और शांत प्रभाव का शतरंज',
    subtitle: 'Mastering Situational Awareness, Reputation Architecture, and Composure in Competitive Arenas',
    subtitleHi: 'जटिल सामाजिक व व्यावसायिक परिस्थितियों में दूरदर्शिता, प्रतिष्ठा-रक्षा और भावनात्मक संयम के मौलिक सिद्धान्त',
    tagline: 'True power is never loud; it resides in asymmetric preparation, emotional self-command, and strategic timing.',
    taglineHi: 'वास्तविक सामर्थ्य कभी कोलाहल नहीं करता; वह गहरी तैयारी, भावनात्मक आत्म-संयम और सही समय की पहचान में निवास करता है।',
    readTime: '58 min study',
    readTimeHi: '५८ मिनट अध्ययन',
    difficulty: 'Advanced',
    difficultyHi: 'उन्नत स्तर',
    coverImageUrl: '/src/assets/images/lib_strategy_chess_1796116898905.webp',
    coverImageAlt: 'Dramatic light across carved chess pieces symbolizing strategic foresight and composure',
    accentColor: '#EAB308',
    secondaryColor: '#EF4444',
    coverSymbol: 'chess',
    overview:
      'An independent educational treatise on strategic thinking, organizational dynamics, and protective diplomacy. Rather than teaching cynicism, this volume examines how power, incentives, and insecurities operate in real institutions—empowering you to navigate complex arenas with foresight, dignity, and unshakable leverage.',
    overviewHi:
      'रणनीतिक चिन्तन, संगठनात्मक व्यवहार और कूटनीतिक विवेक पर एक स्वतंत्र एवं गहन अध्ययन। यह पुस्तक किसी नकारात्मक छल-कपट के बजाय यह सिखाती है कि वास्तविक दुनिया में स्वार्थ, असुरक्षा और शक्ति-सन्तुलन कैसे काम करते हैं—ताकि आप अपनी गरिमा और नैतिकता बनाए रखते हुए हर जटिल परिस्थिति में अजेय रह सकें।',
    corePillars: [
      'Strategic Silence & Information Asymmetry',
      'Incentive Mapping Over Stated Intentions',
      'Reputation Fortress & Indispensable Competence',
      'Timing, Patience & Non-Reactive Positioning',
    ],
    corePillarsHi: [
      'रणनीतिक मौन और सूचना का सन्तुलन',
      'शब्दों के बजाय वास्तविक प्रेरणाओं (Incentives) को पढ़ना',
      'अटूट प्रतिष्ठा और अपरिहार्य दक्षता का निर्माण',
      'सही समय की प्रतीक्षा और अप्रतिक्रियाशील स्थिरता',
    ],
    chapters: [
      {
        id: 'ss-ch-1',
        chapterNumber: 1,
        title: 'The Economy of Words: Why Restraint Commands Authority',
        titleHi: 'शब्दों का अर्थशास्त्र: संयमित वाणी से प्रभाव और गरिमा का निर्माण',
        subtitle: 'How over-explaining leaks leverage and strategic listening reveals the board',
        subtitleHi: 'अधिक बोलने से आपकी रणनीति कैसे कमजोर पड़ती है और गहन श्रवण कैसे बढ़त दिलाता है',
        corePrinciple: 'The person who speaks least out of anxiety learns the most about everyone else’s position.',
        corePrincipleHi: 'जो व्यक्ति अपनी घबराहट या अहंकार के वशीभूत होकर कम बोलता है, वह कक्ष में उपस्थित अन्य सभी की वास्तविक स्थिति को सबसे स्पष्ट रूप से समझ लेता है।',
        simplifiedExplanation:
          'When people feel nervous or eager to impress, they talk too much—revealing their plans prematurely, justifying themselves unnecessarily, and giving away their negotiating baseline. Deliberate restraint does the opposite: when you speak concisely, pause comfortably before answering, and ask sharp questions, others naturally fill the silence with crucial information.',
        simplifiedExplanationHi:
          'जब लोग भीतर से असुरक्षित होते हैं या दूसरों को प्रभावित करना चाहते हैं, तो वे आवश्यकता से अधिक बोलने लगते हैं। इस प्रक्रिया में वे अपनी अधूरी योजनाएँ, अपनी कमजोरियाँ और अपनी सीमाएँ समय से पहले उजागर कर देते हैं। इसके विपरीत, जब आप नपे-तुले शब्दों में बोलते हैं, उत्तर देने से पहले शांत विराम लेते हैं और सटीक प्रश्न पूछते हैं, तो सामने वाला व्यक्ति स्वयं ही महत्वपूर्ण तथ्य प्रकट कर देता है।',
        advancedExplanation:
          'In game theory and negotiation dynamics, premature disclosure collapses information asymmetry and anchors bargaining ranges against the speaker. Strategic silence increases perceived status (status-characteristics theory) while preserving optionality until counterparts commit their positions.',
        advancedExplanationHi:
          'गेम थ्योरी (Game Theory) और संवाद-मनोविज्ञान के अनुसार, समय से पूर्व अपनी पूरी रणनीति खोल देने से "सूचना विषमता" (Information Asymmetry) समाप्त हो जाती है और आपके विकल्प सीमित हो जाते हैं। संयमित मौन न केवल आपकी गरिमा और विश्वसनीयता बढ़ाता है, बल्कि सामने वाले के वास्तविक इरादों को समझने तक आपके सभी विकल्प खुले रखता है।',
        originalExample:
          'During a tense supply-chain renegotiation, procurement director Rajat resisted the urge to immediately state his maximum budget. By asking two calm questions about the vendor’s Q4 warehouse utilization and pausing in silence for six seconds, the vendor voluntarily offered a 14% volume discount to secure early commitment.',
        originalExampleHi:
          'आपूर्ति-श्रृंखला के एक महत्वपूर्ण समझौते में निदेशक रजत ने तुरंत अपना अधिकतम बजट बताने की जल्दबाज़ी नहीं की। उन्होंने आपूर्तिकर्ता की चौथी तिमाही की गोदाम-क्षमता पर दो शांत प्रश्न पूछे और ६ सेकंड का मौन रखा। उस मौन को भरने के लिए आपूर्तिकर्ता ने स्वयं ही दीर्घकालिक अनुबन्ध के बदले १४% छूट का प्रस्ताव रख दिया।',
        practicalApplication: [
          'Never announce a major project before its foundational milestone is already built and undeniable.',
          'Practice the 4-Second Pause in negotiations: when someone finishes speaking, count four seconds silently before responding.',
        ],
        practicalApplicationHi: [
          'किसी भी बड़ी योजना की घोषणा तब तक न करें जब तक उसका मूल आधार बनकर तैयार और प्रमाणित न हो जाए।',
          'महत्वपूर्ण संवाद में ४-सेकंड के विराम का अभ्यास करें: सामने वाले की बात पूरी होने पर उत्तर देने से पूर्व मन में चार सेकंड शांत रहें।',
        ],
        exerciseTitle: 'The Information Discipline Audit',
        exerciseTitleHi: 'वाणी-संयम एवं संवाद ऑडिट',
        exercisePrompt:
          'Review your last three high-stakes meetings. Identify one instance where you over-explained out of nervousness or pride, and rewrite your contribution in two crisp, high-impact sentences.',
        exercisePromptHi:
          'अपनी पिछली तीन महत्वपूर्ण बैठकों या संवादों का स्मरण करें। ऐसा एक अवसर पहचानें जहाँ आपने संकोच या उत्साह में आवश्यकता से अधिक स्पष्टीकरण दिया। अब उसी बात को केवल दो सशक्त और स्पष्ट वाक्यों में पुनः लिखें।',
      },
      {
        id: 'ss-ch-2',
        chapterNumber: 2,
        title: 'Reading Incentives Instead of Promises: Navigating Ego and Hierarchy',
        titleHi: 'वादों के बजाय हितों को पढ़ना: पदानुक्रम और अहंकार का सन्तुलित प्रबन्धन',
        subtitle: 'How to align your proposals with what decision-makers actually value and fear',
        subtitleHi: 'निर्णयकर्ताओं की वास्तविक प्राथमिकताओं और असुरक्षाओं को समझकर सहयोग प्राप्त करने की कला',
        corePrinciple: 'People rarely act against their core incentives; align with their interests rather than appealing only to your own needs.',
        corePrincipleHi: 'लोग शायद ही कभी अपने मूल हितों के विरुद्ध कार्य करते हैं; इसलिए केवल अपनी आवश्यकता बताने के बजाय अपने प्रस्ताव को सामने वाले के वास्तविक हित से जोड़ें।',
        simplifiedExplanation:
          'Two common strategic blunders derail talented professionals: First, outshining an insecure superior in a way that makes them feel replaceable. Second, asking for support by talking only about what you want. Wise strategists look beneath polite speeches to ask: "What pressure is this person facing right now, and how does my work make them look visionary and secure?"',
        simplifiedExplanationHi:
          'प्रतिभाशाली लोग अक्सर दो रणनीतिक भूलें कर बैठते हैं: पहली, किसी असुरक्षित वरिष्ठ अधिकारी के सामने अपनी प्रतिभा का ऐसा प्रदर्शन करना जिससे उसे अपनी स्थिति खतरे में लगे; और दूसरी, सहयोग माँगते समय केवल अपनी आवश्यकता की बात करना। कुशल रणनीतिकार सतही बातों के नीचे झाँककर देखता है कि "इस समय सामने वाले व्यक्ति पर किस बात का दबाव है, और मेरा कार्य उसकी सफलता व प्रतिष्ठा को कैसे मजबूत कर सकता है?"',
        advancedExplanation:
          'Principal-agent theory and organizational politics research show that institutional actors optimize for status preservation, risk mitigation, and credit visibility. Framing innovations as extensions of existing leadership priorities lowers threat perception and accelerates coalition building.',
        advancedExplanationHi:
          'संगठनात्मक व्यवहार और प्रिंसिपल-एजेंट सिद्धान्त दर्शाते हैं कि किसी भी संस्था में निर्णय लेने वाले लोग अपनी प्रतिष्ठा की सुरक्षा और जोखिम-न्यूनतमकरण को सर्वोच्च प्राथमिकता देते हैं। जब आप अपने नवाचार को नेतृत्व की पूर्व-घोषित प्राथमिकताओं के विस्तार के रूप में प्रस्तुत करते हैं, तो प्रतिरोध समाप्त हो जाता है और सहयोग सहज मिल जाता है।',
        originalExample:
          'When junior engineer Tanvi discovered a major security flaw in her department’s flagship app, she avoided embarrassing her division head in the company-wide channel. Instead, she brought him a private patch brief titled "Strengthening Your Q3 Reliability Initiative," turning a potential adversary into her strongest sponsor.',
        originalExampleHi:
          'जब कनिष्ठ अभियंता तन्वी को अपने विभाग के मुख्य ऐप में एक बड़ी सुरक्षा चूक मिली, तो उसने सार्वजनिक समूह में लिखकर अपने विभागाध्यक्ष को असहज नहीं किया। इसके बजाय उसने समाधान-प्रस्ताव तैयार करके व्यक्तिगत रूप से भेंट किया और उसे विभागाध्यक्ष के "तिमाही विश्वसनीयता अभियान" का हिस्सा बताया। इससे विभागाध्यक्ष उसके सबसे बड़े समर्थक बन गए।',
        practicalApplication: [
          'Before pitching any proposal, write down the top three pressures your counterpart’s boss is judging them on.',
          'Build rare, verifiable competence in a bottleneck skill so your leverage rests on real value rather than political flattery.',
        ],
        practicalApplicationHi: [
          'कोई भी प्रस्ताव रखने से पहले यह लिखें कि सामने वाले व्यक्ति का मूल्यांकन किन तीन मुख्य परिणामों के आधार पर हो रहा है।',
          'किसी ऐसे जटिल कौशल में अपनी अपरिहार्य दक्षता विकसित करें जहाँ आपकी शक्ति चाटुकारिता पर नहीं, बल्कि वास्तविक मूल्य पर टिकी हो।',
        ],
        exerciseTitle: 'The Counterpart Incentive Map',
        exerciseTitleHi: 'सहयोगी हित-मानचित्रण अभ्यास',
        exercisePrompt:
          'Select one key decision-maker you need agreement from. Write down: (1) Their primary metric of success, (2) Their biggest professional fear, and (3) How to reframe your request so it directly solves #1 and protects against #2.',
        exercisePromptHi:
          'किसी ऐसे प्रमुख व्यक्ति को चुनें जिसकी सहमति आपके कार्य के लिए आवश्यक है। लिखें: (१) उनकी सफलता का मुख्य पैमाना क्या है, (२) उनकी सबसे बड़ी व्यावसायिक चिंता क्या है, और (३) आप अपने प्रस्ताव को इस प्रकार कैसे प्रस्तुत करें कि वह उनके पहले लक्ष्य को पूरा करे और दूसरी चिंता का समाधान बने।',
      },
      {
        id: 'ss-ch-3',
        chapterNumber: 3,
        title: 'Emotional Unflappability: Never Let Provocation Dictate Your Move',
        titleHi: 'भावनात्मक अजेयता: उकसावे के जाल में न फँसने का रणनीतिक नियम',
        subtitle: 'Why losing your temper transfers your power directly to your opponent',
        subtitleHi: 'क्रोध या हड़बड़ी में प्रतिक्रिया देने से आपकी शक्ति सामने वाले के हाथ में कैसे चली जाती है',
        corePrinciple: 'Whoever can provoke you into an impulsive reaction effectively controls your behavior.',
        corePrincipleHi: 'जो व्यक्ति आपको उकसाकर आवेगपूर्ण प्रतिक्रिया देने पर विवश कर सकता है, वह परोक्ष रूप से आपके व्यवहार का नियन्त्रक बन जाता है।',
        simplifiedExplanation:
          'In competitive environments, rivals sometimes use bait—unfair criticism, sudden delays, or personal slights—to make you react emotionally. The moment you lash out in anger, onlookers stop noticing the rival’s provocation and focus only on your outburst. Responding with icy composure or strategic humor disarms the trap and forces your counterpart onto your terrain.',
        simplifiedExplanationHi:
          'प्रतिस्पर्धी वातावरण में कई बार विरोधी पक्ष अनुचित टिप्पणी, अचानक देरी या कटाक्ष का चारा फेंकता है ताकि आप अपना आपा खो बैठें। जैसे ही आप क्रोध में तीखी प्रतिक्रिया देते हैं, देखने वालों का ध्यान विरोधी के उकसावे से हटकर आपके व्यवहार पर चला जाता है। इसके विपरीत, पूर्ण शांति, तथ्यपरक मुस्कान और अडिग संयम से उत्तर देना हर उकसावे को निष्प्रभावी कर देता है।',
        advancedExplanation:
          'Strategic interaction analysis confirms that emotional volatility increases predictability. When an actor’s triggers are visible, adversaries exploit them to induce costly unforced errors. Maintaining affective neutrality preserves cognitive bandwidth and projects high deterrence.',
        advancedExplanationHi:
          'रणनीतिक विश्लेषण के अनुसार, भावनात्मक अस्थिरता व्यक्ति को पूर्वानुमेय (Predictable) बना देती है। यदि दूसरों को पता चल जाए कि आपको किस बात से तुरंत क्रोध आता है, तो वे आपसे गलती करवाने के लिए उसी ट्रिगर का उपयोग करेंगे। भावनात्मक तटस्थता आपकी बौद्धिक क्षमता को सुरक्षित रखती है और सामने वाले पर मनोवैज्ञानिक बढ़त बनाती है।',
        originalExample:
          'During a live panel debate, a competitor mocked Dr. Kabir’s clean-energy prototype as "academic daydreaming." Instead of snapping back, Kabir smiled warmly, pulled out a certified third-party field scorecard, and invited the competitor to compare raw efficiency numbers—shifting the entire audience’s respect in thirty seconds.',
        originalExampleHi:
          'एक सार्वजनिक परिचर्चा के दौरान एक प्रतिस्पर्धी ने डॉ. कबीर के स्वच्छ-ऊर्जा मॉडल को "किताबी कल्पना" कहकर उपहास उड़ाया। क्रोधित होने के बजाय डॉ. कबीर ने सहज मुस्कान के साथ स्वतंत्र प्रयोगशाला का प्रमाणित डेटा-कार्ड सामने रखा और प्रतिस्पर्धी को वास्तविक आँकड़ों की तुलना करने के लिए आमंत्रित किया—तीस सेकंड में पूरे सभागार का सम्मान डॉ. कबीर के पक्ष में आ गया।',
        practicalApplication: [
          'Treat every personal provocation as a tactical test: ask silently, "What error are they hoping my anger will make right now?"',
          'Never send a contentious message or email on the same day it is drafted.',
        ],
        practicalApplicationHi: [
          'प्रत्येक उकसावे को एक रणनीतिक परीक्षा मानें: मन ही मन पूछें—"सामने वाला मेरे क्रोध से अभी कौन-सी गलती करवाना चाहता है?"',
          'विवाद या तनाव से भरा कोई भी संदेश या पत्र लिखने के तुरंत बाद न भेजें; उसे अगले दिन शांत मन से पढ़ने के बाद ही निर्णय लें।',
        ],
        exerciseTitle: 'The Provocation Disarm Protocol',
        exerciseTitleHi: 'उकसावा-निष्क्रियकरण अभ्यास',
        exercisePrompt:
          'Identify one recurring situation or person that tests your patience. Write a pre-scripted, calm, factual 15-word response and practice delivering it with a slow, lowered vocal tone.',
        exercisePromptHi:
          'किसी ऐसी परिस्थिति या व्यक्ति को पहचानें जो बार-बार आपके धैर्य की परीक्षा लेता है। उसके लिए १५ शब्दों का एक शांत, तथ्यपरक और गरिमामय उत्तर पहले से लिखकर तैयार करें तथा उसे धीमे और स्थिर स्वर में बोलने का अभ्यास करें।',
      },
    ],
  },
  {
    id: 'book-diplomatic-leverage',
    domain: 'strategic-dynamics',
    domainLabel: 'Strategic Wisdom & Social Dynamics',
    domainLabelHi: 'रणनीतिक कौशल एवं सामाजिक गतिशीलता',
    seriesTag: 'Strategic Wisdom & Leadership Series · Vol. II',
    seriesTagHi: 'रणनीतिक विवेक एवं नेतृत्व श्रृंखला · खण्ड २',
    title: 'The Architecture of Ethical Leverage & Negotiation',
    titleHi: 'कूटनीतिक संवाद और नैतिक प्रभाव की संरचना',
    subtitle: 'Building Win-Win Alliances, Protecting Boundaries, and Negotiating from Strength',
    subtitleHi: 'सशक्त गठबन्धन बनाने, अपनी सीमाओं की रक्षा करने और आत्मविश्वास के साथ समझौता करने की व्यावहारिक कला',
    tagline: 'Negotiation is not warfare; it is the collaborative design of agreements backed by real alternatives.',
    taglineHi: 'सफल संवाद युद्ध नहीं है; यह मजबूत विकल्पों के आधार पर दोनों पक्षों के लिए सार्थक सहमति गढ़ने की कला है।',
    readTime: '44 min study',
    readTimeHi: '४४ मिनट अध्ययन',
    difficulty: 'Intermediate → Advanced',
    difficultyHi: 'मध्यम से उन्नत स्तर',
    coverImageUrl: '/src/assets/images/lib_strategy_chess_1796116898905.webp',
    coverImageAlt: 'Architectural bridge spans meeting in balanced symmetry representing strategic negotiation and alliance',
    accentColor: '#F59E0B',
    secondaryColor: '#38BDF8',
    coverSymbol: 'prism',
    overview:
      'An independent guide to high-stakes communication, alliance building, and negotiation. Learn how to cultivate strong walk-away alternatives, use calibrated open questions, and turn friction into durable partnerships.',
    overviewHi:
      'उच्च-स्तरीय संवाद, गठबन्धन निर्माण और समझौता-कौशल पर एक स्वतंत्र अध्ययन पुस्तक। इसमें सिखाया गया है कि आप अपने विकल्पों (Alternatives) को कैसे मजबूत करें, सटीक प्रश्नों से संवाद की दिशा कैसे बदलें और टकराव को दीर्घकालिक सहयोग में कैसे रूपान्तरित करें।',
    corePillars: [
      'Strengthening Your Independent Alternatives',
      'Calibrated Questions ("How" and "What")',
      'Separating People from the Structural Problem',
    ],
    corePillarsHi: [
      'अपने स्वतंत्र विकल्पों (Walk-Away Power) को सशक्त बनाना',
      'नपे-तुले प्रश्नों ("कैसे" और "क्या") द्वारा समाधान खोजना',
      'व्यक्तिगत अहंकार को मूल समस्या से अलग रखना',
    ],
    chapters: [
      {
        id: 'dl-ch-1',
        chapterNumber: 1,
        title: 'The Power of Real Alternatives: Why Optionality Creates Calm',
        titleHi: 'विकल्पों की शक्ति: जब आपके पास दूसरा मार्ग होता है तो संवाद में शांति आती है',
        subtitle: 'Why you should never enter a negotiation with only one acceptable survival outcome',
        subtitleHi: 'केवल एक ही विकल्प पर निर्भर रहकर समझौते की मेज़ पर बैठना क्यों जोखिमपूर्ण है',
        corePrinciple: 'Your composure at the table is directly proportional to the strength of the alternative waiting outside the room.',
        corePrincipleHi: 'वार्ता की मेज़ पर आपका आत्मविश्वास और शांति सीधे इस बात पर निर्भर करती है कि उस कक्ष के बाहर आपके पास कितना मजबूत दूसरा विकल्प तैयार है।',
        simplifiedExplanation:
          'When you have only one client, one job lead, or one supplier, you cannot truly negotiate—you can only plead. Desperation leaks through your tone and body language. Before entering any high-stakes discussion, invest 80% of your preparation into building at least two viable alternative paths. When you genuinely know you will thrive even if you walk away, your presence becomes magnetic and fair-minded.',
        simplifiedExplanationHi:
          'जब आपके पास केवल एक ही ग्राहक, एक ही अवसर या एक ही आपूर्तिकर्ता होता है, तो आप वास्तव में वार्ता नहीं कर पाते—आप केवल याचना की स्थिति में होते हैं। आपकी विवशता आपके स्वर से झलकने लगती है। इसलिए किसी भी महत्वपूर्ण संवाद में जाने से पूर्व अपनी ८०% तैयारी कम से कम दो अन्य व्यावहारिक विकल्प विकसित करने में लगाएँ। जब आप जानते हैं कि समझौता न होने पर भी आप सुरक्षित हैं, तो आपकी उपस्थिति अत्यंत प्रभावशाली हो जाती है।',
        advancedExplanation:
          'In negotiation theory, the Best Alternative to a Negotiated Agreement (BATNA) defines the reservation price and psychological power balance. Expanding your alternative set shifts cognitive appraisal from threat-avoidance to value-creation.',
        advancedExplanationHi:
          'वार्ता-सिद्धान्त (Negotiation Theory) में सर्वोत्तम वैकल्पिक मार्ग (BATNA) ही किसी पक्ष की वास्तविक शक्ति निर्धारित करता है। जब आपके पास ठोस विकल्प होते हैं, तो आपका मस्तिष्क भय-निवारण मोड से निकलकर मूल्य-सृजन (Value Creation) मोड में काम करता है।',
        originalExample:
          'Freelance industrial designer Neeraj always maintained two active retainer leads before negotiating annual renewals with his largest corporate account. Because he never feared losing the contract, he calmly declined unpaid scope creep and secured a 22% rate increase.',
        originalExampleHi:
          'स्वतंत्र औद्योगिक डिज़ाइनर नीरज अपने सबसे बड़े कॉर्पोरेट ग्राहक के साथ वार्षिक नवीनीकरण वार्ता से पहले हमेशा दो नए संभावित ग्राहकों के साथ संवाद तैयार रखते थे। अनुबन्ध खोने का डर न होने के कारण उन्होंने अतिरिक्त बिना-भुगतान वाले कार्य को विनम्रता से अस्वीकार किया और २२% शुल्क वृद्धि प्राप्त की।',
        practicalApplication: [
          'Never stop cultivating your skill network or pipeline once you feel comfortable in a single arrangement.',
          'Use calibrated implementation questions when pushed on price: "How can we adjust the project scope so it fits that budget while protecting quality?"',
        ],
        practicalApplicationHi: [
          'किसी एक व्यवस्था में सहज हो जाने पर भी अपने कौशल-विस्तार और वैकल्पिक नेटवर्क को विकसित करना कभी बंद न करें।',
          'अनुचित माँग आने पर सीधे विवाद करने के बजाय सधा हुआ प्रश्न पूछें: "गुणवत्ता से समझौता किए बिना इस बजट में कार्य-सीमा को हम कैसे समायोजित कर सकते हैं?"',
        ],
        exerciseTitle: 'The Optionality Builder',
        exerciseTitleHi: 'वैकल्पिक सामर्थ्य निर्माण अभ्यास',
        exercisePrompt:
          'Identify one area of your work or life where you currently feel dependent on a single person or institution. List three concrete steps you will take this month to build two independent alternatives.',
        exercisePromptHi:
          'अपने कार्य या जीवन का कोई एक ऐसा क्षेत्र चुनें जहाँ आप वर्तमान में केवल एक ही व्यक्ति या संस्था पर निर्भर महसूस करते हैं। इस माह दो स्वतंत्र विकल्प तैयार करने के लिए आप कौन-से तीन ठोस कदम उठाएँगे, उन्हें लिखें।',
      },
      {
        id: 'dl-ch-2',
        chapterNumber: 2,
        title: 'Calibrated Questions: Guiding Dialogue Without Triggering Defensiveness',
        titleHi: 'सधे हुए प्रश्न: बिना टकराव के संवाद की दिशा मोड़ने की कला',
        subtitle: 'How "How" and "What" questions invite collaboration where demands fail',
        subtitleHi: 'सीधे विरोध के स्थान पर "कैसे" और "क्या" वाले प्रश्न सामने वाले को समाधान खोजने के लिए कैसे प्रेरित करते हैं',
        corePrinciple: 'Telling people they are wrong hardens their resistance; asking how their proposal can work invites them to solve your problem.',
        corePrincipleHi: 'किसी को सीधे गलत ठहराने से उसका अहंकार अड़ जाता है, जबकि "यह व्यावहारिक रूप से कैसे संभव होगा?" पूछने से वह स्वयं आपकी समस्या सुलझाने लगता है।',
        simplifiedExplanation:
          'When someone makes an unreasonable request—like cutting your deadline in half without reducing workload—saying "No, that’s impossible" often triggers a power struggle. Instead, ask a calm, open-ended question starting with How or What: "How should we reprioritize the current milestones so we can meet that new date safely?" Now your counterpart has to mentally step into your reality and help engineer the solution.',
        simplifiedExplanationHi:
          'जब कोई व्यक्ति अव्यावहारिक माँग रखता है—जैसे संसाधन बढ़ाए बिना समय-सीमा आधी कर देना—तो सीधे "यह असंभव है" कहने से टकराव बढ़ता है। इसके बजाय शांत स्वर में "कैसे" या "क्या" से जुड़ा प्रश्न पूछें—"गुणवत्ता सुरक्षित रखते हुए इस नई तिथि को पूरा करने के लिए हम वर्तमान कार्यों की प्राथमिकता कैसे तय करें?" ऐसा पूछते ही सामने वाले को आपकी व्यावहारिक वास्तविकता में उतरकर समाधान सोचना पड़ता है।',
        advancedExplanation:
          'Behavioral negotiation research shows that open-ended implementation questions ("How" and "What") shift cognitive load onto the counterpart while preserving their sense of autonomy, avoiding psychological reactance (Brehm).',
        advancedExplanationHi:
          'संवाद-मनोविज्ञान के अनुसार, "क्यों" से शुरू होने वाले प्रश्न सामने वाले को बचाव की मुद्रा (Psychological Reactance) में ला देते हैं, जबकि "कैसे" और "क्या" वाले कार्यान्वयन-प्रश्न सामने वाले की स्वायत्तता का सम्मान करते हुए उसे व्यावहारिक सीमाओं पर विचार करने के लिए प्रेरित करते हैं।',
        originalExample:
          'When a client demanded custom analytics dashboards at zero extra cost, project lead Aparna avoided an argument and asked: "What parts of the mobile module should we defer to Phase 2 so our team can allocate hours to this custom dashboard?" The client immediately chose to pay for a dedicated sprint instead.',
        originalExampleHi:
          'जब एक ग्राहक ने बिना अतिरिक्त शुल्क के नए जटिल डैशबोर्ड जोड़ने की माँग की, तो परियोजना प्रमुख अपर्णा ने बहस करने के बजाय शांत प्रश्न पूछा—"इस नए डैशबोर्ड के लिए समय निकालने हेतु हम वर्तमान मोबाइल मॉड्यूल के किन भागों को अगले चरण के लिए स्थगित करें?" ग्राहक ने तुरंत स्थिति समझी और नए कार्य के लिए अलग से बजट स्वीकृत कर दिया।',
        practicalApplication: [
          'Eliminate accusatory "Why did you..." questions during conflict; replace them with "What were we hoping to achieve..." or "How can we resolve..."',
          'Keep three calibrated questions written in your meeting notebook before entering any difficult conversation.',
        ],
        practicalApplicationHi: [
          'मतभेद के समय "आपने ऐसा क्यों किया?" जैसे आरोपपूर्ण प्रश्नों के स्थान पर "हम इसे किस प्रकार संतुलित कर सकते हैं?" का प्रयोग करें।',
          'किसी भी कठिन बैठक में जाने से पूर्व अपनी डायरी में तीन सधे हुए कार्यान्वयन-प्रश्न पहले से लिखकर ले जाएँ।',
        ],
        exerciseTitle: 'The Question Reframe Workshop',
        exerciseTitleHi: 'प्रश्न-रूपान्तरण अभ्यास',
        exercisePrompt:
          'Write down one unreasonable demand or difficult conflict you are facing. Draft three calm questions beginning with "How" or "What" that invite the other person to co-solve the constraint.',
        exercisePromptHi:
          'वर्तमान में आप जिस किसी कठिन माँग या असहमति का सामना कर रहे हैं, उसे लिखें। अब "कैसे" या "क्या" से प्रारम्भ होने वाले तीन शांत प्रश्न तैयार करें जो सामने वाले को समस्या के समाधान में भागीदार बना दें।',
      },
    ],
  },
  {
    id: 'book-micro-habit-architecture',
    domain: 'habit-architecture',
    domainLabel: 'Micro-Habits & Behavioural Systems',
    domainLabelHi: 'सूक्ष्म आदतें एवं व्यवहार तन्त्र',
    seriesTag: 'Behavioral Architecture Series · Vol. I',
    seriesTagHi: 'व्यवहार एवं आदत निर्माण श्रृंखला · खण्ड १',
    title: 'The Compounding Lattice of Micro-Habits',
    titleHi: 'सूक्ष्म आदतों का चक्रवृद्धि विज्ञान और व्यवहार-तन्त्र',
    subtitle: 'Designing Frictionless Systems, Identity-Driven Routines, and 1% Daily Momentum',
    subtitleHi: 'बिना इच्छाशक्ति के थकान के स्वतः चलने वाली आदतें, वातावरण-डिज़ाइन और प्रतिदिन १% प्रगति की व्यावहारिक प्रणाली',
    tagline: 'You do not rise to the height of your sudden bursts of motivation; you stabilize at the architecture of your daily systems.',
    taglineHi: 'आप कभी-कभार उठने वाले जोश की ऊँचाई तक नहीं पहुँचते, बल्कि अपनी दैनिक आदतों और व्यवस्थाओं के स्तर पर टिके रहते हैं।',
    readTime: '52 min study',
    readTimeHi: '५२ मिनट अध्ययन',
    difficulty: 'Foundational → Advanced',
    difficultyHi: 'सरल से उन्नत स्तर',
    coverImageUrl: '/src/assets/images/lib_habit_lattice_1796116899785.webp',
    coverImageAlt: 'Precision geometric lattice and stacked stone balance representing micro-habits and compounding systems',
    accentColor: '#34D399',
    secondaryColor: '#38BDF8',
    coverSymbol: 'lattice',
    overview:
      'An independent, comprehensive guide to behavioral design and habit architecture. Learn why willpower fails when environment opposes you, how to shrink new habits below the threshold of resistance, and how to anchor routines to your deepest sense of identity.',
    overviewHi:
      'आदत-निर्माण और व्यवहार-डिज़ाइन पर एक मौलिक एवं वैज्ञानिक अध्ययन पुस्तक। इसमें स्पष्ट किया गया है कि जब आपका वातावरण आपके विरुद्ध हो तो केवल इच्छाशक्ति क्यों हार जाती है, किसी नई आदत को इतना सरल कैसे बनाया जाए कि मन उसका विरोध ही न कर सके, और आदतों को अपनी पहचान का हिस्सा कैसे बनाया जाए।',
    corePillars: [
      'Identity-First Habit Anchoring',
      'The Four-Stage Behavioral Loop (Trigger, Desire, Action, Feedback)',
      'Friction Engineering & Environment Design',
      'The Two-Minute Entry Threshold & Never Missing Twice',
    ],
    corePillarsHi: [
      'परिणाम के बजाय पहचान (Identity) पर आधारित आदत-निर्माण',
      'व्यवहार के चार चरण: संकेत, आकर्षण, क्रिया और सन्तुष्टि',
      'वातावरण डिज़ाइन और घर्षण-नियन्त्रण (Friction Engineering)',
      '२-मिनट का प्रवेश नियम और "कभी लगातार दो बार न चूकने" का सिद्धान्त',
    ],
    chapters: [
      {
        id: 'mh-ch-1',
        chapterNumber: 1,
        title: 'Identity Before Outcomes: Becoming the Person Who Naturally Acts',
        titleHi: 'लक्ष्य से पहले पहचान: वह व्यक्ति बनना जिसके लिए अनुशासन स्वभाव बन जाए',
        subtitle: 'Why goal-only habits collapse after the finish line and identity habits endure',
        subtitleHi: 'केवल बाहरी परिणाम पर टिकी आदतें क्यों टूट जाती हैं और पहचान से जुड़ी आदतें स्थायी क्यों रहती हैं',
        corePrinciple: 'Lasting change happens when your daily action becomes a vote for who you are, not just a chore to get something.',
        corePrincipleHi: 'स्थायी परिवर्तन तब होता है जब आपका दैनिक छोटा कर्म आपकी पहचान के पक्ष में एक प्रमाण बन जाता है, न कि केवल किसी बाहरी लक्ष्य को पाने का बोझ।',
        simplifiedExplanation:
          'Most people start habits by focusing only on what they want to achieve: "I want to lose 8 kilos" or "I want to pass this exam." Once the exam is over—or the scale moves too slowly—they quit. The deeper shift begins with identity: "I am the kind of person who moves my body every morning" or "I am a daily scholar." Every small completed session casts one undeniable vote for that self-image.',
        simplifiedExplanationHi:
          'अधिकांश लोग आदतों की शुरुआत केवल बाहरी परिणाम देखकर करते हैं—"मुझे ८ किलो वजन घटाना है" या "मुझे यह परीक्षा उत्तीर्ण करनी है।" जैसे ही परीक्षा समाप्त होती है या परिणाम में देरी होती है, पुरानी दिनचर्या लौट आती है। स्थायी परिवर्तन पहचान (Identity) से शुरू होता है—"मैं एक ऐसा व्यक्ति हूँ जो प्रतिदिन प्रातः अपने शरीर को सक्रिय रखता है" या "मैं प्रतिदिन स्वाध्याय करने वाला साधक हूँ।" आपका हर छोटा प्रयास इस नई पहचान के पक्ष में एक मत (Vote) बन जाता है।',
        advancedExplanation:
          'Cognitive self-perception theory (Bem) indicates that individuals infer their own traits by observing their repeated overt behaviors. Micro-actions with high consistency generate rapid self-schema updating without triggering ego depletion.',
        advancedExplanationHi:
          'मनोविज्ञान का सेल्फ-परसेप्शन सिद्धान्त (Bem) बताता है कि हमारा मस्तिष्क हमारे ही बार-बार किए गए कार्यों को देखकर हमारी आत्म-छवि (Self-Schema) का निर्माण करता है। जब आप प्रतिदिन बिना नागा कोई छोटा सकारात्मक कार्य करते हैं, तो मस्तिष्क बिना अतिरिक्त इच्छाशक्ति खर्च किए उस गुण को आपका स्वभाव मान लेता है।',
        originalExample:
          'Instead of setting a daunting resolution to write a 300-page history book, schoolteacher Raghav adopted the identity statement: "I am a daily chronicler who writes one verified paragraph before breakfast." In fourteen months, those effortless morning paragraphs compounded into a published manuscript.',
        originalExampleHi:
          '३०० पृष्ठों की पुस्तक लिखने के भारी संकल्प से डरने के बजाय शिक्षक राघव ने अपनी पहचान तय की—"मैं एक दैनिक लेखक हूँ जो नाश्ते से पहले एक प्रामाणिक अनुच्छेद अवश्य लिखता है।" चौदह महीनों में प्रतिदिन के वे सहज अनुच्छेद जुड़कर एक पूर्ण प्रकाशित पुस्तक बन गए।',
        practicalApplication: [
          'Rewrite your top three goals as identity statements starting with: "I am the type of person who consistently..."',
          'Focus on casting 1% daily votes rather than demanding immediate dramatic transformation.',
        ],
        practicalApplicationHi: [
          'अपने तीन प्रमुख लक्ष्यों को पहचान-वाक्य के रूप में लिखें: "मैं एक ऐसा व्यक्ति हूँ जो निरन्तर..."',
          'रातोरात चमत्कार चाहने के बजाय प्रतिदिन १% सुधार के छोटे प्रमाण एकत्र करने पर ध्यान दें।',
        ],
        exerciseTitle: 'The Identity Vote Ledger',
        exerciseTitleHi: 'पहचान-प्रमाण डायरी अभ्यास',
        exercisePrompt:
          'Define one identity you want to embody (e.g., "A calm, focused builder"). List three tiny 2-minute actions you can execute every single day this week to cast three daily votes for that identity.',
        exercisePromptHi:
          'वह एक पहचान लिखें जिसे आप अपने व्यक्तित्व में उतारना चाहते हैं (जैसे—"एक शांत, एकाग्र और अनुशासित निर्माता")। अब ऐसे तीन २-मिनट के छोटे कार्य लिखें जिन्हें आप इस सप्ताह प्रतिदिन करके अपनी इस पहचान को प्रमाणित करेंगे।',
      },
      {
        id: 'mh-ch-2',
        chapterNumber: 2,
        title: 'Friction Engineering: Make Good Habits Effortless and Bad Habits Awkward',
        titleHi: 'वातावरण एवं घर्षण डिज़ाइन: अच्छी आदतों को सहज और बुरी आदतों को कठिन बनाना',
        subtitle: 'How physical and digital room layouts control 70% of your automatic choices',
        subtitleHi: 'आपका भौतिक और डिजिटल वातावरण कैसे आपके ७०% स्वचालित निर्णयों को निर्धारित करता है',
        corePrinciple: 'People who appear to have superhuman discipline usually just live in an environment where temptations require extra steps.',
        corePrincipleHi: 'जिन लोगों में असाधारण आत्म-संयम दिखाई देता है, उन्होंने प्रायः अपने वातावरण को इस प्रकार सजाया होता है जहाँ भटकाव के लिए उन्हें बार-बार संघर्ष ही नहीं करना पड़ता।',
        simplifiedExplanation:
          'Human behavior follows the law of least effort. If your phone sits on your pillow, you will scroll at midnight. If your study notebook sits open on your desk with a pen on top and your phone is charging in another room, reading becomes the easiest default action. Adding just 20 seconds of inconvenience to a bad habit—and removing 20 seconds of setup from a good habit—transforms consistency.',
        simplifiedExplanationHi:
          'मानव व्यवहार सदैव न्यूनतम प्रयास (Law of Least Effort) के मार्ग पर चलता है। यदि आपका फ़ोन तकिए के पास रखा है, तो देर रात तक स्क्रीन देखना स्वाभाविक हो जाएगा। इसके विपरीत, यदि आपकी अध्ययन-पुस्तक मेज़ पर खुली रखी हो और फ़ोन दूसरे कमरे में चार्ज हो रहा हो, तो पढ़ना सबसे सहज विकल्प बन जाता है। किसी बुरी आदत के रास्ते में केवल २० सेकंड की रुकावट जोड़ देना और अच्छी आदत की शुरुआत से २० सेकंड की बाधा हटा देना पूरे परिणाम को बदल देता है।',
        advancedExplanation:
          'Choice architecture and ecological psychology demonstrate that behavior is strongly cue-dependent. Environmental affordances trigger basal ganglia habit loops automatically; altering physical proximity and activation energy bypasses prefrontal willpower fatigue.',
        advancedExplanationHi:
          'चॉइस आर्किटेक्चर (Choice Architecture) और व्यवहारिक मनोविज्ञान सिद्ध करते हैं कि हमारी आदतें वातावरण के संकेतों (Cues) से संचालित होती हैं। जब हम किसी कार्य की "सक्रियण ऊर्जा" (Activation Energy—उसे शुरू करने में लगने वाला प्रारंभिक प्रयास) कम कर देते हैं, तो मस्तिष्क का बेसल गैंग्लिया बिना इच्छाशक्ति की थकान के उस कार्य को स्वतः प्रारम्भ कर देता है।',
        originalExample:
          'To build a daily flute practice habit, classical student Vivek stopped keeping his instrument zipped inside a closet shelf. He placed it on a wooden stand directly beside his morning tea chair. Practice frequency jumped from twice a week to twenty-eight days a month.',
        originalExampleHi:
          'प्रतिदिन बाँसुरी अभ्यास की आदत डालने के लिए विवेक ने अपनी बाँसुरी को अलमारी के भीतर खोल में बंद करके रखना छोड़ दिया। उसने उसे अपनी प्रातःकालीन कुर्सी के ठीक पास एक स्टैंड पर रखना शुरू किया। केवल इस एक बदलाव से उसका अभ्यास सप्ताह में दो दिन से बढ़कर महीने में अट्ठाईस दिन हो गया।',
        practicalApplication: [
          'Reset Every Room for Its Next Purpose: before leaving your desk at night, lay out the exact page or tool needed for tomorrow morning’s first 10 minutes.',
          'Add 3 steps of friction to your top distraction (log out after use, move the app out of the home screen, charge devices outside the bedroom).',
        ],
        practicalApplicationHi: [
          'रात्रि में कार्य समाप्त करते समय अपनी मेज़ को अगली सुबह के पहले १० मिनट के कार्य के लिए पूरी तरह तैयार करके छोड़ें।',
          'अपने सबसे बड़े डिजिटल भटकाव के मार्ग में ३ अतिरिक्त चरण जोड़ें (होम-स्क्रीन से हटाना, लॉग-आउट करना या शयनकक्ष से बाहर रखना)।',
        ],
        exerciseTitle: 'The 20-Second Friction Redesign',
        exerciseTitleHi: '२०-सेकंड घर्षण-सन्तुलन प्रयोग',
        exercisePrompt:
          'Pick one habit you want to build and one habit you want to break. Write down three physical changes you will make to your room or phone within the next 15 minutes to reduce friction for the first and add friction to the second.',
        exercisePromptHi:
          'एक ऐसी आदत चुनें जिसे आप अपनाना चाहते हैं और एक ऐसी जिसे आप छोड़ना चाहते हैं। अगले १५ मिनट के भीतर अपने कमरे या फ़ोन में किए जाने वाले तीन भौतिक बदलाव लिखें जो पहली आदत को अत्यंत सरल और दूसरी को कठिन बना दें।',
      },
      {
        id: 'mh-ch-3',
        chapterNumber: 3,
        title: 'The Two-Minute Gateway and the Rule of Never Missing Twice',
        titleHi: '२-मिनट का प्रवेश-द्वार और लगातार दो बार न चूकने का स्वर्णिम नियम',
        subtitle: 'How to survive low-energy days without breaking your chain of momentum',
        subtitleHi: 'व्यस्त या कम ऊर्जा वाले दिनों में भी अपनी निरन्तरता की श्रृंखला को टूटने से कैसे बचाएँ',
        corePrinciple: 'A habit must be established before it can be expanded; showing up on your worst day protects the identity.',
        corePrincipleHi: 'किसी आदत को बड़ा बनाने से पहले उसे नियमित बनाना अनिवार्य है; सबसे व्यस्त दिन में भी २ मिनट के लिए उपस्थित होना आपकी पहचान को जीवित रखता है।',
        simplifiedExplanation:
          'Perfectionism is the enemy of consistency. People think, "If I can’t study for a full hour today, there’s no point starting." Instead, scale every habit down to a Two-Minute Gateway Version: "Read two pages," "Write three sentences," "Do five stretches." And when life inevitably interrupts you for a day, apply one iron rule: Never miss twice in a row. One missed day is an accident; two missed days is the start of a new habit.',
        simplifiedExplanationHi:
          'पूर्णतावाद (Perfectionism) निरन्तरता का सबसे बड़ा शत्रु है। लोग सोचते हैं कि "यदि आज पूरा एक घण्टा अभ्यास नहीं कर सकता, तो शुरू करने का क्या लाभ?" इसके स्थान पर अपनी हर आदत का एक "२-मिनट का न्यूनतम संस्करण" तय करें—जैसे "दो पृष्ठ पढ़ना", "तीन पंक्तियाँ लिखना" या "पाँच मिनट प्राणायाम करना"। और यदि किसी अपरिहार्य कारण से एक दिन छूट भी जाए, तो एक अटल नियम याद रखें: कभी भी लगातार दो बार न चूकें।',
        advancedExplanation:
          'Behavioral momentum theory demonstrates that maintaining cue-response continuity—even at minimal amplitude—preserves synaptic long-term potentiation (LTP) in striatal habit circuits, preventing extinction bursts.',
        advancedExplanationHi:
          'व्यवहारिक गतिशीलता सिद्धान्त (Behavioral Momentum Theory) बताता है कि कठिन दिनों में कार्य की मात्रा कम होने पर भी यदि "संकेत-प्रतिक्रिया" (Cue-Response) की कड़ी जुड़ी रहती है, तो मस्तिष्क के न्यूरल परिपथ (Striatal Circuits) कमजोर नहीं पड़ते और आदत का प्रवाह बना रहता है।',
        originalExample:
          'During exhausting hospital night shifts, resident physician Dr. Sana kept her fitness identity intact by doing just three minutes of mobility stretches before showering. When her schedule normalized, expanding back to 40-minute sessions required zero mental friction.',
        originalExampleHi:
          'अस्पताल की थकाऊ रात्रि-ड्यूटी के दिनों में भी डॉ. सना ने अपनी स्वास्थ्य-आदत की कड़ी टूटने नहीं दी; वे स्नान से पूर्व केवल तीन मिनट स्ट्रेचिंग अवश्य करती थीं। जब उनकी समय-सारणी सामान्य हुई, तो पुनः ४० मिनट के पूर्ण अभ्यास पर लौटने में उन्हें ज़रा भी मानसिक संघर्ष नहीं करना पड़ा।',
        practicalApplication: [
          'Define a 3-Tier Habit Scale for your top routine: Bronze (2 minutes on chaotic days), Silver (20 minutes on normal days), Gold (45 minutes on peak days).',
          'Track streaks visually and treat the rebound day after any miss as your highest priority.',
        ],
        practicalApplicationHi: [
          'अपनी मुख्य आदत के तीन स्तर तय करें: कांस्य स्तर (अत्यंत व्यस्त दिन में २ मिनट), रजत स्तर (सामान्य दिन में २० मिनट) और स्वर्ण स्तर (उत्तम ऊर्जा वाले दिन में ४५ मिनट)।',
          'किसी भी कारण से एक दिन चूक होने पर अगले दिन के २-मिनट के अभ्यास को अपनी सर्वोच्च प्राथमिकता बनाएँ।',
        ],
        exerciseTitle: 'The Three-Tier Resilience Blueprint',
        exerciseTitleHi: 'त्रि-स्तरीय निरन्तरता ब्लूप्रिंट',
        exercisePrompt:
          'Write down your most important daily habit. Define its exact Bronze (2-min minimum), Silver (standard), and Gold (deep) versions so you never face an "all-or-nothing" collapse again.',
        exercisePromptHi:
          'अपनी सबसे महत्वपूर्ण दैनिक आदत का नाम लिखें। अब उसके कांस्य (२-मिनट न्यूनतम), रजत (सामान्य) और स्वर्ण (गहन) स्तरों को स्पष्ट शब्दों में परिभाषित करें ताकि "सब कुछ या कुछ नहीं" की मानसिकता से आपकी निरन्तरता कभी न टूटे।',
      },
    ],
  },
  {
    id: 'book-deep-focus-citadel',
    domain: 'habit-architecture',
    domainLabel: 'Micro-Habits & Behavioural Systems',
    domainLabelHi: 'सूक्ष्म आदतें एवं व्यवहार तन्त्र',
    seriesTag: 'Behavioral Architecture Series · Vol. II',
    seriesTagHi: 'व्यवहार एवं आदत निर्माण श्रृंखला · खण्ड २',
    title: 'The Citadel of Deep Focus & Dopamine Reset',
    titleHi: 'गहन एकाग्रता का दुर्ग और डोपामाइन सन्तुलन',
    subtitle: 'Reclaiming Attention Span, Mastering Self-Discipline, and Building Rare Creative Output',
    subtitleHi: 'भटकाव-भरे युग में अपनी ध्यान-क्षमता को पुनः जागृत करने, डोपामाइन-चक्र को सन्तुलित करने और उच्च-स्तरीय सृजन की विधि',
    tagline: 'In an economy engineered to harvest fragmented attention, uninterrupted focus is the ultimate superpower.',
    taglineHi: 'जहाँ पूरी दुनिया आपके ध्यान को टुकड़ों में बाँटने में लगी हो, वहाँ अविचलित एकाग्रता ही सबसे बड़ी महाशक्ति है।',
    readTime: '47 min study',
    readTimeHi: '४७ मिनट अध्ययन',
    difficulty: 'Intermediate',
    difficultyHi: 'मध्यम स्तर',
    coverImageUrl: '/src/assets/images/lib_habit_lattice_1796116899785.webp',
    coverImageAlt: 'Warm study lamp illuminating an antique desk and hourglass symbolizing deep focus and mastery',
    accentColor: '#60A5FA',
    secondaryColor: '#F2B84B',
    coverSymbol: 'hourglass',
    overview:
      'An independent educational guide to rebuilding deep concentration, resetting overstimulated dopamine thresholds, and eliminating attention residue. Learn practical protocols to move from scattered busyness to high-value mastery.',
    overviewHi:
      'अति-उत्तेजना और डिजिटल भटकाव के इस दौर में गहन एकाग्रता को पुनः स्थापित करने तथा मस्तिष्क के डोपामाइन-सन्तुलन को सुधारने की एक स्वतंत्र मार्गदर्शिका। यह पुस्तक सतही व्यस्तता से निकलकर उच्च-मूल्य के रचनात्मक कार्य करने की व्यावहारिक प्रणाली सिखाती है।',
    corePillars: [
      'Eliminating Attention Residue Between Tasks',
      'Recalibrating Baseline Dopamine Thresholds',
      'Monastic vs. Rhythmic Deep Work Blocks',
    ],
    corePillarsHi: [
      'कार्यों के बीच "अटेंशन रेज़िड्यू" (ध्यान-अवशेष) को समाप्त करना',
      'अति-उत्तेजना से हटाकर डोपामाइन बेसलाइन को सन्तुलित करना',
      'लयबद्ध गहन-कार्य (Deep Work) खण्डों का निर्माण',
    ],
    chapters: [
      {
        id: 'df-ch-1',
        chapterNumber: 1,
        title: 'The High Cost of Context Switching: Clearing Attention Residue',
        titleHi: 'बार-बार ध्यान बदलने की अदृश्य कीमत: अटेंशन रेज़िड्यू से मुक्ति',
        subtitle: 'Why checking one "quick message" degrades your cognitive capacity for twenty minutes',
        subtitleHi: 'कार्य के बीच में केवल एक "त्वरित संदेश" देख लेना आपकी बौद्धिक क्षमता को २० मिनट तक कैसे घटा देता है',
        corePrinciple: 'When you switch tasks rapidly, part of your working memory stays stuck on the previous tab.',
        corePrincipleHi: 'जब आप एक कार्य से दूसरे कार्य पर तुरंत कूदते हैं, तो आपकी स्मृति और ध्यान का एक बड़ा हिस्सा पिछले अधूरे कार्य में ही अटका रह जाता है।',
        simplifiedExplanation:
          'Your brain does not switch contexts like a light switch; it switches like a heavy ship turning in water. When you glance at a chat notification while solving a complex problem, even for thirty seconds, your mind leaves behind "attention residue." For the next fifteen to twenty minutes, you are operating with reduced cognitive horsepower. Protecting unbroken 60-minute blocks produces more real breakthroughs than eight hours of fragmented multitasking.',
        simplifiedExplanationHi:
          'मानव मस्तिष्क बिजली के स्विच की तरह एक क्षण में एक विषय से दूसरे विषय पर नहीं मुड़ सकता। जब आप किसी गहन अध्ययन या कार्य के बीच केवल ३० सेकंड के लिए कोई संदेश या सोशल फ़ीड देख लेते हैं, तो आपके ध्यान का एक अंश (Attention Residue) वहीं उलझा रह जाता है। अगले १५ से २० मिनट तक आपका मस्तिष्क अपनी पूर्ण क्षमता से काम नहीं कर पाता। इसलिए ६० मिनट का अविच्छिन्न ध्यान ८ घण्टे के खण्डित श्रम से कहीं अधिक मूल्यवान परिणाम देता है।',
        advancedExplanation:
          'Sophie Leroy’s research on attention residue demonstrates that incomplete or briefly sampled secondary tasks maintain persistent activation in executive working memory, impairing subsequent cognitive performance on primary tasks.',
        advancedExplanationHi:
          'शोधकर्ता सोफी लेरॉय के "अटेंशन रेज़िड्यू" अनुसन्धान सिद्ध करते हैं कि जब हम किसी मुख्य कार्य के बीच में कोई दूसरा छोटा कार्य या संदेश देख लेते हैं, तो मस्तिष्क की कार्यकारी स्मृति (Working Memory) में उस दूसरे विषय की हलचल बनी रहती है, जिससे मुख्य कार्य की गुणवत्ता और गहराई तुरंत गिर जाती है।',
        originalExample:
          'Data scientist Farhan realized he was checking team messages 45 times a day. By switching to three scheduled communication windows (11:00 AM, 2:30 PM, and 5:00 PM) and working offline in 75-minute sprints, he finished his weekly modeling workload by Thursday afternoon.',
        originalExampleHi:
          'डेटा वैज्ञानिक फ़रहान ने देखा कि वह दिन में ४५ बार संदेश देखता था। जब उसने संवाद के लिए दिन में केवल तीन निश्चित समय (प्रातः ११:००, दोपहर २:३० और सायं ५:००) तय किए और ७५-मिनट के ऑफ़लाइन खण्डों में कार्य करना शुरू किया, तो उसका पूरे सप्ताह का जटिल कार्य गुरुवार दोपहर तक ही पूर्ण होने लगा।',
        practicalApplication: [
          'Batch all shallow messages and administrative errands into two or three fixed 25-minute windows per day.',
          'Keep a "Capture Pad" beside you during deep focus: whenever an unrelated errand pops into your mind, write it down in 5 seconds and stay inside your current block.',
        ],
        practicalApplicationHi: [
          'सभी सामान्य संदेशों, ईमेल और छोटे प्रशासनिक कार्यों को दिन के दो या तीन निश्चित २५-मिनट के खण्डों में ही समेटें।',
          'गहन अध्ययन के समय पास में एक "कैप्चर पैड" रखें: यदि मन में अचानक कोई दूसरा काम याद आए, तो उसे ५ सेकंड में काग़ज़ पर लिखकर छोड़ दें और वर्तमान कार्य में ही टिके रहें।',
        ],
        exerciseTitle: 'The 75-Minute Citadel Sprint',
        exerciseTitleHi: '७५-मिनट का अविच्छिन्न एकाग्रता दुर्ग',
        exercisePrompt:
          'Schedule one 75-minute block tomorrow morning for your hardest analytical or creative task. Put your phone in airplane mode in another room, close all browser tabs except one, and count how many times your hand instinctively reaches for a distraction.',
        exercisePromptHi:
          'कल प्रातः अपने सबसे महत्वपूर्ण रचनात्मक या अध्ययन कार्य के लिए ७५ मिनट का समय निर्धारित करें। फ़ोन को एयरप्लेन मोड पर रखकर दूसरे कमरे में रखें, केवल आवश्यक पृष्ठ खुला रखें, और एक काग़ज़ पर केवल यह चिह्न लगाते जाएँ कि आपका मन कितनी बार भटकाव की ओर भागने की कोशिश करता है।',
      },
      {
        id: 'df-ch-2',
        chapterNumber: 2,
        title: 'Dopamine Recalibration: Reclaiming the Joy of Effortful Craft',
        titleHi: 'डोपामाइन पुनर्सन्तुलन: सार्थक श्रम में आनंद की वापसी',
        subtitle: 'Why high-stimulation digital feeds make meaningful work feel boring—and how to reverse it',
        subtitleHi: 'अति-उत्तेजक डिजिटल माध्यमों के कारण अध्ययन और सृजन नीरस क्यों लगने लगते हैं तथा इसे कैसे बदलें',
        corePrinciple: 'When you flood your brain with effortless novelty, normal purposeful effort feels painfully slow until you reset your baseline.',
        corePrincipleHi: 'जब मस्तिष्क को बिना श्रम के त्वरित मनोरंजन की आदत पड़ जाती है, तो सार्थक मेहनत भी भारी लगने लगती है—जब तक कि हम अपनी संवेदनशीलता को पुनः सन्तुलित न करें।',
        simplifiedExplanation:
          'Dopamine is not merely the molecule of pleasure; it is the molecule of anticipation and drive. Short-form feeds, constant notifications, and rapid novelty deliver massive spikes of cheap stimulation with zero effort. Compared to that artificial flood, reading a book or building a skill feels dull. By taking deliberate low-stimulation breaks—walking without headphones, sitting with a notebook—you reset your brain’s sensitivity so deep work feels rewarding again.',
        simplifiedExplanationHi:
          'डोपामाइन केवल सुख का रसायन नहीं है, बल्कि यह उत्साह और प्रयास करने की प्रेरणा का रसायन है। छोटी रील्स, अंतहीन स्क्रॉलिंग और लगातार बजते नोटिफिकेशन बिना किसी श्रम के मस्तिष्क को कृत्रिम उत्तेजना से भर देते हैं। उसकी तुलना में पुस्तक पढ़ना या कोई कौशल सीखना धीमा और उबाऊ लगने लगता है। जब आप प्रतिदिन कुछ समय बिना किसी स्क्रीन या हेडफ़ोन के शांत भ्रमण या डायरी-लेखन में बिताते हैं, तो मस्तिष्क की स्वाभाविक संवेदनशीलता लौट आती है और गहन कार्य में पुनः आनंद आने लगता है।',
        advancedExplanation:
          'Neurobiological opponent-process theory (Solomon & Corbit) and tonic-phasic dopamine dynamics show that supraphysiological phasic spikes trigger compensatory down-regulation of tonic baseline dopamine, inducing transient anhedonia toward effort-contingent rewards.',
        advancedExplanationHi:
          'तंत्रिका-विज्ञान का ओपोनेंट-प्रोसेस सिद्धान्त स्पष्ट करता है कि जब कृत्रिम उत्तेजना से डोपामाइन का स्तर बार-बार असामान्य रूप से ऊपर जाता है, तो मस्तिष्क सन्तुलन बनाने के लिए सामान्य बेसलाइन स्तर को नीचे गिरा देता है। इसी कारण साधारण किन्तु मूल्यवान कार्यों में रुचि घट जाती है। अल्प-उत्तेजना के विराम (Low-Stimulation Intervals) इस बेसलाइन को पुनः स्वस्थ स्तर पर ले आते हैं।',
        originalExample:
          'Architecture student Mira replaced her morning 40-minute social-video scroll with a silent courtyard walk and sketchpad session. Within ten days, her ability to read dense structural engineering chapters for two hours straight returned completely.',
        originalExampleHi:
          'वास्तुकला की छात्रा मीरा ने सुबह उठते ही ४० मिनट तक वीडियो स्क्रॉल करने की आदत के स्थान पर शांत आँगन में टहलने और स्केचबुक पर रेखाचित्र बनाने का नियम अपनाया। मात्र दस दिनों के भीतर जटिल तकनीकी अध्यायों को लगातार दो घण्टे तक एकाग्रता से पढ़ने की उसकी क्षमता पूरी तरह लौट आई।',
        practicalApplication: [
          'Never consume high-stimulation feeds before your primary deep-work block of the day; earn your leisure after creation.',
          'Embrace "Unplugged Transitions": walk, commute, or wait in line for 15 minutes a day without pulling out a screen.',
        ],
        practicalApplicationHi: [
          'दिन के मुख्य अध्ययन या रचनात्मक कार्य से पहले कभी भी उच्च-उत्तेजना वाले डिजिटल फ़ीड का सेवन न करें; मनोरंजन को सृजन के बाद का पुरस्कार बनाएँ।',
          'दिन में कम से कम १५ मिनट "स्क्रीन-मुक्त अंतराल" रखें—टहलते या प्रतीक्षा करते समय फ़ोन निकालने के बजाय अपने विचारों को शांत होने दें।',
        ],
        exerciseTitle: 'The 24-Hour Baseline Reset',
        exerciseTitleHi: '२४-घण्टे का डोपामाइन सन्तुलन प्रयोग',
        exercisePrompt:
          'For one full day this week, eliminate all algorithmic short-form feeds and background audio during routine tasks. Notice how your boredom transforms into creative curiosity by evening.',
        exercisePromptHi:
          'इस सप्ताह किसी एक पूरे दिन के लिए शॉर्ट-वीडियो फ़ीड और हर समय पृष्ठभूमि में चलने वाले ऑडियो को बंद रखें। अनुभव करें कि शाम होते-होते प्रारंभिक सूनापन कैसे रचनात्मक जिज्ञासा और मानसिक ताज़गी में बदल जाता है।',
      },
    ],
  },
  {
    id: 'book-craftsman-vitality',
    domain: 'purpose-longevity',
    domainLabel: 'Purposeful Living & Flow',
    domainLabelHi: 'सार्थक जीवन, प्रवाह एवं दीर्घायु',
    seriesTag: 'Living Purpose & Longevity Series · Vol. II',
    seriesTagHi: 'सार्थक जीवन एवं दीर्घायु श्रृंखला · खण्ड २',
    title: 'The Unhurried Craftsman: Presence, Resilience, and Daily Mastery',
    titleHi: 'दीर्घायु शिल्पी: सहज उपस्थिति, कर्म-सौन्दर्य और जीवन-ऊर्जा',
    subtitle: 'Cultivating Patience, Anti-Fragile Stamina, and Joy in Imperfect Progress',
    subtitleHi: 'धैर्य, सतत सुधार, सामुदायिक आत्मीयता और अपूर्णता में भी सौन्दर्य खोजने का जीवन-दर्शन',
    tagline: 'Mastery is not a race against time; it is a lifelong friendship with your craft and community.',
    taglineHi: 'निपुणता समय के विरुद्ध कोई दौड़ नहीं है, बल्कि अपने कर्म, स्वास्थ्य और समाज के साथ आजीवन निभाई जाने वाली मैत्री है।',
    readTime: '44 min study',
    readTimeHi: '४४ मिनट अध्ययन',
    difficulty: 'All Levels',
    difficultyHi: 'सभी स्तरों के लिए',
    coverImageUrl: '/src/assets/images/lib_purpose_ikigai_1796116902667.webp',
    coverImageAlt: 'Handcrafted artisan workshop tools in warm natural light symbolizing patient mastery and purposeful living',
    accentColor: '#F59E0B',
    secondaryColor: '#10B981',
    coverSymbol: 'flame',
    overview:
      'An independent volume exploring how long-lived artisans, scholars, and community builders sustain high vitality across decades without burning out. Learn the principles of patient refinement, micro-recovery, and social warmth.',
    overviewHi:
      'दशकों तक बिना थके उत्साह और उच्च कौशल के साथ कार्य करने वाले शिल्पियों, विद्वानों और साधकों के जीवन-सूत्रों पर आधारित एक स्वतंत्र अध्ययन पुस्तक। इसमें धैर्यपूर्ण सुधार, सूक्ष्म विश्राम और आत्मीय सम्बन्धों के माध्यम से दीर्घकालिक ऊर्जा बनाए रखने की विधि समझाई गई है।',
    corePillars: [
      'Continuous Gentle Refinement Over Burnout Sprints',
      'Micro-Recovery & Nature Immersion',
      'Intergenerational Mentorship & Shared Purpose',
    ],
    corePillarsHi: [
      'थका देने वाली हड़बड़ी के स्थान पर सतत एवं सौम्य सुधार',
      'सूक्ष्म विश्राम और प्रकृति के सान्निध्य से ऊर्जा-नवीनीकरण',
      'पीढ़ियों के बीच ज्ञान-साझाकरण और सामूहिक उद्देश्य',
    ],
    chapters: [
      {
        id: 'cv-ch-1',
        chapterNumber: 1,
        title: 'The Rhythm of Sustainable Mastery: Pacing for Decades, Not Days',
        titleHi: 'सतत निपुणता की लय: कुछ दिनों के जोश नहीं, दशकों की यात्रा की तैयारी',
        subtitle: 'Why frantic sprinting leads to quitting and steady cadence builds legends',
        subtitleHi: 'अत्यधिक हड़बड़ी क्यों थकान में बदल जाती है और बँधी हुई सहज गति कैसे शिखर तक ले जाती है',
        corePrinciple: 'The pace you can sustain joyfully for ten years will always outperform the pace that exhausts you in ten days.',
        corePrincipleHi: 'वह गति जिसे आप दस वर्षों तक प्रसन्नता के साथ बनाए रख सकते हैं, उस तेज़ दौड़ से सदैव श्रेष्ठ होती है जो आपको दस दिनों में ही थकाकर रोक दे।',
        simplifiedExplanation:
          'Modern culture glorifies dramatic all-nighters and heroic exhaustion. Yet the greatest thinkers, artisans, and builders across history operated differently: they kept a remarkably steady daily cadence, stopped working while they still had energy left, slept deeply, and walked outdoors. When you treat your craft as a lifelong garden rather than a battlefield, your creativity compounds peacefully.',
        simplifiedExplanationHi:
          'आधुनिक वातावरण में अक्सर रात-रात भर जागकर खुद को थका देने को ही मेहनत मान लिया जाता है। किन्तु इतिहास के महानतम विचारकों, वैज्ञानिकों और कलाकारों की कार्यशैली भिन्न थी—वे प्रतिदिन एक निश्चित और सन्तुलित समय तक पूर्ण एकाग्रता से कार्य करते थे, थकान की चरम सीमा आने से पहले विराम लेते थे और प्रकृति के संपर्क में रहते थे। जब आप अपने कर्म को युद्धभूमि के बजाय एक उपवन की तरह सींचते हैं, तो आपकी सृजन-क्षमता दशकों तक खिली रहती है।',
        advancedExplanation:
          'Allostatic load research demonstrates that chronic sympathetic nervous system activation without parasympathetic recovery intervals degrades hippocampal neurogenesis and executive creativity. Rhythmic alternation between focused exertion and deliberate rest maximizes long-term skill consolidation.',
        advancedExplanationHi:
          'एलोस्टैटिक लोड (Allostatic Load) पर हुए शोध बताते हैं कि विश्राम के बिना निरन्तर तनाव में काम करने से मस्तिष्क की नई कोशिकाओं के निर्माण (Neurogenesis) और रचनात्मक क्षमता को क्षति पहुँचती है। एकाग्र श्रम और शांत विश्राम का लयबद्ध चक्र ही दीर्घकालिक दक्षता को स्थायी बनाता है।',
        originalExample:
          'Master luthier Govind crafted concert sitars for fifty-two years by working two focused three-hour blocks each day, separated by a midday walk and tea with apprentices. While younger competitors burned out chasing factory quotas, his workshop’s waiting list stretched across three continents.',
        originalExampleHi:
          'वरिष्ठ वाद्य-निर्माता गोविन्द जी ने बावन वर्षों तक उच्च-कोटि के सितारों का निर्माण किया। उनका नियम था—दिन में तीन-तीन घण्टे के दो एकाग्र कार्य-खण्ड और दोपहर में शिष्यों के साथ शांत संवाद व भ्रमण। जहाँ जल्दबाज़ी करने वाले अनेक कारखाने बंद हो गए, वहीं गोविन्द जी की कला की माँग विश्व भर में बनी रही।',
        practicalApplication: [
          'End every workday by writing down the exact first sentence or step you will take tomorrow, then shut down completely.',
          'Protect one restorative non-screen hobby (gardening, walking, music, cooking) that anchors you in physical reality.',
        ],
        practicalApplicationHi: [
          'प्रतिदिन कार्य समाप्त करते समय कल किए जाने वाले पहले कदम को डायरी में लिखें और फिर मन को कार्य से पूरी तरह विश्राम दें।',
          'स्क्रीन से दूर कम से कम एक ऐसा जीवंत शौक (बागवानी, संगीत, भ्रमण या हस्तकला) अवश्य रखें जो आपको प्रकृति और वर्तमान क्षण से जोड़े रखे।',
        ],
        exerciseTitle: 'The Decade-Pace Audit',
        exerciseTitleHi: 'दशक-गति जीवनशैली परीक्षण',
        exercisePrompt:
          'Look at your current weekly schedule and ask: "Could I sustain this exact pace joyfully for the next ten years?" Identify one exhausting habit to remove and one restorative ritual to install this week.',
        exercisePromptHi:
          'अपनी वर्तमान साप्ताहिक दिनचर्या को देखकर स्वयं से पूछें: "क्या मैं इसी गति और शैली को अगले दस वर्षों तक प्रसन्नतापूर्वक बनाए रख सकता हूँ?" इस सप्ताह अपनी दिनचर्या से एक थकाने वाली आदत हटाने और एक ऊर्जादायक विश्राम-नियम जोड़ने का संकल्प लिखें।',
      },
      {
        id: 'cv-ch-2',
        chapterNumber: 2,
        title: 'Beauty in Imperfect Progress and Community Roots',
        titleHi: 'अपूर्णता में सौन्दर्य और आत्मीय समुदाय की शक्ति',
        subtitle: 'Why perfectionism isolates you and shared growth sustains longevity',
        subtitleHi: 'पूर्णतावाद क्यों एकाकीपन लाता है और सामूहिक सहयोग कैसे दीर्घजीवी आनंद देता है',
        corePrinciple: 'A living craft is never static; embracing continuous refinement with trusted companions keeps the spirit young.',
        corePrincipleHi: 'जीवंत कला और जीवन कभी जड़ नहीं होते; विश्वसनीय साथियों के साथ निरन्तर सीखते रहने का भाव ही मन को चिर-युवा रखता है।',
        simplifiedExplanation:
          'Harsh perfectionism treats every flaw as a source of shame, whereas wise craftsmanship honors honest wear, natural growth, and continuous learning. Equally important, human beings are not built to thrive in cold isolation. Sharing meals, mentoring younger learners, and belonging to a circle of mutual care buffers stress far more effectively than solitary ambition.',
        simplifiedExplanationHi:
          'कठोर पूर्णतावाद हर छोटी कमी को अपराध मान लेता है, जबकि परिपक्व जीवन-दृष्टि निरन्तर सीखने और स्वाभाविक विकास में सौन्दर्य देखती है। इसके साथ ही, मनुष्य एकाकीपन में खिलने के लिए नहीं बना है। मित्रों व परिवार के साथ आत्मीय संवाद, नई पीढ़ी को अपना ज्ञान सिखाना और सुख-दुःख में एक-दूसरे का साथ निभाना तनाव को कम करने और दीर्घायु जीवन का सबसे बड़ा रहस्य है।',
        advancedExplanation:
          'Longitudinal longevity studies consistently identify social integration and prosocial generativity (Erikson) as the strongest predictors of healthspan, lowering systemic inflammation markers and preserving cognitive reserve.',
        advancedExplanationHi:
          'दीर्घकालिक स्वास्थ्य अनुसन्धान सिद्ध करते हैं कि मजबूत सामाजिक जुड़ाव और अगली पीढ़ी के मार्गदर्शन (Generativity) की भावना शरीर में तनाव-जनित सूजन (Inflammation) को कम करती है तथा वृद्धावस्था तक मस्तिष्क की स्मृति व प्रसन्नता को सुरक्षित रखती है।',
        originalExample:
          'Retired botanist Prof. Deshmukh started a Saturday morning seed-exchange and plant-clinic in his neighborhood park. Teaching local children and exchanging saplings gave his week vibrant structure and built an intergenerational support circle.',
        originalExampleHi:
          'सेवानिवृत्त वनस्पति-वैज्ञानिक प्रो. देशमुख ने अपने मोहल्ले के उद्यान में शनिवार प्रातः "बीज-विनिमय एवं पादप-परामर्श" केन्द्र शुरू किया। बच्चों और पड़ोसियों को पौधों की देखभाल सिखाने से उनके सप्ताह को नई ऊर्जा मिली और पूरे क्षेत्र में एक आत्मीय परिवार जैसा वातावरण बन गया।',
        practicalApplication: [
          'Replace rigid self-criticism with the Craftsman’s Question: "What single detail can I refine slightly in tomorrow’s iteration?"',
          'Invest in one weekly screen-free gathering where you share food, skill, or thoughtful conversation with real neighbors or peers.',
        ],
        practicalApplicationHi: [
          'कठोर आत्म-आलोचना के स्थान पर शिल्पी का प्रश्न पूछें: "कल के प्रयास में मैं किस एक सूक्ष्म पहलू को आज से थोड़ा और बेहतर बना सकता हूँ?"',
          'सप्ताह में कम से कम एक ऐसा स्क्रीन-मुक्त मिलन अवश्य रखें जहाँ आप मित्रों, सहकर्मियों या पड़ोसियों के साथ ज्ञान, भोजन और आत्मीय संवाद साझा करें।',
        ],
        exerciseTitle: 'The Circle of Generativity Plan',
        exerciseTitleHi: 'ज्ञान-साझाकरण एवं आत्मीय वृत्त योजना',
        exercisePrompt:
          'Identify one lesson or skill you have learned through hard experience. Write down how and with whom you can share or mentor that knowledge in a simple, helpful way this month.',
        exercisePromptHi:
          'अपने अनुभव से सीखे गए किसी एक मूल्यवान कौशल या जीवन-सूत्र को चुनें। लिखें कि इस माह आप किस व्यक्ति या समूह के साथ उस ज्ञान को सरल और सहयोगी रूप में साझा करेंगे।',
      },
    ],
  },
];

export const LEARNING_BOOKS: LearningBook[] = RAW_LEARNING_BOOKS.map((raw) => {
  const introMeta = buildBookIntroduction(
    raw.domain,
    raw.title,
    raw.titleHi,
    raw.subtitle,
    raw.subtitleHi,
    raw.overview,
    raw.overviewHi,
    raw.corePillars,
    raw.corePillarsHi
  );

  const enrichedChapters = buildDeepLiteraryChapters(
    raw.domain,
    raw.title,
    raw.titleHi,
    raw.corePillars,
    raw.corePillarsHi,
    raw.chapters
  );

  const totalWords = enrichedChapters.reduce(
    (acc, ch) => acc + ch.estimatedWords,
    850
  );
  const totalMinutes = enrichedChapters.reduce(
    (acc, ch) => acc + ch.readMinutes,
    5
  );

  return {
    ...raw,
    ...introMeta,
    totalWords,
    readTime: `${totalMinutes} min complete volume`,
    readTimeHi: `${totalMinutes} मिनट सम्पूर्ण ग्रन्थ`,
    chapters: enrichedChapters,
  };
});



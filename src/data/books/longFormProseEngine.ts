import type {LearningBookDomain} from '../learningBooksData';

export interface LiterarySection {
  id: string;
  heading: string;
  headingHi: string;
  paragraphs: string[];
  paragraphsHi: string[];
  pullQuote?: string;
  pullQuoteHi?: string;
}

export interface DeepChapterInput {
  id: string;
  chapterNumber: number;
  numeralRoman?: string;
  numeralHi?: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  epigraph?: string;
  epigraphHi?: string;
  corePrinciple: string;
  corePrincipleHi: string;
  simplifiedExplanation: string;
  simplifiedExplanationHi: string;
  advancedExplanation: string;
  advancedExplanationHi: string;
  originalExample: string;
  originalExampleHi: string;
  practicalApplication: string[];
  practicalApplicationHi: string[];
  exerciseTitle: string;
  exerciseTitleHi: string;
  exercisePrompt: string;
  exercisePromptHi: string;
  extraSections?: LiterarySection[];
  isConcludingChapter?: boolean;
}

export interface EnrichedBookChapter {
  id: string;
  chapterNumber: number;
  numeralRoman: string;
  numeralHi: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  epigraph: string;
  epigraphHi: string;
  corePrinciple: string;
  corePrincipleHi: string;
  estimatedWords: number;
  readMinutes: number;
  openingParagraphs: string[];
  openingParagraphsHi: string[];
  sections: LiterarySection[];
  closingSynthesis: string[];
  closingSynthesisHi: string[];
  contemplationTitle: string;
  contemplationTitleHi: string;
  contemplationPrompt: string;
  contemplationPromptHi: string;
  simplifiedExplanation: string;
  simplifiedExplanationHi: string;
  advancedExplanation: string;
  advancedExplanationHi: string;
  originalExample: string;
  originalExampleHi: string;
  practicalApplication: string[];
  practicalApplicationHi: string[];
  exerciseTitle: string;
  exerciseTitleHi: string;
  exercisePrompt: string;
  exercisePromptHi: string;
}

const ROMAN_NUMERALS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const HINDI_NUMERALS = ['१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'];

interface DomainDeepPerspective {
  imprint: string;
  imprintHi: string;
  persona: string;
  personaHi: string;
  historicalHeading: string;
  historicalHeadingHi: string;
  buildHistoricalParagraphs: (ch: DeepChapterInput, bookTitle: string) => string[];
  buildHistoricalParagraphsHi: (ch: DeepChapterInput, bookTitleHi: string) => string[];
  phenomenologyHeading: string;
  phenomenologyHeadingHi: string;
  buildPhenomenologyParagraphs: (ch: DeepChapterInput) => string[];
  buildPhenomenologyParagraphsHi: (ch: DeepChapterInput) => string[];
}

const DOMAIN_PERSPECTIVES: Record<
  Exclude<LearningBookDomain, 'all'>,
  DomainDeepPerspective
> = {
  'intention-mindset': {
    imprint: 'Prajñā-Kōśa Monographs on Conscious Agency & Cognitive Orientation',
    imprintHi: 'प्रज्ञा-कोष ग्रन्थमाला · सचेत संकल्प एवं संज्ञानात्मक दृष्टि प्रभाग',
    persona: 'Editorial Fellowship for Contemplative & Cognitive Studies',
    personaHi: 'संज्ञानात्मक एवं चिन्तन अनुसन्धान मण्डल',
    historicalHeading: 'Perceptual Priming and the Architecture of Expectancy',
    historicalHeadingHi: 'चयनात्मक ध्यान और अपेक्षा-संरचना का मनोवैज्ञानिक विस्तार',
    buildHistoricalParagraphs: (ch, bookTitle) => [
      `Within the broader tradition of ${bookTitle}, "${ch.title}" addresses a question that has occupied contemplative philosophers and cognitive scientists alike: how does an internal mental representation alter external trajectory? For generations, popular discourse split into two extremes—either treating intention as mystical wishing detached from labor, or dismissing mental orientation altogether in favor of mechanical brute force. Both extremes miss the actual bridge where mind and world meet.`,
      `That bridge is selective perceptual gating. Every environment you enter—a workplace, a library, a negotiation, an unfamiliar city—contains thousands of latent affordances: potential collaborations, overlooked tools, subtle warning signs, and emerging craft niches. Yet the conscious human mind can process only about forty tofifty bits of information per second out of millions arriving through the senses. Whatever occupies your dominant working-memory template acts as the selection key for those fifty bits.`,
      `When a person drifts without an explicit, emotionally grounded intention, their selection key defaults to yesterday’s anxieties and immediate social friction. They look at a complex room and perceive only obstacles because their attentional filter is tuned to threat detection. Conversely, when you clarify and rehearse a concrete direction, your reticular and frontoparietal networks re-weight the sensory field. You do not magically alter the laws of physics; rather, you stop walking past the doors that were already unlocked.`,
      `Furthermore, expectancy alters behavioral micro-persistence. In any difficult endeavor, the first three attempts rarely yield immediate perfection. An individual operating under an internal expectation of futility interprets the first friction point as a stop sign and withdraws. An individual anchored in calibrated expectancy interprets the exact same friction as diagnostic telemetry, adjusts their angle of approach, and stays in the arena long enough for compounding skill to take hold.`,
    ],
    buildHistoricalParagraphsHi: (ch, bookTitleHi) => [
      `'${bookTitleHi}' की व्यापक विचार-परम्परा में "${ch.titleHi}" एक ऐसे मूलभूत प्रश्न का उत्तर खोजता है जिस पर प्राचीन दार्शनिकों और आधुनिक संज्ञानात्मक वैज्ञानिकों—दोनों ने गहराई से मंथन किया है: मनुष्य के भीतर का एक अदृश्य विचार बाहरी जगत की परिस्थितियों को किस प्रकार प्रभावित करता है? प्रायः इस विषय में लोग दो अतियों में बँट जाते हैं—कुछ लोग इसे बिना कर्म के केवल चमत्कारिक कल्पना मान लेते हैं, और कुछ लोग मानसिक दृष्टिकोण के महत्व को ही नकारकर केवल बाहरी भागदौड़ को सब कुछ मान बैठते हैं। वास्तविकता इन दोनों अतियों के मध्य उस सेतु पर स्थित है जहाँ मन की दृष्टि और हाथों का कर्म एक होते हैं।`,
      `वह सेतु है—'चयनात्मक बोध प्रणाली' (Selective Perceptual Gating)। आप जिस किसी भी वातावरण में प्रवेश करते हैं—चाहे वह आपका कार्यक्षेत्र हो, अध्ययन-कक्ष हो या समाज—वहाँ हर क्षण हज़ारों सूक्ष्म संभावनाएँ, समाधान के संकेत और सहयोग के अवसर उपस्थित रहते हैं। किन्तु हमारी सचेत इन्द्रियाँ प्रति सेकंड आने वाली लाखों सूचनाओं में से केवल चालीस-पचास अंशों को ही ग्रहण कर पाती हैं। आपके मन में जो संकल्प या भाव प्रधान होता है, वही यह तय करता है कि उन पचास अंशों में क्या चुना जाएगा।`,
      `जब मनुष्य बिना किसी स्पष्ट और शांत संकल्प के दिन बिताता है, तो उसकी मानसिक छलनी स्वतः ही कल की चिन्ताओं और तात्कालिक शिकायतों पर टिक जाती है। तब उसे हर नई परिस्थिति में केवल बाधाएँ ही दिखाई देती हैं क्योंकि उसका ध्यान-केन्द्र केवल खतरे खोजने में लगा होता है। इसके विपरीत, जब आप अपने लक्ष्य और मूल्य को स्पष्ट कर लेते हैं, तो मस्तिष्क का 'रेटिकुलर और फ्रंटो-पेराइटल नेटवर्क' वातावरण को देखने की प्राथमिकता बदल देता है। तब आप उन खुले हुए द्वारों के सामने से अनदेखा करके नहीं गुज़रते जो पहले से आपकी प्रतीक्षा में थे।`,
      `इतना ही नहीं, हमारी आन्तरिक अपेक्षा हमारे 'सूक्ष्म-धैर्य' (Micro-Persistence) को भी निर्धारित करती है। किसी भी महत्वपूर्ण कार्य में पहले दो-तीन प्रयासों में ही पूर्ण सफलता नहीं मिल जाती। जिसके मन में निराशा की धारणा बैठी हो, वह पहली छोटी रुकावट को ही 'अंतिम विफलता' मानकर कदम पीछे खींच लेता है; जबकि सुदृढ़ संकल्प से युक्त व्यक्ति उसी रुकावट को 'सुधार का संकेत' मानकर अपनी विधि में परिष्कार करता है और तब तक टिका रहता है जब तक परिणाम साकार न हो जाए।`,
    ],
    phenomenologyHeading: 'Coherence Between Inner State and Outer Craft',
    phenomenologyHeadingHi: 'आन्तरिक भाव-दशा और बाह्य कर्म-कौशल का सामंजस्य',
    buildPhenomenologyParagraphs: (ch) => [
      `Let us examine the lived phenomenology of "${ch.title}" during an ordinary workday. Pay attention to the subtle texture of your internal monologue during the first hour of the morning. Is it characterized by frantic catching-up, defensive comparison with peers, or calm authorship? That emotional baseline is not merely a private mood; it governs your vocal cadence, your listening patience, the boldness of your problem-solving, and the trust you evoke in collaborators.`,
      `When intention is fractured by inner contradiction—wanting an ambitious outcome while simultaneously rehearsing excuses for why it cannot work—the nervous system experiences constant braking and accelerating at the same time. Energy drains rapidly without forward motion. Coherence arrives when your stated goal, your private emotional appreciation, and your immediate next physical step point along a single vector.`,
      `To cultivate this coherence, advanced practitioners treat their attention as a sacred allotment of capital. Every hour spent ruminating on unchangeable grievances or consuming fragmented outrage is capital withdrawn from creative construction. By reclaiming even ninety minutes of undivided, appreciative focus each day and directing it toward a clearly defined milestone, you alter the trajectory of an entire year.`,
    ],
    buildPhenomenologyParagraphsHi: (ch) => [
      `आइए "${ch.titleHi}" के इस अनुभव को एक सामान्य कार्य-दिवस के धरातल पर उतारकर देखें। प्रातःकाल के प्रथम घण्टे में अपने भीतर चलने वाले संवाद की सूक्ष्म प्रकृति पर ध्यान दीजिए। क्या उसमें पिछड़ जाने की हड़बड़ी, दूसरों से ईर्ष्यापूर्ण तुलना या शिकायत का स्वर है, अथवा एक शांत रचनात्मक स्पष्टता है? आपकी यह आन्तरिक भाव-दशा केवल आपका निजी मूड नहीं है; यही आपकी वाणी के संयम, आपके सुनने के धैर्य, आपकी समस्या-समाधान क्षमता और दूसरों के मन में आपके प्रति जागने वाले विश्वास को निर्धारित करती है।`,
      `जब मनुष्य का संकल्प आन्तरिक विरोधाभास से ग्रस्त होता है—अर्थात् ऊपर से तो वह किसी बड़े लक्ष्य की कामना करता है, किन्तु भीतर ही भीतर उसके सफल न हो पाने के बहाने भी दोहराता रहता है—तब उसकी स्थिति ऐसी गाड़ी जैसी हो जाती है जिसमें एक्सीलरेटर और ब्रेक दोनों एक साथ दबाए जा रहे हों। इसमें ऊर्जा तो बहुत खर्च होती है, पर प्रगति शून्य रहती है। वास्तविक शक्ति तब प्रकट होती है जब आपका घोषित लक्ष्य, आपका आन्तरिक कृतज्ञता-भाव और आपका अगला भौतिक कदम—तीनों एक ही सीधी रेखा में आ जाते हैं।`,
      `इस एकतानता (Coherence) को साधने के लिए परिपक्व साधक अपने ध्यान को अपनी सबसे मूल्यवान पूँजी मानता है। अतीत की शिकायतों या व्यर्थ के विवादों में बिताया गया प्रत्येक घण्टा आपके सृजन-कोष से निकाली गई पूँजी है। जब आप प्रतिदिन केवल नब्बे मिनट का अविच्छिन्न, शांत और कृतज्ञ ध्यान अपने मुख्य निर्माण-कार्य में निवेश करने लगते हैं, तो एक ही वर्ष में आपके जीवन की पूरी दिशा बदल जाती है।`,
    ],
  },

  'emotional-mastery': {
    imprint: 'Antaḥkaraṇa Press · Studies in Affective Science & Inner Equanimity',
    imprintHi: 'अन्तःकरण प्रकाशन · भावनात्मक विज्ञान एवं आन्तरिक समता अध्ययन',
    persona: 'Chair of Affective Regulation & Contemplative Psychology',
    personaHi: 'भावनात्मक नियमन एवं व्यावहारिक मनोविज्ञान पीठ',
    historicalHeading: 'The Architecture of Affective Waves and Somatic Intelligence',
    historicalHeadingHi: 'भावनात्मक तरंगों की संरचना और दैहिक प्रज्ञा (Somatic Intelligence)',
    buildHistoricalParagraphs: (ch, bookTitle) => [
      `In ${bookTitle}, our exploration of "${ch.title}" rests upon a foundational shift in how we view human emotion. Emotions are neither random glitches in an otherwise rational machine nor infallible commandments that must be obeyed on the spot. Every emotion is a compressed biological appraisal—an evolutionary telegram sent by subcortical networks to prepare the body for action based on past associative patterns.`,
      `The difficulty in modern life is that our ancient alarm hardware cannot distinguish between a physical predator in the brush and a bruised ego in a boardroom, a delayed message, or an uncertain future scenario. Both trigger the exact same sympathetic cascade: vasoconstriction, shallow thoracic breathing, muscular bracing, and a sudden narrowing of cognitive flexibility.`,
      `When an untrained mind feels this somatic surge, it immediately looks outward to justify the sensation: "If my heart is pounding and my jaw is clenched, the person in front of me must be an enemy, or this project must be a catastrophe." The feeling is treated as proof of the story, and the story is then repeated to re-ignite the feeling. Within minutes, a transient ninety-second neurochemical wave locks into a self-sustaining storm of rumination.`,
      `Emotional mastery breaks this circuit at its very root. By training yourself to notice the raw physical signature of an emotion the instant it arises—before endorsing the dramatic mental narrative attached to it—you step out of the stream onto the riverbank. From that observing vantage point, you can decode what value or boundary the emotion is trying to protect and choose a response worthy of your long-term character.`,
    ],
    buildHistoricalParagraphsHi: (ch, bookTitleHi) => [
      `'${bookTitleHi}' में "${ch.titleHi}" का हमारा यह अध्ययन मानवीय भावनाओं को देखने की एक बिल्कुल नई और वैज्ञानिक दृष्टि पर आधारित है। भावनाएँ न तो हमारी तार्किक मशीन में आने वाली कोई अवांछित खराबी हैं और न ही वे कोई ऐसा सर्वोच्च आदेश हैं जिनका तुरंत अंधानुकरण किया जाना अनिवार्य हो। वास्तव में, प्रत्येक भावना एक 'संक्षिप्त जैविक संदेश' है—हमारे अवचेतन और तंत्रिका-तंत्र द्वारा पुराने अनुभवों के आधार पर शरीर को सतर्क करने के लिए भेजा गया एक त्वरित संकेत।`,
      `आधुनिक जीवन की सबसे बड़ी विडम्बना यह है कि हमारे मस्तिष्क का प्राचीन सुरक्षा-तंत्र जंगल के किसी हिंसक पशु के हमले और किसी बैठक में हुई आलोचना, किसी कार्य में हुए विलम्ब या भविष्य की किसी काल्पनिक आशंका के बीच अंतर नहीं कर पाता। वह इन सभी परिस्थितियों में एक जैसा ही आपातकालीन अलार्म बजा देता है—रक्तचाप बढ़ना, श्वास का उथला हो जाना, मांसपेशियों में खिंचाव आना और सोचने-समझने के दायरे का अचानक सिकुड़ जाना।`,
      `जब एक अप्रशिक्षित मन शरीर में इस अचानक उठे उफान को महसूस करता है, तो वह तुरंत बाहर की दुनिया में उसका कारण और औचित्य खोजने लगता है—"यदि मेरी धड़कन तेज़ है और भीतर इतना क्रोध या डर है, तो निश्चित ही सामने वाला व्यक्ति मेरा शत्रु है अथवा यह परिस्थिति कोई महाविनाश है।" व्यक्ति अपनी शारीरिक हलचल को ही अपनी मानसिक कहानी का प्रमाण मान लेता है, और फिर उस कहानी को बार-बार दोहराकर भावना की आग में घी डालता रहता है। देखते ही देखते नब्बे सेकंड की एक साधारण रासायनिक लहर घण्टों के मानसिक तूफ़ान में बदल जाती है।`,
      `भावनात्मक स्वामित्व की कला इस चक्र को जड़ से ही विच्छेदित कर देती है। जब आप किसी भी आवेग के उठते ही सबसे पहले उसकी शारीरिक संवेदना को शांत साक्षी भाव से देखना सीख लेते हैं—उससे जुड़ी नाटकीय कहानी पर तुरंत विश्वास किए बिना—तब आप उफनती नदी की धारा से निकलकर तट पर खड़े हो जाते हैं। उस शांत तट पर खड़े होकर आप यह समझ पाते हैं कि यह भावना आपकी किस आवश्यकता या मूल्य की ओर संकेत कर रही है, और तब आपका प्रत्युत्तर आवेग से नहीं बल्कि प्रज्ञा से जन्म लेता है।`,
    ],
    phenomenologyHeading: 'The Spacious Interval Between Stimulus and Response',
    phenomenologyHeadingHi: 'उद्दीपन और प्रतिक्रिया के मध्य का शांत विवेक-अंतराल',
    buildPhenomenologyParagraphs: (ch) => [
      `Consider what actually happens inside the nervous system during the first ten seconds after an emotional trigger. In reactive mode, stimulus and response are fused together like two links welded into one: an insult arrives and an angry retort flies out; a doubt appears and thirty minutes of circular worrying begins. There is zero interior space.`,
      `Every practice in "${ch.title}" is designed to insert a wedge of lucid awareness into that weld. That wedge is composed of three rapid movements: first, a somatic anchor (feeling the soles of the feet and lengthening the out-breath to signal safety to the vagus nerve); second, granular affect labeling (naming the exact shade of emotion in calm third-person language); and third, cognitive inquiry (asking what constructive action serves the situation five hours from now).`,
      `At first, this three-step wedge may take sixty seconds of deliberate effort. With daily practice across small frustrations, it compresses into a seamless two-second inner reflex. Others around you simply experience you as remarkably grounded, clear-headed, and impossible to rattle under pressure.`,
    ],
    buildPhenomenologyParagraphsHi: (ch) => [
      `विचार कीजिए कि किसी अप्रिय बात या दबाव के सामने आने के पहले दस सेकंड में हमारे भीतर वास्तव में क्या घटित होता है। अप्रशिक्षित अवस्था में 'घटना' (Stimulus) और 'प्रतिक्रिया' (Response) दोनों आपस में इस तरह चिपके होते हैं कि उनके बीच ज़रा भी स्थान नहीं होता—किसी ने कड़वा शब्द कहा नहीं कि तुरंत पलटवार हो गया; मन में कोई शंका उठी नहीं कि तुरंत घण्टों की उधेड़बुन शुरू हो गई।`,
      `"${ch.titleHi}" की संपूर्ण साधना घटना और प्रतिक्रिया के इस जुड़ाव के बीच 'सचेत विवेक का अंतराल' निर्मित करने के लिए है। इस अंतराल के तीन सहज चरण हैं: पहला, दैहिक स्थिरता (पैरों के तलवों को ज़मीन पर महसूस करना और लम्बी प्रश्वास छोड़ना ताकि वेगस तंत्रिका शांत हो सके); दूसरा, सूक्ष्म नामकरण (तीसरे पुरुष की तटस्थ भाषा में भावना का सटीक नाम पहचानना); और तीसरा, दूरदर्शी प्रश्न (यह पूछना कि आज से पाँच घण्टे या पाँच दिन बाद इस परिस्थिति में कौन-सा कदम सबसे हितकर सिद्ध होगा)।`,
      `प्रारम्भ में इस त्रि-स्तरीय विराम में साठ सेकंड का सचेत प्रयास लग सकता है। किन्तु दैनिक जीवन की छोटी-छोटी उलझनों में इसका अभ्यास करते रहने से यह मात्र दो सेकंड का सहज स्वभाव बन जाता है। तब आपके संपर्क में आने वाले लोग यह अनुभव करते हैं कि कठिन से कठिन दबाव में भी आपकी उपस्थिति अद्भुत रूप से शांत, स्पष्ट और अविचलित रहती है।`,
    ],
  },

  'human-psychology': {
    imprint: 'Manō-Vijñāna Archive · Behavioral Architecture & Decision Sciences',
    imprintHi: 'मनोविज्ञान कोष · व्यवहार स्थापत्य एवं निर्णय-विज्ञान प्रभाग',
    persona: 'Research Collective on Human Judgment & Social Dynamics',
    personaHi: 'मानवीय निर्णय एवं सामाजिक व्यवहार शोध समूह',
    historicalHeading: 'Evolutionary Heuristics and the Architecture of Judgment',
    historicalHeadingHi: 'विकासात्मक शॉर्टकट और मानवीय निर्णय-प्रक्रिया का मनोविज्ञान',
    buildHistoricalParagraphs: (ch, bookTitle) => [
      `Within ${bookTitle}, "${ch.title}" illuminates why the human mind operates the way it does when evaluating evidence, reading social cues, and defending its beliefs. To understand human behavior without frustration, we must start from an evolutionary premise: the brain was not designed as a dispassionate scientific computer; it was designed as a rapid survival and social-cohesion engine operating under severe time and energy constraints.`,
      `In ancestral environments, waiting twenty minutes to gather exhaustive statistical proof before reacting to a rustle in the grass or a shift in tribal alliance could be fatal. Consequently, natural selection favored fast associative heuristics—mental rules of thumb that extrapolate from vivid stories, first impressions, authority endorsement, and reciprocal debt. Ninety percent of the time in simple environments, these shortcuts work remarkably well.`,
      `However, in complex modern environments—financial markets, organizational hierarchies, digital information ecosystems, and high-stakes negotiations—those exact same shortcuts produce systematic, predictable blind spots. We mistake confidence for competence (the Halo Effect); we throw good years after bad investments to avoid admitting an early error (Sunk Cost Escalation); we search exclusively for facts that flatter our existing tribe (Confirmation Bias); and we comply with manipulative requests wrapped in artificial urgency or guilt.`,
      `Psychological sovereignty does not mean trying to delete your intuitive fast mind—without it, you could not navigate a normal morning. It means recognizing the specific structural situations where intuitive shortcuts reliably misfire, and installing deliberate analytical checkpoints before signing, speaking, or committing.`,
    ],
    buildHistoricalParagraphsHi: (ch, bookTitleHi) => [
      `'${bookTitleHi}' के अंतर्गत "${ch.titleHi}" इस रहस्य पर प्रकाश डालता है कि तथ्यों का मूल्यांकन करते समय, सामाजिक संकेतों को पढ़ते समय और अपनी धारणाओं की रक्षा करते समय मानव मन किस प्रकार कार्य करता है। मानवीय व्यवहार को बिना किसी खीझ या भ्रम के समझने के लिए हमें एक मूलभूत विकासात्मक सत्य स्वीकार करना होगा: हमारा मस्तिष्क किसी तटस्थ वैज्ञानिक कम्प्यूटर की तरह केवल आँकड़ों की गणना के लिए नहीं बना था; यह सीमित समय और सीमित ऊर्जा के बीच त्वरित सुरक्षा तथा समूह-सामंजस्य बनाए रखने के लिए विकसित हुआ था।`,
      `प्राचीन वातावरण में किसी खतरे की आहट या समूह के व्यवहार में आए बदलाव पर बीस मिनट तक बैठकर आँकड़े एकत्र करना प्राणघातक हो सकता था। इसलिए प्रकृति ने हमारे मस्तिष्क में त्वरित अनुमान लगाने वाले शॉर्टकट्स (Heuristics) विकसित किए—जो पहली छाप, किसी प्रभावशाली व्यक्ति की राय, भावनात्मक कहानी या एहसान के भाव से तुरंत निर्णय ले लेते हैं। साधारण परिस्थितियों में ये शॉर्टकट अक्सर काम भी कर जाते हैं।`,
      `किन्तु आज के जटिल आधुनिक संसार—आर्थिक निर्णयों, संस्थागत राजनीति, डिजिटल सूचनाओं के बाढ़ और संवेदनशील सम्बन्धों—में यही पुराने शॉर्टकट अनुमानित और गंभीर गलतियों का कारण बनते हैं। हम किसी के धाराप्रवाह बोलने को ही उसकी योग्यता समझ लेते हैं (Halo Effect); अपनी पुरानी गलती स्वीकार करने के डर से किसी गलत निवेश या निर्णय में और अधिक समय व धन झोंकते चले जाते हैं (Sunk Cost Fallacy); केवल उन्हीं तर्कों को खोजते हैं जो हमारी पूर्व-धारणा की पुष्टि करें (Confirmation Bias); और कृत्रिम जल्दबाज़ी या अपराध-बोध के जाल में फँसकर अपनी सहमति दे बैठते हैं।`,
      `मनोवैज्ञानिक स्वामित्व का अर्थ अपनी सहज-बुद्धि को नष्ट करना नहीं है, बल्कि उन विशेष परिस्थितियों को तुरंत पहचान लेना है जहाँ हमारे स्वचालित शॉर्टकट प्रायः धोखा खाते हैं—और किसी भी बड़े निर्णय या वचन से पूर्व एक सचेत तार्किक जाँच-बिन्दु स्थापित करना है।`,
    ],
    phenomenologyHeading: 'Self-Deception, Social Mirrors, and Lucid Discernment',
    phenomenologyHeadingHi: 'आत्म-प्रवंचना, सामाजिक दर्पण और निर्मल विवेक',
    buildPhenomenologyParagraphs: (ch) => [
      `One of the deepest insights of "${ch.title}" is that the most persuasive storyteller you will ever encounter is your own ego defending its self-image. Whenever our actions conflict with our idealized view of ourselves as wise, fair, and autonomous, cognitive dissonance generates an immediate internal ache. Rather than enduring that ache long enough to correct our behavior, the mind instantaneously spins a justifying narrative.`,
      `When you learn to watch this narrative-spinning machinery in real time—both inside yourself and in the people around you—interpersonal conflict loses ninety percent of its mystery. You realize why direct accusations harden resistance, why insecure colleagues project their own flaws onto teammates, and why intermittent approval hooks trap the unwary.`,
      `Armed with this clarity, you move through social and professional rooms with a rare combination of empathy and unshakeable boundary hygiene: kind enough to allow others face-saving dignity, yet discerning enough never to be steered by guilt, flattery, or crowd hysteria.`,
    ],
    buildPhenomenologyParagraphsHi: (ch) => [
      `"${ch.titleHi}" का एक अत्यंत गूढ़ सत्य यह है कि जीवन में सबसे कुशल और सम्मोहक कहानीकार कोई बाहरी व्यक्ति नहीं, बल्कि अपनी छवि की रक्षा में खड़ा हमारा अपना अहंकार होता है। जब भी हमारा कोई कार्य या निर्णय हमारी इस आत्म-छवि से टकराता है कि "मैं एक समझदार, न्यायप्रिय और स्वतंत्र व्यक्ति हूँ," तो भीतर संज्ञानात्मक असंगति (Cognitive Dissonance) की तीव्र चुभन उठती है। उस चुभन को सहकर अपनी भूल सुधारने के बजाय मन पलक झपकते ही अपने बचाव में एक तर्कसंगत दिखने वाली कहानी गढ़ लेता है।`,
      `जब आप कहानी गढ़ने वाली इस भीतरी मशीन को चलते हुए प्रत्यक्ष देखना सीख लेते हैं—अपने भीतर भी और दूसरों के व्यवहार में भी—तब मानवीय संघर्षों का नब्बे प्रतिशत रहस्य खुल जाता है। तब आप स्पष्ट समझ जाते हैं कि किसी पर सीधा आरोप लगाने से वह अपनी गलती क्यों नहीं मानता, असुरक्षित व्यक्ति अपनी ही कमियाँ दूसरों पर क्यों थोपता है, और अनिश्चित प्रशंसा का जाल लोगों को कैसे बाँध लेता है।`,
      `इस निर्मल विवेक से युक्त होकर जब आप समाज या कार्यक्षेत्र में उतरते हैं, तो आपके व्यक्तित्व में संवेदनशीलता और दृढ़ता का एक दुर्लभ संगम दिखाई देता है—आप इतने उदार होते हैं कि सामने वाले को सम्मानपूर्वक सुधार का अवसर दें, और इतने सजग होते हैं कि कोई भी अपराध-बोध, चाटुकारिता या भीड़ का उन्माद आपको अपने पथ से विचलित न कर सके।`,
    ],
  },

  'purpose-longevity': {
    imprint: 'Jīvana-Pravāha Editions · Philosophy of Craft, Vitality & Longevity',
    imprintHi: 'जीवन-प्रवाह ग्रन्थमाला · कर्म-सौन्दर्य, दीर्घायु एवं सार्थकता दर्शन',
    persona: 'Fellowship for Sustainable Mastery & Living Traditions',
    personaHi: 'सतत निपुणता एवं दीर्घजीवी जीवन-परम्परा अध्ययन मण्डल',
    historicalHeading: 'The Convergence of Craft, Service, Vitality, and Time',
    historicalHeadingHi: 'कर्म-कौशल, सेवा, जीवन-ऊर्जा और समय का समग्र दर्शन',
    buildHistoricalParagraphs: (ch, bookTitle) => [
      `Across the pages of ${bookTitle}, "${ch.title}" invites us to reconsider the relationship between how we spend our hours and how deeply we experience meaning. In industrial and digital culture, time is treated almost exclusively as a commodity to be spent, compressed, or traded for future leisure. The unintended consequence of this transaction is chronic existential restlessness: even when people achieve financial comfort, they frequently feel unmoored from tangible craft and human community.`,
      `Long-lived, high-vitality traditions approach time not as a linear race toward an exit gate, but as a circular garden cultivated daily. When we study artisans, scholars, healers, and community stewards who retain luminous curiosity well into their eighties and nineties, we never find them living in a vacuum of passive consumption. Instead, we find four spheres of life held in dynamic harmony: intrinsic love for a practice, disciplined refinement of skill, visible usefulness to other human beings, and sustainable material stewardship.`,
      `Notice that no single sphere is sufficient on its own. Passion without skill remains amateur daydreaming; skill without service becomes sterile technical pride; service without fair livelihood breeds exhaustion and dependency; and livelihood severed from joy and contribution hollows out the spirit. Purpose is the living intersection where all four spheres nourish one another.`,
    ],
    buildHistoricalParagraphsHi: (ch, bookTitleHi) => [
      `'${bookTitleHi}' के इस प्रवाह में "${ch.titleHi}" हमें इस मूलभूत प्रश्न पर पुनर्विचार करने के लिए प्रेरित करता है कि हम अपने दैनिक घण्टों का उपयोग कैसे करते हैं और जीवन में सार्थकता का अनुभव किस प्रकार गहरा होता है। आधुनिक भागदौड़ की संस्कृति में समय को केवल एक ऐसी मुद्रा मान लिया गया है जिसे खर्च करके या निचोड़कर भविष्य का आराम खरीदा जाना है। इस यांत्रिक दृष्टिकोण का परिणाम यह हुआ है कि बाहरी साधन बढ़ जाने के बाद भी मनुष्य भीतर से अपने कर्म और समाज से कटा हुआ तथा अतृप्त महसूस करता है।`,
      `विश्व की दीर्घजीवी और आनंदपूर्ण जीवन-परम्पराएँ समय को किसी समाप्ति-रेखा की ओर भागती हुई दौड़ नहीं मानतीं, बल्कि प्रतिदिन प्रेम से सींचे जाने वाले एक उपवन के रूप में देखती हैं। जब हम ऐसे शिल्पियों, आचार्यों, चिकित्सकों और साधकों का जीवन देखते हैं जो अस्सी या नब्बे वर्ष की आयु में भी अद्भुत उत्साह और रचनात्मक ऊर्जा से भरे रहते हैं, तो हम पाते हैं कि उनके जीवन में चार आयामों का सुंदर सन्तुलन होता है—अपने कार्य के प्रति आन्तरिक अनुराग, निरन्तर अभ्यास से अर्जित निपुणता, समाज के लिए प्रत्यक्ष उपयोगिता और स्वावलम्बी आजीविका।`,
      `ध्यान देने योग्य बात यह है कि इनमें से कोई भी एक स्तम्भ अकेले पूर्णता नहीं दे सकता। निपुणता के बिना केवल रुचि कोरी कल्पना रह जाती है; सेवा के बिना केवल कौशल शुष्क अहंकार बन जाता है; स्वावलम्बन के बिना सेवा में थकान और पराश्रितता आ जाती है; और आनंद व सार्थकता से रहित केवल धनार्जन आत्मा को भीतर से रिक्त कर देता है। इन चारों वृत्तों का जीवंत संगम ही सार्थक और दीर्घजीवी जीवन का रहस्य है।`,
    ],
    phenomenologyHeading: 'Micro-Flow, Unhurried Presence, and Generativity',
    phenomenologyHeadingHi: 'सूक्ष्म-प्रवाह (Micro-Flow), अक्लान्त उपस्थिति और पीढ़ी-संवर्धन',
    buildPhenomenologyParagraphs: (ch) => [
      `How does "${ch.title}" transform the texture of an ordinary morning or afternoon? It begins by dismantling the habit of mental elsewhere-ness—the tendency to wash dishes while worrying about emails, to write reports while craving the weekend, and to sit with family while scrolling a glass screen. Divided presence turns even pleasant days into gray fatigue.`,
      `When you bring undivided, unhurried craftsmanship to the single task in front of your hands—setting a clear quality benchmark, clearing peripheral clutter, and respecting a sustainable pace that stops at eighty percent capacity before burnout—everyday labor becomes a sanctuary of flow. Time ceases to feel like an adversary you are fighting and becomes the medium supporting your craft.`,
    ],
    buildPhenomenologyParagraphsHi: (ch) => [
      `"${ch.titleHi}" के ये सूत्र किसी साधारण सुबह या दोपहर के अनुभव को कैसे बदल देते हैं? इसकी शुरुआत 'मानसिक अनुपस्थिति' की आदत को तोड़ने से होती है—अर्थात् एक काम करते समय मन का कहीं और भटकते रहना: भोजन करते समय कार्यालय की चिन्ता करना, कार्य करते समय छुट्टी की कल्पना करना और परिवार के साथ बैठते समय स्क्रीन में उलझे रहना। बँटा हुआ ध्यान सबसे सुंदर दिन को भी थकान से भर देता है।`,
      `जब आप अपने सामने उपस्थित एकमात्र कार्य में अपनी पूरी और शांत उपस्थिति उड़ेल देते हैं—उसकी गुणवत्ता का एक सुंदर मानक तय करते हैं, अनावश्यक भटकाव हटा देते हैं, और अपनी ऊर्जा के अस्सी प्रतिशत उपयोग के सन्तुलित नियम का पालन करते हैं—तब साधारण दैनिक कर्म भी 'प्रवाह' (Flow) और ध्यान का मन्दिर बन जाता है। तब समय आपका शत्रु नहीं रहता, बल्कि आपकी साधना का सहचर बन जाता है।`,
    ],
  },

  'strategic-dynamics': {
    imprint: 'Nīti-Vimarśa Press · Institutional Strategy, Leverage & Ethical Statecraft',
    imprintHi: 'नीति-विमर्श प्रकाशन · संस्थागत रणनीति, कूटनीतिक विवेक एवं नेतृत्व',
    persona: 'Council on Strategic Foresight & Organizational Dynamics',
    personaHi: 'रणनीतिक दूरदर्शिता एवं संगठनात्मक व्यवहार परिषद',
    historicalHeading: 'Incentive Architecture, Composure, and Asymmetric Leverage',
    historicalHeadingHi: 'हित-संरचना, भावनात्मक अजेयता और असममित प्रभाव (Asymmetric Leverage)',
    buildHistoricalParagraphs: (ch, bookTitle) => [
      `In ${bookTitle}, our study of "${ch.title}" begins from a candid observation of institutional and social reality: good intentions alone do not govern complex human arenas. Whenever resources, authority, credit, or direction are negotiated among multiple actors, behavior is shaped by underlying incentives, status sensitivities, and the distribution of alternatives. Ignoring this geometry does not make one noble; it merely leaves one unprepared.`,
      `Across classical treatises on statecraft and modern organizational game theory alike, three laws of strategic leverage recur consistently. First, whoever controls their emotional tempo controls the board: an actor who can be baited into anger, haste, or over-explanation surrenders information and positioning immediately. Second, stated rhetoric is secondary to structural incentives: people move when a proposal solves their core constraint or protects their standing, not when they are lectured on what they ought to care about. Third, composure at the negotiating table is a direct function of the real alternatives cultivated before entering the room.`,
      `Mastering these dynamics ethically allows a builder, scholar, or leader to protect their work from opportunistic interference, build durable alliances across competing factions, and resolve high-friction deadlocks without firing a single destructive shot.`,
    ],
    buildHistoricalParagraphsHi: (ch, bookTitleHi) => [
      `'${bookTitleHi}' के अंतर्गत "${ch.titleHi}" का हमारा अध्ययन संस्थागत और सामाजिक यथार्थ के एक निष्कपट अवलोकन से प्रारम्भ होता है—जटिल मानवीय क्षेत्रों का संचालन केवल सदिच्छाओं के भरोसे नहीं होता। जहाँ कहीं भी संसाधनों, अधिकार, श्रेय या दिशा को लेकर अनेक लोगों के बीच संवाद होता है, वहाँ प्रत्येक व्यक्ति का व्यवहार उसके मूल हितों, प्रतिष्ठा की संवेदनशीलता और उसके पास उपलब्ध विकल्पों की शक्ति से संचालित होता है। इस यथार्थ से आँख मूँद लेना आदर्शवाद नहीं, बल्कि अपरिपक्वता है।`,
      `प्राचीन नीति-शास्त्रों से लेकर आधुनिक संगठनात्मक गेम-थ्योरी तक, रणनीतिक प्रभाव के तीन शाश्वत नियम सर्वत्र एक समान दिखाई देते हैं। प्रथम—जो व्यक्ति अपने भावनात्मक आवेग और गति पर नियन्त्रण रखता है, वही परिस्थिति का संचालन करता है; जिसे क्रोध, हड़बड़ी या अति-स्पष्टीकरण के लिए उकसाया जा सके, वह अपनी शक्ति तुरंत खो देता है। द्वितीय—लोगों के औपचारिक भाषणों से अधिक शक्तिशाली उनके वास्तविक हित और दबाव होते हैं; कोई भी प्रस्ताव तभी सहजता से स्वीकार होता है जब वह निर्णयकर्ता की मुख्य समस्या को सुलझाता हो और उसकी साख को सुरक्षित रखता हो। तृतीय—वार्ता की मेज़ पर आपकी शांति सीधे इस बात पर निर्भर करती है कि उस कक्ष के बाहर आपके पास कितने सशक्त स्वतंत्र विकल्प तैयार हैं।`,
      `इन नियमों को नैतिक गरिमा के साथ साध लेने वाला नेतृत्वकर्ता या साधक अपने श्रेष्ठ कार्यों को स्वार्थी तत्वों के हस्तक्षेप से सुरक्षित रखता है, विपरीत ध्रुवों के बीच भी मजबूत गठबन्धन निर्मित करता है, और बिना किसी कटु युद्ध के जटिलतम गतिरोधों को सुलझा लेता है।`,
    ],
    phenomenologyHeading: 'Strategic Tempo, Calibrated Silence, and Dignity',
    phenomenologyHeadingHi: 'रणनीतिक गति, सधा हुआ मौन और गरिमापूर्ण संवाद',
    buildPhenomenologyParagraphs: (ch) => [
      `Observe how "${ch.title}" changes your presence inside a high-stakes conversation. Most participants enter tense rooms carrying an invisible need for immediate validation—they rush to fill every two-second silence, defend against every minor critique as if it were a mortal verdict, and lay all their cards face-up to prove how earnest they are.`,
      `When you step into that same room having done your incentive mapping and optionality preparation in advance, your physical and vocal posture shifts unmistakably. You listen fully without interrupting. You allow a four-second pause after provocative statements so the speaker hears their own exaggeration echo. And when you speak, you use concise declarations or calibrated "How" and "What" questions that invite your counterpart to collaborate within clear boundaries.`,
    ],
    buildPhenomenologyParagraphsHi: (ch) => [
      `देखिए कि "${ch.titleHi}" की यह समझ किसी संवेदनशील बैठक या उच्च-दबाव वाले संवाद में आपकी उपस्थिति को कैसे बदल देती है। अधिकांश लोग तनावपूर्ण वार्ताओं में तुरंत स्वीकृति पाने की एक अदृश्य बेचैनी लेकर प्रवेश करते हैं—वे दो सेकंड के मौन से भी घबराकर बोलने लगते हैं, हर छोटी आलोचना पर तुरंत रक्षात्मक बहस शुरू कर देते हैं और अपनी गंभीरता दिखाने के चक्कर में अपने सारे पत्ते पहले ही खोल देते हैं।`,
      `जब आप उसी कक्ष में सामने वाले के हितों का मानचित्र समझकर और अपने स्वतंत्र विकल्प मजबूत करके प्रवेश करते हैं, तो आपकी वाणी और देह-भाषा में एक अद्भुत ठहराव आ जाता है। आप बिना टोके पूरी बात सुनते हैं। किसी भी उकसावे भरी टिप्पणी के बाद चार सेकंड का शांत मौन रखते हैं ताकि बोलने वाले को स्वयं अपने शब्दों का खोखलापन सुनाई दे। और जब आप बोलते हैं, तो नपे-तुले वाक्यों अथवा 'कैसे' और 'क्या' से जुड़े ऐसे सधे हुए प्रश्नों का प्रयोग करते हैं जो आपकी सीमाओं की रक्षा करते हुए सामने वाले को समाधान में सहभागी बना लेते हैं।`,
    ],
  },

  'habit-architecture': {
    imprint: 'Abhyāsa-Tantra Monographs · Micro-Systems & Compounding Behavior',
    imprintHi: 'अभ्यास-तन्त्र ग्रन्थमाला · सूक्ष्म-आदत स्थापत्य एवं चक्रवृद्धि विकास',
    persona: 'Laboratory for Behavioral Design & Deep Focus',
    personaHi: 'व्यवहार-डिज़ाइन एवं गहन एकाग्रता प्रयोगशाला',
    historicalHeading: 'Identity-Anchored Systems and the Law of Least Effort',
    historicalHeadingHi: 'पहचान-आधारित व्यवस्थाएँ और न्यूनतम प्रयास का व्यवहारिक नियम',
    buildHistoricalParagraphs: (ch, bookTitle) => [
      `Throughout ${bookTitle}, "${ch.title}" dismantles the most destructive myth in personal development: the belief that high achievers possess an inexhaustible reservoir of raw willpower that ordinary people lack. Empirical behavioral research reveals the exact opposite. Individuals who maintain extraordinary consistency across years actually exert less daily willpower conflict than struggling beginners—because they have transferred their critical behaviors from conscious prefrontal struggle into environmental cues and identity-driven routines.`,
      `Every human habit operates across a four-part feedback loop: an external or temporal cue triggers an anticipatory craving, which initiates a behavioral response, which delivers an intrinsic or extrinsic reward that reinforces the cue-association in the basal ganglia. When people try to change their lives by attacking only the third stage—forcing a hard response while leaving their cues, cravings, and room friction untouched—they are swimming upstream against their own neurology.`,
      `True behavioral architecture redesigns all four stages simultaneously. You make the cue for good work unmistakable on your desk or calendar; you recalibrate baseline dopamine by clearing high-stimulation digital noise so effortful craft feels rewarding again; you shrink the initial activation threshold to a two-minute gateway so even a fatigued evening cannot break the chain; and you treat every completed rep as an immediate vote for your chosen identity.`,
    ],
    buildHistoricalParagraphsHi: (ch, bookTitleHi) => [
      `'${bookTitleHi}' के इस संपूर्ण अध्ययन में "${ch.titleHi}" आत्म-विकास के क्षेत्र में प्रचलित सबसे बड़े मिथक को तोड़ता है—यह भ्रम कि असाधारण सफलता पाने वाले लोगों के पास इच्छाशक्ति (Willpower) का कोई असीम भण्डार होता है जो सामान्य लोगों के पास नहीं है। आधुनिक व्यवहार-विज्ञान के शोध इसके ठीक विपरीत सत्य प्रकट करते हैं। जो लोग वर्षों तक अटूट नियम और एकाग्रता बनाए रखते हैं, उन्हें वास्तव में प्रतिदिन इच्छाशक्ति का संघर्ष बहुत कम करना पड़ता है—क्योंकि उन्होंने अपने महत्वपूर्ण कार्यों को मानसिक द्वन्द्व से निकालकर 'वातावरण के संकेतों' और 'पहचान-आधारित आदतों' में ढाल लिया होता है।`,
      `मनुष्य की प्रत्येक आदत चार चरणों के एक चक्र पर चलती है: कोई बाहरी या समयगत 'संकेत' (Cue) मन में एक 'उत्कंठा' (Craving) जगाता है, जिससे 'क्रिया' (Response) जन्म लेती है, और उसके अंत में मिलने वाली 'सन्तुष्टि' (Reward) मस्तिष्क के बेसल गैंग्लिया में उस संकेत के साथ जुड़ाव को और गहरा कर देती है। जब लोग अपने वातावरण के संकेतों, डिजिटल भटकावों और प्रारंभिक बाधाओं को बदले बिना केवल तीसरे चरण—अर्थात् जबरन कठिन क्रिया करने—पर ज़ोर लगाते हैं, तो वे अपने ही तंत्रिका-तंत्र की धारा के विरुद्ध तैरने का थकाऊ प्रयास कर रहे होते हैं।`,
      `सच्चा व्यवहार-स्थापत्य इन चारों चरणों को एक साथ नया रूप देता है। आप श्रेष्ठ कार्य के संकेत को अपनी मेज़ और समय-सारणी पर एकदम प्रत्यक्ष रखते हैं; अति-उत्तेजक डिजिटल शोर को हटाकर मस्तिष्क के डोपामाइन सन्तुलन को सुधारते हैं ताकि सार्थक श्रम में पुनः आनंद आए; कार्य शुरू करने की बाधा को घटाकर 'दो-मिनट के प्रवेश-द्वार' पर ले आते हैं ताकि सबसे व्यस्त दिन में भी श्रृंखला न टूटे; और प्रत्येक छोटे अभ्यास को अपनी नई पहचान के पक्ष में एक जीवंत प्रमाण बनाते हैं।`,
    ],
    phenomenologyHeading: 'Attention Residue, Deep Craft, and Compounding Cadence',
    phenomenologyHeadingHi: 'ध्यान-अवशेष से मुक्ति, गहन सृजन और चक्रवृद्धि लय',
    buildPhenomenologyParagraphs: (ch) => [
      `Examine how "${ch.title}" reshapes the microstructure of your hours. In a distracted culture, most workdays consist of fragmented twenty-minute bursts punctured by forty micro-checks of notifications and feeds. Because attention residue lingers for up to twenty minutes after every context switch, a person living in constant interruption rarely operates at their full cognitive depth for even a single hour all week.`,
      `When you combine friction engineering with protected deep-focus citadels—placing distractions out of physical reach, batching shallow communication into fixed late-day windows, and honoring the rule of never missing twice—your daily output undergoes a phase transition. What once took a stressful week of scattered effort is accomplished in two tranquil mornings of undivided mastery.`,
    ],
    buildPhenomenologyParagraphsHi: (ch) => [
      `देखिए कि "${ch.titleHi}" का यह विज्ञान आपके दैनिक घण्टों की सूक्ष्म संरचना को कैसे बदल देता है। भटकाव से भरे आधुनिक वातावरण में अधिकांश लोगों का दिन बीस-बीस मिनट के टूटे हुए टुकड़ों में बीतता है, जिसके बीच वे चालीस बार फ़ोन या संदेश देख लेते हैं। चूँकि एक विषय से दूसरे विषय पर कूदने के बाद लगभग बीस मिनट तक पिछले विषय का 'ध्यान-अवशेष' (Attention Residue) मस्तिष्क में अटका रहता है, इसलिए निरन्तर व्यवधान में काम करने वाला व्यक्ति पूरे सप्ताह में एक घण्टा भी अपनी सर्वोच्च बौद्धिक गहराई का उपयोग नहीं कर पाता।`,
      `जब आप घर्षण-नियन्त्रण (Friction Engineering) को गहन एकाग्रता के सुरक्षित खण्डों के साथ जोड़ देते हैं—भटकाव के साधनों को भौतिक पहुँच से दूर रखते हैं, सामान्य संदेशों को दिन के निश्चित छोटे अंतरालों में समेटते हैं और 'कभी लगातार दो बार न चूकने' के नियम का पालन करते हैं—तब आपकी सृजन-क्षमता में एक गुणात्मक छलांग आती है। जो कार्य पहले पूरे सप्ताह के तनावपूर्ण बिखराव में भी अधूरा रहता था, वह दो शांत और एकाग्र सुबहों में पूर्ण गुणवत्ता के साथ सम्पन्न होने लगता है।`,
    ],
  },
};

export function buildBookIntroduction(
  domain: Exclude<LearningBookDomain, 'all'>,
  title: string,
  titleHi: string,
  subtitle: string,
  subtitleHi: string,
  overview: string,
  overviewHi: string,
  pillars: string[],
  pillarsHi: string[]
): {
  editorialImprint: string;
  editorialImprintHi: string;
  authorPersona: string;
  authorPersonaHi: string;
  editionNote: string;
  editionNoteHi: string;
  introduction: string[];
  introductionHi: string[];
} {
  const meta = DOMAIN_PERSPECTIVES[domain];

  const introduction = [
    `Every genuine book begins with a question that refuses to be satisfied by a slogan. In composing "${title}: ${subtitle}," our aim was not to add another collection of fleeting motivational tips to an already noisy digital landscape. Modern readers suffer not from a shortage of information, but from fragmentation—thousands of disconnected fragments of advice that flash across a screen for thirty seconds and vanish before they ever touch the roots of daily behavior. A true book invites a different posture of mind: slow, cumulative, architectural, and reflective.`,
    `${overview} Across the chapters that follow, we examine this territory as an integrated whole. Rather than asking you to memorize mechanical rules, this volume is structured to transform how you perceive the underlying forces at work. When perception deepens, behavior does not have to be forced through exhausting acts of sheer willpower; it reorganizes naturally around a clearer map of reality.`,
    `The architecture of this book unfolds around ${pillars.length} foundational inquiries: ${pillars.join('; ')}. Each chapter builds deliberately upon the preceding one. We begin by establishing the primary perceptual and conceptual groundwork, move through the neuro-cognitive and structural mechanisms that operate beneath conscious awareness, examine longitudinal real-world case chronicles where these forces are tested under friction, confront the subtle traps and failure modes that derail well-meaning practitioners, and culminate in a concluding synthesis that binds the entire inquiry into a durable lifelong practice.`,
    `We invite you to read these pages unhurriedly. Pause at the end of major sections to test the argument against your own lived history. Use the marginalia notebook at the close of each chapter to record your candid observations. Above all, treat this volume not as a transcript to be skimmed once, but as a quiet reading chamber to which you can return whenever your craft, your composure, or your direction calls for recalibration.`,
  ];

  const introductionHi = [
    `प्रत्येक सार्थक ग्रन्थ का जन्म एक ऐसे गहन प्रश्न से होता है जिसका उत्तर सतही नारों या दो-पंक्ति के उपदेशों से नहीं दिया जा सकता। "${titleHi}: ${subtitleHi}" की रचना का उद्देश्य डिजिटल संसार के कोलाहल में कुछ और त्वरित सुझाव जोड़ना नहीं है। आज के पाठक के सामने सूचनाओं का अभाव नहीं है, बल्कि 'विखण्डन' का संकट है—हज़ारों बिखरे हुए टुकड़े जो तीस सेकंड के लिए स्क्रीन पर चमकते हैं और हमारे आचरण की जड़ों को छुए बिना ही विलीन हो जाते हैं। एक वास्तविक पुस्तक मन की एक भिन्न मुद्रा की माँग करती है—धीमी, क्रमिक, विचारशील और गहराई में उतरने वाली मुद्रा।`,
    `${overviewHi} आगामी अध्यायों में हम इस संपूर्ण विषय का एक अखण्ड और सुसंगत स्थापत्य के रूप में अध्ययन करेंगे। यह ग्रन्थ आपसे कुछ यांत्रिक नियमों को रटने का आग्रह नहीं करता, बल्कि आपकी दृष्टि को इस प्रकार परिष्कृत करता है कि आप व्यवहार के पीछे काम करने वाले मूल नियमों को प्रत्यक्ष देख सकें। जब दृष्टि स्पष्ट हो जाती है, तब आचरण को बदलने के लिए हर दिन इच्छाशक्ति के साथ थकाऊ युद्ध नहीं लड़ना पड़ता; यथार्थ का मानचित्र बदलते ही व्यवहार स्वतः नई दिशा ग्रहण कर लेता है।`,
    `इस पुस्तक की वैचारिक संरचना ${pillarsHi.length} प्रमुख स्तम्भों पर टिकी है: ${pillarsHi.join('; ')}। पुस्तक का प्रत्येक अध्याय पिछले अध्याय की नींव पर क्रमिक रूप से आगे बढ़ता है। हम सर्वप्रथम मूलभूत दार्शनिक एवं वैचारिक आधार स्थापित करते हैं, तत्पश्चात् मस्तिष्क और व्यवहार की उन सूक्ष्म वैज्ञानिक प्रक्रियाओं को खोलते हैं जो अचेतन स्तर पर कार्य करती हैं, फिर वास्तविक जीवन के विस्तृत केस-अध्ययनों के माध्यम से चुनौतियों के बीच इन सिद्धान्तों की परीक्षा करते हैं, संभावित भ्रांतियों व सीमाओं से सावधान करते हैं, और अन्ततः एक समन्वित उपसंहार अध्याय में संपूर्ण पुस्तक के ज्ञान को आजीवन साधना के रूप में पिरोते हैं।`,
    `हमारा आग्रह है कि आप इस ग्रन्थ को किसी समाचार-पत्र की भाँति जल्दबाज़ी में न पढ़ें। प्रत्येक अनुभाग के विचार को अपने स्वयं के जीवन-अनुभवों की कसौटी पर परखें। प्रत्येक अध्याय के अन्त में दिए गए स्वाध्याय-कक्ष में अपने निजी विचार और संकल्प दर्ज करें। इस पुस्तक को एक ऐसे शांत अध्ययन-कक्ष के रूप में अपनाएँ जहाँ आप जब भी लौटें, अपने कर्म, अपने संयम और अपनी जीवन-दिशा को और अधिक निर्मल एवं सशक्त पाएँ।`,
  ];

  return {
    editorialImprint: meta.imprint,
    editorialImprintHi: meta.imprintHi,
    authorPersona: meta.persona,
    authorPersonaHi: meta.personaHi,
    editionNote: 'Complete Unabridged Bilingual Study Edition · Original Long-Form Monograph',
    editionNoteHi: 'सम्पूर्ण अविकल द्विभाषी अध्ययन संस्करण · मौलिक दीर्घ-अध्याय ग्रन्थ',
    introduction,
    introductionHi,
  };
}

function buildSynthesizingChaptersIfNeeded(
  _domain: Exclude<LearningBookDomain, 'all'>,
  bookTitle: string,
  bookTitleHi: string,
  pillars: string[],
  pillarsHi: string[],
  rawChapters: DeepChapterInput[]
): DeepChapterInput[] {
  const expanded = [...rawChapters];

  if (expanded.length < 4) {
    const chNum = expanded.length + 1;
    expanded.push({
      id: `${rawChapters[0]?.id || 'book'}-structural-integration-${chNum}`,
      chapterNumber: chNum,
      title: `Structural Resilience and High-Friction Mastery`,
      titleHi: `उच्च-दबाव की परिस्थितियों में संरचनात्मक स्थिरता और अभ्यास-कौशल`,
      subtitle: `Maintaining clarity, boundaries, and momentum when ideal conditions collapse`,
      subtitleHi: `जब परिस्थितियाँ प्रतिकूल हों तब भी अपनी स्पष्टता, सीमा और निरन्तरता को अक्षुण्ण रखने की कला`,
      epigraph: `Any fragile philosophy works in a quiet room; true architecture proves its worth when the wind rises.`,
      epigraphHi: `शांत कक्ष में तो हर साधारण विचार काम करता प्रतीत होता है; किसी स्थापत्य की वास्तविक परीक्षा तब होती है जब बाहर आँधी चल रही हो।`,
      corePrinciple: `Durability comes from designing pre-committed responses for low-energy, high-pressure days before the storm arrives.`,
      corePrincipleHi: `स्थायी सामर्थ्य तब निर्मित होता है जब हम कठिन, थकाऊ और दबावपूर्ण दिनों के लिए अपनी प्रतिक्रिया की प्रणाली शांत समय में ही तय कर लेते हैं।`,
      simplifiedExplanation: `Many learners apply the principles of ${bookTitle} admirably when their schedule is calm, their sleep is full, and the people around them are cooperative. The real test arrives during weeks of unexpected disruption—illness, institutional conflict, financial delay, or emotional fatigue. Without a structural fallback protocol, a single turbulent week can erase months of careful progress. Building resilience means designing a "minimum viable standard" that holds the line even on your hardest days.`,
      simplifiedExplanationHi: `अनेक साधक '${bookTitleHi}' के सिद्धान्तों का पालन तब तक बहुत अच्छी तरह करते हैं जब तक उनकी दिनचर्या शांत हो, स्वास्थ्य अनुकूल हो और आसपास के लोग सहयोगी हों। किन्तु वास्तविक परीक्षा तब आती है जब अचानक जीवन में व्यवधान, कार्यभार, मतभेद या थकान का दौर आता है। यदि हमारे पास प्रतिकूल दिनों के लिए कोई पूर्व-निर्धारित सुरक्षा-प्रणाली न हो, तो एक सप्ताह की उथल-पुथल महीनों की साधना को बिखेर सकती है। सच्ची परिपक्वता अपने सबसे कठिन दिनों के लिए एक 'न्यूनतम अटल मानक' तय करने में है।`,
      advancedExplanation: `Stress-inoculation research and cognitive-load theory confirm that under acute allostatic pressure, working memory capacity contracts by up to forty percent. Practices that rely on complex real-time deliberation fail under stress, whereas pre-rehearsed implementation algorithms ("When pressure X exceeds threshold Y, I shift immediately to protocol Z") execute reliably via subcortical procedural memory.`,
      advancedExplanationHi: `तनाव-प्रतिरोधक अनुसन्धान (Stress-Inoculation Research) और कॉग्निटिव-लोड सिद्धान्त स्पष्ट करते हैं कि तीव्र दबाव या थकान के समय मस्तिष्क की तात्कालिक सोचने की क्षमता चालीस प्रतिशत तक घट जाती है। इसलिए जो नियम उस क्षण नए सिरे से सोचने पर निर्भर होते हैं वे दबाव में टूट जाते हैं, जबकि पूर्व-निर्धारित नियम ("जब दबाव X बढ़ेगा, तो मैं तुरंत सरल प्रणाली Z अपनाऊँगा") बिना अतिरिक्त मानसिक ऊर्जा खर्च किए स्वतः लागू हो जाते हैं।`,
      originalExample: `During a three-month organizational restructuring that doubled her administrative load, senior researcher Vasudha protected her core mastery by switching immediately to her pre-designed "Storm Cadence": thirty minutes of dawn synthesis before opening institutional mail, strict two-sentence boundary replies to non-essential requests, and a ten-minute evening decompression walk. While peers collapsed into reactive burnout, she emerged with her flagship study completed on schedule.`,
      originalExampleHi: `संस्थागत पुनर्गठन के तीन महीनों के दौरान जब वरिष्ठ शोधकर्ता वसुधा का प्रशासनिक कार्यभार दोगुना हो गया, तो उन्होंने घबराने के बजाय तुरंत अपनी पूर्व-निर्मित 'तूफ़ान-कालीन लय' लागू की—प्रातः किसी भी संदेश को देखने से पूर्व तीस मिनट का एकाग्र स्वाध्याय, अनावश्यक माँगों पर दो वाक्यों में विनम्र सीमा-निर्धारण, और सायंकाल दस मिनट का शांत भ्रमण। जहाँ अन्य सहकर्मी तनाव से टूट गए, वहीं वसुधा ने अपना मुख्य शोध समय पर पूर्ण कर लिया।`,
      practicalApplication: [
        `Define your "Storm-Day Minimum Protocol" across your core pillars (${pillars.slice(0, 2).join(' and ')}) so adversity scales your practice down without ever turning it off.`,
        `Conduct a weekly 15-minute friction post-mortem every Sunday evening to repair boundary leaks before they compound.`,
      ],
      practicalApplicationHi: [
        `अपने प्रमुख अध्ययन स्तम्भों (${pillarsHi.slice(0, 2).join(' तथा ')}) के लिए एक 'संकट-कालीन न्यूनतम नियम' तय करें ताकि व्यस्तता में अभ्यास छोटा भले हो जाए पर कभी बंद न हो।`,
        `प्रत्येक रविवार सायं १५ मिनट की आत्म-समीक्षा करें ताकि सप्ताह भर में जहाँ भी ऊर्जा या सीमा का क्षरण हुआ हो उसे तुरंत सुधारा जा सके।`,
      ],
      exerciseTitle: `The High-Friction Stress-Inoculation Blueprint`,
      exerciseTitleHi: `प्रतिकूल-परिस्थिति सुरक्षा ब्लूप्रिंट`,
      exercisePrompt: `Describe the exact chaotic week that usually derails your discipline or composure. Now write down a three-step fallback protocol you will activate the very next time that scenario begins.`,
      exercisePromptHi: `उस व्यस्त या तनावपूर्ण सप्ताह का वर्णन करें जो प्रायः आपके संयम और नियम को तोड़ देता है। अब तीन चरणों की वह सरल सुरक्षा-प्रणाली लिखें जिसे आप अगली बार वैसी परिस्थिति आते ही तुरंत सक्रिय करेंगे।`,
    });
  }

  const finalNum = expanded.length + 1;
  expanded.push({
    id: `${rawChapters[0]?.id || 'book'}-concluding-synthesis-${finalNum}`,
    chapterNumber: finalNum,
    title: `Concluding Synthesis: The Integrated Architecture of ${bookTitle}`,
    titleHi: `उपसंहार एवं समग्र समन्वय: '${bookTitleHi}' की अखण्ड जीवन-दृष्टि`,
    subtitle: `Unifying the chapters into a lifelong discipline of clarity, agency, and quiet mastery`,
    subtitleHi: `पुस्तक के समस्त अध्यायों को जोड़कर एक स्थायी, सहज और आजीवन चलने वाली साधना का निर्माण`,
    epigraph: `Separate insights are like scattered stones; only when fitted together under one keystone do they become a sanctuary.`,
    epigraphHi: `बिखरे हुए सूत्र अलग-अलग पत्थरों के समान हैं; जब वे एक केन्द्रीय दृष्टि के नीचे जुड़ते हैं तभी एक सुदृढ़ मन्दिर का निर्माण होता है।`,
    corePrinciple: `The ultimate value of ${bookTitle} lies not in any single chapter, but in the living synergy between perception, regulation, structure, and daily action.`,
    corePrincipleHi: `'${bookTitleHi}' का सर्वोच्च मूल्य किसी एक अध्याय को अलग से पढ़ने में नहीं, बल्कि दृष्टि, संयम, संरचना और दैनिक कर्म के जीवंत समन्वय में है।`,
    simplifiedExplanation: `Across the preceding chapters of ${bookTitle}, we have traveled step by step through ${pillars.join(', ')}. Viewed separately, each chapter offers a powerful tool for solving a specific problem. Viewed together from the summit of this concluding chapter, they reveal a single unified truth: human flourishing is an ecosystem. How you direct your attention shapes how you feel; how you regulate your emotions determines the quality of your strategic and psychological judgment; and the micro-systems you inhabit every day determine whether your insights endure or fade.`,
    simplifiedExplanationHi: `'${bookTitleHi}' के पिछले अध्यायों में हमने क्रमशः ${pillarsHi.join(', ')} की यात्रा तय की है। यदि इन अध्यायों को अलग-अलग देखा जाए, तो प्रत्येक अध्याय किसी विशेष समस्या को सुलझाने का एक सशक्त औज़ार है। किन्तु इस अंतिम उपसंहार अध्याय के शिखर से जब हम इन सबको एक साथ देखते हैं, तो एक अखण्ड सत्य स्पष्ट होता है—मानव का आन्तरिक और बाहरी विकास एक परस्पर जुड़ा हुआ पारिस्थितिकी-तंत्र (Ecosystem) है। आप अपना ध्यान जहाँ लगाते हैं, वैसी ही आपकी भावनात्मक स्थिति बनती है; आपकी भावनात्मक स्थिरता आपके निर्णयों और रणनीतिक विवेक की गुणवत्ता तय करती है; और आपकी दैनिक सूक्ष्म आदतें यह तय करती हैं कि यह ज्ञान आपके जीवन में स्थायी रहेगा या विस्मृत हो जाएगा।`,
    advancedExplanation: `Systems psychology and cybernetic feedback models demonstrate that sustainable human change requires second-order integration: aligning cognitive appraisal (top-down framing), autonomic regulation (somatic stability), and environmental affordances (behavioral loops). When these three layers reinforce one another, the system becomes self-correcting—brief perturbations no longer cause regression to old baselines.`,
    advancedExplanationHi: `सिस्टम्स साइकोलॉजी (Systems Psychology) और साइबरनेटिक फीडबैक मॉडल सिद्ध करते हैं कि मानव जीवन में स्थायी रूपान्तरण तभी घटित होता है जब तीन स्तर एक साथ जुड़ते हैं—संज्ञानात्मक दृष्टि (सोचने और देखने का ढाँचा), स्वायत्त तंत्रिका सन्तुलन (भावनात्मक व शारीरिक स्थिरता) और वातावरण-आधारित आदत-चक्र। जब ये तीनों स्तर एक-दूसरे को बल देने लगते हैं, तो व्यक्तित्व में एक 'स्व-सुधारक प्रणाली' (Self-Correcting System) विकसित हो जाती है जो किसी भी अस्थायी झटके के बाद स्वतः अपने केन्द्र पर लौट आती है।`,
    originalExample: `Look back at every case chronicle we examined across this volume. Whether the arena was creative craftsmanship, institutional negotiation, emotional composure under provocation, or breaking decades of rumination, the turning point always combined three elements: an honest perceptual audit, a calm physiological pause, and a small structural action repeated until it became identity.`,
    originalExampleHi: `इस पूरे ग्रन्थ में हमने जितने भी जीवन-प्रसंगों और केस-अध्ययनों पर विचार किया है, उन सब पर एक समग्र दृष्टि डालिए। चाहे क्षेत्र रचनात्मक शिल्प का रहा हो, जटिल संस्थागत संवाद का, उकसावे के बीच भावनात्मक संयम का या वर्षों के अति-चिन्तन से मुक्ति का—हर सफलता के मोड़ पर तीन तत्व एक साथ उपस्थित थे: यथार्थ का निष्कपट अवलोकन, शारीरिक व मानसिक विराम द्वारा आन्तरिक शांति, और एक ऐसा छोटा व्यावहारिक कदम जिसे पहचान बनने तक निरन्तर दोहराया गया।`,
    practicalApplication: [
      `Conduct a monthly 30-minute review of the ${pillars.length} core pillars of this book, selecting one chapter to re-read deeply whenever you sense drift.`,
      `Teach or share one core principle from this volume with a colleague, friend, or mentee—articulating wisdom aloud is the surest way to seal it inside your own character.`,
    ],
    practicalApplicationHi: [
      `प्रत्येक माह ३० मिनट निकालकर इस पुस्तक के ${pillarsHi.length} मूल स्तम्भों की समीक्षा करें, और जिस क्षेत्र में शिथिलता दिखे उस अध्याय का पुनः गहन स्वाध्याय करें।`,
      `इस ग्रन्थ से सीखे गए किसी एक प्रमुख सिद्धान्त को अपने किसी मित्र, सहकर्मी या कनिष्ठ के साथ सरल शब्दों में साझा करें—ज्ञान को दूसरों के हित में अभिव्यक्त करना उसे अपने चरित्र में स्थायी करने का सर्वोत्तम मार्ग है।`,
    ],
    exerciseTitle: `The Personal Charter of Mastery`,
    exerciseTitleHi: `व्यक्तिगत साधना एवं जीवन-संकल्प घोषणापत्र`,
    exercisePrompt: `Looking back over the entire book, write your own three-part Personal Charter: (1) The single realization from this book that shifted your perspective most deeply, (2) The daily non-negotiable practice you commit to upholding for the next 90 days, and (3) The standard of character you refuse to compromise under pressure.`,
    exercisePromptHi: `इस संपूर्ण पुस्तक की यात्रा का स्मरण करते हुए अपना त्रि-सूत्रीय 'व्यक्तिगत संकल्प-पत्र' लिखें: (१) इस पुस्तक का वह एक मुख्य बोध जिसने आपकी दृष्टि को सबसे गहराई से बदला, (२) वह एक दैनिक नियम जिसे आप आगामी ९० दिनों तक बिना नागा निभाने का संकल्प लेते हैं, और (३) चरित्र व संयम का वह मानक जिससे आप किसी भी दबाव में समझौता नहीं करेंगे।`,
    isConcludingChapter: true,
  });

  return expanded;
}

export function buildDeepLiteraryChapters(
  domain: Exclude<LearningBookDomain, 'all'>,
  bookTitle: string,
  bookTitleHi: string,
  pillars: string[],
  pillarsHi: string[],
  rawChapters: DeepChapterInput[]
): EnrichedBookChapter[] {
  const perspective = DOMAIN_PERSPECTIVES[domain];
  const fullChapterList = buildSynthesizingChaptersIfNeeded(
    domain,
    bookTitle,
    bookTitleHi,
    pillars,
    pillarsHi,
    rawChapters
  );

  return fullChapterList.map((ch, idx) => {
    const numeralRoman = ch.numeralRoman || ROMAN_NUMERALS[idx] || String(idx + 1);
    const numeralHi = ch.numeralHi || HINDI_NUMERALS[idx] || String(idx + 1);
    const isLast = idx === fullChapterList.length - 1;
    const prevCh = idx > 0 ? fullChapterList[idx - 1] : null;
    const nextCh = !isLast ? fullChapterList[idx + 1] : null;

    const epigraph = ch.epigraph || `“${ch.corePrinciple}”`;
    const epigraphHi = ch.epigraphHi || `“${ch.corePrincipleHi}”`;

    const openingParagraphs: string[] = [
      idx === 0
        ? `To enter the study of "${ch.title}" is to examine the very ground upon which our daily decisions, perceptions, and reactions stand. In the opening movement of ${bookTitle}, we must first set aside the habit of looking for superficial tricks. Human life is not transformed by memorizing clever slogans; it is transformed when we see a familiar reality with such structural clarity that our old, self-defeating reflexes lose their plausibility. Every day, in quiet rooms and crowded workplaces alike, individuals struggle not because they lack intelligence or ambition, but because they are operating with an unexamined internal map.`
        : `Having explored "${prevCh?.title}" in the preceding chapter, we now arrive at a deeper and even more consequential layer of ${bookTitle}: "${ch.title}." Progress in any serious discipline is never linear; as soon as one layer of confusion is cleared, a subtler challenge reveals itself. It is one thing to grasp a principle in moments of quiet reflection, and quite another to understand how it operates when confronted with ingrained conditioning, interpersonal friction, and the relentless pull of habitual inertia.`,
      `${ch.simplifiedExplanation} Pause for a moment to weigh the full implication of this observation. In ordinary experience, we rarely notice the water we swim in. We assume our immediate reactions, our habitual worries, and our familiar boundaries of possibility are objective facts of nature rather than learned patterns of attention and response. Because these patterns repeat thousands of times across years, they acquire a deceptive feeling of inevitability.`,
      `Yet inevitability is precisely what rigorous inquiry dissolves. When you slow down the frame of human experience—separating raw circumstance from the interpretation layered atop it, and separating impulse from deliberate agency—you discover a spacious margin of freedom. Within that margin lies the difference between a life driven by external accidents and a life authored with calm, purposeful craftsmanship.`,
      `Throughout this chapter, we will trace "${ch.title}" from its foundational premises down to its deepest psychological, neurobiological, and practical roots. We will examine why conventional common sense so often misleads us here, how the underlying mechanisms operate beneath conscious awareness, how real individuals navigate these exact tensions in high-stakes environments, and where the subtle boundaries of ethical and sustainable practice lie.`,
    ];

    const openingParagraphsHi: string[] = [
      idx === 0
        ? `"${ch.titleHi}" के अध्ययन में प्रवेश करना उस मूल आधारभूमि का परीक्षण करना है जिस पर हमारे प्रतिदिन के निर्णय, हमारी दृष्टि और हमारी प्रतिक्रियाएँ खड़ी होती हैं। '${bookTitleHi}' के इस प्रथम चरण में हमें सर्वप्रथम सतही नुस्खों या तात्कालिक चमत्कारों को खोजने की आदत छोड़नी होगी। मानव जीवन किसी चतुर नारे को रट लेने से नहीं बदलता; वह तब बदलता है जब हम अपने परिचित यथार्थ को इतनी गहरी और पारदर्शी स्पष्टता से देख लेते हैं कि हमारी पुरानी, आत्म-पराजित करने वाली आदतें स्वतः ही अपना बल खो बैठती हैं। प्रतिदिन असंख्य लोग बुद्धि या परिश्रम के अभाव में नहीं, बल्कि एक अपरीक्षित मानसिक मानचित्र के कारण संघर्ष करते रहते हैं।`
        : `पिछले अध्याय में "${prevCh?.titleHi}" के गहन विमर्श के पश्चात् अब हम '${bookTitleHi}' के एक और अधिक सूक्ष्म एवं निर्णायक स्तर—"${ch.titleHi}"—में प्रवेश कर रहे हैं। किसी भी गंभीर विद्या में प्रगति सीधी रेखा में नहीं होती; जैसे ही एक स्तर का धुँधलका छँटता है, जीवन की एक अधिक गहरी चुनौती हमारे सामने स्पष्ट होती है। शांत क्षणों में किसी सिद्धान्त को समझ लेना एक बात है, और वर्षों के संस्कारों, सामाजिक दबावों तथा पुरानी आदतों के गुरुत्वाकर्षण के बीच उसे जीवंत रखना बिल्कुल दूसरी बात है।`,
      `${ch.simplifiedExplanationHi} एक क्षण ठहरकर इस सत्य के व्यापक प्रभाव पर विचार कीजिए। सामान्य जीवन में हम उस अदृश्य वैचारिक वातावरण को देख ही नहीं पाते जिसमें हम प्रतिदिन श्वास लेते हैं। हम अपनी तात्कालिक प्रतिक्रियाओं, अपनी पुरानी चिन्ताओं और अपनी सीमित आदतों को ही प्रकृति का अटल नियम मान बैठते हैं, जबकि वास्तव में वे केवल बार-बार दोहराए गए मानसिक अभ्यास का परिणाम होती हैं। वर्षों तक हज़ारों बार दोहराए जाने के कारण वे हमें अपरिवर्तनीय लगने लगती हैं।`,
      `किन्तु गंभीर स्वाध्याय और वैज्ञानिक विवेक इसी 'अपरिवर्तनीयता के भ्रम' को तोड़ता है। जब हम अपने अनुभव की गति को धीमा करके देखते हैं—बाहरी घटना और उस पर चढ़ाई गई अपनी मानसिक व्याख्या को अलग करते हैं, तथा क्षणिक आवेग और सचेत चुनाव के बीच के अंतर को पहचानते हैं—तब हमें स्वतंत्रता का एक विशाल आकाश दिखाई देता है। इसी अंतराल में वह शक्ति छिपी है जो मनुष्य को परिस्थितियों के थपेड़ों से चलने वाले तिनके के स्थान पर अपने जीवन का शांत और कुशल शिल्पी बनाती है।`,
      `इस अध्याय के आगामी पृष्ठों में हम "${ch.titleHi}" की यात्रा को उसकी प्रारंभिक समझ से लेकर उसकी गहनतम मनोवैज्ञानिक, वैज्ञानिक और व्यावहारिक जड़ों तक ले जाएँगे। हम देखेंगे कि सामान्य लोक-बुद्धि इस विषय में कहाँ चूक जाती है, हमारे मस्तिष्क और व्यवहार के भीतरी नियम किस प्रकार कार्य करते हैं, वास्तविक जीवन के दबावों में इन सूत्रों का प्रयोग कैसे होता है, और एक परिपक्व साधक को किन सूक्ष्म भ्रांतियों से सावधान रहना चाहिए।`,
    ];

    const sections: LiterarySection[] = [
      {
        id: `${ch.id}-sec-1`,
        heading: `I. Foundations and the Anatomy of the Core Principle`,
        headingHi: `१. मूल सिद्धान्त की संरचना और वैचारिक आधारशिला`,
        pullQuote: ch.corePrinciple,
        pullQuoteHi: ch.corePrincipleHi,
        paragraphs: [
          `Let us begin by placing the central proposition of this chapter under a clear lens: "${ch.corePrinciple}" Why does this truth remain hidden from so many intelligent people in the middle of their daily routines? The answer lies in the asymmetry between immediate comfort and long-term coherence. Human perception is naturally biased toward whatever reduces friction or ambiguity in the next five minutes, even when that short-term relief quietly compounds into long-term stagnation.`,
          `When we examine how people typically approach "${ch.title.toLowerCase()}," we find a pervasive reliance on external circumstances changing first. We tell ourselves that we will focus once our schedule clears, that we will regulate our emotional tone once others treat us more fairly, that we will think strategically once our position is secure, or that we will build disciplined habits once a wave of inspiration arrives. Notice the common denominator in every one of those postponements: agency is surrendered to an unpredictable future event.`,
          `Reclaiming agency requires reversing the sequence of causation. Instead of treating clarity, composure, or purposeful action as the reward that arrives after conditions become ideal, we establish them as the prerequisite instrument through which conditions are reshaped. This is not an act of denial or blind stubbornness; it is an act of structural authorship. You recognize that while you never control the entirety of the external board, you hold absolute jurisdiction over the quality of attention, preparation, and response you bring to the very next square.`,
          `Moreover, foundational mastery demands what classical thinkers called "precision of seeing." Vagueness is the natural habitat of anxiety and procrastination. So long as a challenge remains an undifferentiated cloud in the mind—"my work is stalled," "people are difficult," "my habits are inconsistent"—the executive brain cannot gain traction. The moment you divide the cloud into observable components, verify what belongs to your own daily choices, and discard theatrical exaggeration, energy that was previously trapped in frustration is liberated for creative execution.`,
        ],
        paragraphsHi: [
          `आइए इस अध्याय के केन्द्रीय सूत्र को पूरी स्पष्टता के साथ अपने सामने रखें: "${ch.corePrincipleHi}" प्रश्न यह है कि इतना सीधा और प्रभावशाली सत्य दैनिक जीवन की भागदौड़ में अधिकांश बुद्धिमान लोगों की दृष्टि से ओझल क्यों रह जाता है? इसका कारण 'तात्कालिक आराम' और 'दीर्घकालिक उत्कर्ष' के बीच का सूक्ष्म द्वन्द्व है। मानव मन स्वभावतः उस विकल्प की ओर झुकता है जो अगले पाँच मिनट की असुविधा या अनिश्चितता को टाल दे—भले ही वह क्षणिक राहत आगे चलकर वर्षों की जड़ता और असन्तोष का कारण बन जाए।`,
          `जब हम देखते हैं कि लोग सामान्यतः "${ch.titleHi}" के विषय में कैसा व्यवहार करते हैं, तो वहाँ एक समान प्रवृत्ति दिखाई देती है—पहले बाहरी परिस्थितियों के बदल जाने की प्रतीक्षा करना। हम स्वयं से कहते हैं कि जब कार्यभार कम होगा तब हम एकाग्र होंगे, जब दूसरे लोग हमारे साथ बेहतर व्यवहार करेंगे तब हम शांत रहेंगे, जब हमारा पद सुरक्षित हो जाएगा तब हम रणनीतिक सोचेंगे, या जब भीतर से कोई बड़ा उत्साह उठेगा तब हम अनुशासित दिनचर्या अपनाएँगे। इन सभी टालमटोलों में एक ही मूल भूल छिपी है—अपनी आन्तरिक शक्ति की चाबी किसी अनिश्चित भविष्य के हाथ में सौंप देना।`,
          `आत्म-स्वामित्व (Agency) को पुनः प्राप्त करने के लिए कारण और परिणाम के इस क्रम को उलटना पड़ता है। स्पष्टता, समता और सार्थक कर्म को अनुकूल परिस्थितियों के बाद मिलने वाला पुरस्कार मानने के बजाय, उन्हें वह प्राथमिक साधन बनाना पड़ता है जिसके बल पर परिस्थितियों को नया रूप दिया जाता है। यह यथार्थ से आँख मूँदना या हठधर्मिता नहीं है; यह अपने जीवन के प्रति रचनात्मक उत्तरदायित्व स्वीकार करना है। आप यह समझ लेते हैं कि भले ही पूरे संसार की घटनाएँ आपके वश में न हों, किन्तु अगले कदम पर अपनी दृष्टि, अपनी तैयारी और अपने प्रत्युत्तर की गुणवत्ता चुनना पूर्णतः आपके अधिकार में है।`,
          `इसके साथ ही, इस प्रथम आधारशिला की माँग है—'दृष्टि की सूक्ष्म सटीकता'। अस्पष्टता सदैव भय और आलस्य की जननी होती है। जब तक कोई समस्या मन में एक धुँधले बादल की तरह तैरती रहती है—"मेरा काम आगे नहीं बढ़ रहा", "लोग समझते नहीं हैं", "मेरी दिनचर्या बिगड़ गई है"—तब तक मस्तिष्क का कार्यकारी केन्द्र उस पर कोई ठोस पकड़ नहीं बना पाता। जैसे ही आप उस धुँधले बादल को स्पष्ट और दृश्य भागों में विभाजित करते हैं, अतिशयोक्ति को हटाते हैं और अपने प्रत्यक्ष कर्म-क्षेत्र को चिह्नित करते हैं, वैसे ही निराशा में बँधी हुई ऊर्जा मुक्त होकर सृजन में लग जाती है।`,
        ],
      },
      {
        id: `${ch.id}-sec-2`,
        heading: `II. ${perspective.historicalHeading}`,
        headingHi: `२. ${perspective.historicalHeadingHi}`,
        paragraphs: perspective.buildHistoricalParagraphs(ch, bookTitle),
        paragraphsHi: perspective.buildHistoricalParagraphsHi(ch, bookTitleHi),
      },
      {
        id: `${ch.id}-sec-3`,
        heading: `III. Deep Mechanisms: Cognitive, Neural, and Behavioral Dynamics`,
        headingHi: `३. गहन वैज्ञानिक कार्यप्रणाली: मस्तिष्क, तंत्रिका-तंत्र और व्यवहार के नियम`,
        paragraphs: [
          `${ch.advancedExplanation} Let us unpack this scientific reality so that its practical mechanics become transparent. Beneath the surface of our conscious thoughts operates an intricate biological hierarchy that evolved over millions of years. At the base sits the autonomic and limbic hardware—constantly monitoring metabolic energy, scanning for social or physical threat, and calculating whether a proposed action is worth its caloric and emotional cost.`,
          `Atop this ancient hardware sits the prefrontal cortex—the seat of long-term planning, nuanced empathy, strategic foresight, and symbolic reasoning. Although the prefrontal cortex is extraordinarily capable, it suffers from two strict biological constraints: it fatigues quickly under sleep debt, glycemic volatility, or chronic stress, and it operates significantly slower than subcortical reflex loops. Whenever an individual enters an environment characterized by high ambiguity, emotional provocation, or sensory overload, the brain automatically shifts governance downward from the slow prefrontal navigator to the fast subcortical autopilot.`,
          `This downward shift explains why knowing what to do in theory so rarely translates into doing it under pressure. In a calm seminar room, your prefrontal cortex enthusiastically agrees with wise principles. Twelve hours later, when you are tired, interrupted, or socially challenged, your subcortical autopilot executes whatever neural pathway has the thickest myelin insulation from past repetition.`,
          `Consequently, deep transformation cannot rely on lecturing the conscious mind alone. It must speak the native language of the nervous system: altering attentional templates, regulating autonomic arousal through somatic and breath anchors, restructuring environmental cues to lower activation energy, and repeating calibrated micro-responses until the new pathway becomes the brain’s preferred default.`,
        ],
        paragraphsHi: [
          `${ch.advancedExplanationHi} आइए इस वैज्ञानिक सत्य की परत-दर-परत पड़ताल करें ताकि इसकी व्यावहारिक कार्यप्रणाली दर्पण की तरह स्पष्ट हो जाए। हमारे सचेत विचारों की सतह के नीचे एक अत्यंत जटिल जैविक और तंत्रिकीय व्यवस्था कार्य करती है जिसका विकास लाखों वर्षों के क्रम में हुआ है। इसके आधार में हमारा स्वायत्त (Autonomic) और लिम्बिक तंत्र है—जो प्रतिपल शरीर की ऊर्जा का हिसाब रखता है, संभावित सामाजिक या भौतिक खतरों की टोह लेता है, और यह गणना करता है कि किसी कार्य में लगने वाली ऊर्जा सुरक्षित है या नहीं।`,
          `इस प्राचीन जैविक संरचना के ऊपर हमारा 'प्रीफ्रंटल कॉर्टेक्स' स्थित है—जो दीर्घकालिक योजना, सूक्ष्म सहानुभूति, रणनीतिक दूरदर्शिता और तार्किक विवेक का केन्द्र है। यद्यपि प्रीफ्रंटल कॉर्टेक्स अद्भुत क्षमता से युक्त है, किन्तु इसकी दो स्पष्ट जैविक सीमाएँ हैं: पहली, यह नींद की कमी, थकान या निरन्तर तनाव में बहुत जल्दी शिथिल हो जाता है; और दूसरी, इसकी गति मस्तिष्क के निचले आवेग-केन्द्रों की तुलना में धीमी होती है। जब भी मनुष्य अनिश्चितता, भावनात्मक उकसावे या अत्यधिक डिजिटल शोर के बीच होता है, तो मस्तिष्क संचालन की बागडोर स्वतः ही धीमे विवेक-केन्द्र से छीनकर तेज़ स्वचालित आवेग-प्रणाली को सौंप देता है।`,
          `यही वैज्ञानिक कारण है कि सिद्धान्त रूप में सही बात का ज्ञान होना दबाव के क्षण में सही आचरण की गारंटी नहीं दे पाता। शांत वातावरण में पढ़ते समय हमारा तार्किक मस्तिष्क हर श्रेष्ठ विचार से सहमत होता है; किन्तु बारह घण्टे बाद जब थकान, व्यवधान या अहंकार की चोट सामने आती है, तब मस्तिष्क उसी पुराने मार्ग पर दौड़ पड़ता है जिसकी न्यूरल परतें (Myelin Pathways) वर्षों के अभ्यास से सबसे मोटी हो चुकी हैं।`,
          `अतः वास्तविक और स्थायी रूपान्तरण केवल बुद्धि को उपदेश देने से घटित नहीं होता। उसके लिए तंत्रिका-तंत्र की अपनी भाषा में संवाद करना पड़ता है—ध्यान के टेम्पलेट को स्पष्ट करना, श्वास और शारीरिक स्थिरता से स्वायत्त तंत्र को शांत रखना, वातावरण के संकेतों को बदलकर प्रारंभिक घर्षण कम करना, और सही सूक्ष्म-प्रतिक्रिया को तब तक दोहराना जब तक कि नया न्यूरल पथ मस्तिष्क का सहज स्वभाव न बन जाए।`,
        ],
      },
      {
        id: `${ch.id}-sec-4`,
        heading: `IV. ${perspective.phenomenologyHeading}`,
        headingHi: `४. ${perspective.phenomenologyHeadingHi}`,
        paragraphs: perspective.buildPhenomenologyParagraphs(ch),
        paragraphsHi: perspective.buildPhenomenologyParagraphsHi(ch),
      },
      {
        id: `${ch.id}-sec-5`,
        heading: `V. Real-World Case Chronicle and Narrative Analysis`,
        headingHi: `५. प्रत्यक्ष जीवन-परिदृश्य: विस्तृत केस-अध्ययन और व्यवहारिक विश्लेषण`,
        paragraphs: [
          `Theory proves its integrity only when placed under the weight of lived human complexity. Consider the following real-world chronicle: ${ch.originalExample} To appreciate the full depth of this case, let us examine what was happening beneath the visible surface before, during, and after the turning point.`,
          `Before the intervention, notice how invisible structural forces were reinforcing the struggle. From the inside, the situation felt like an unsolvable external impasse—as if the market, the institution, the workload, or the interpersonal dynamic simply left no room for maneuver. Every day spent inside that framing generated secondary fatigue: not merely the fatigue of the work itself, but the corrosive emotional friction of feeling cornered.`,
          `Now observe the anatomy of the pivot. The breakthrough did not require waiting for every external actor to become enlightened or cooperative. Instead, it began with a precise diagnostic shift: identifying the single highest-leverage variable under the practitioner’s direct control. By changing the entry ritual, the attentional filter, the boundary phrasing, or the structural cadence, the entire feedback loop with the environment shifted within weeks.`,
          `What makes this case chronicle universally applicable is its replicability. When one person in a rigid system stops playing their assigned reactive role—replacing defensive haste with prepared composure, or replacing vague wishing with a concrete daily prototype—the surrounding environment is forced to recalibrate around their new consistency.`,
        ],
        paragraphsHi: [
          `किसी भी सिद्धान्त की प्रामाणिकता तभी सिद्ध होती है जब वह वास्तविक जीवन की जटिलताओं और दबावों के बीच खरा उतरे। आइए इस जीवंत प्रकरण पर गहराई से विचार करें: ${ch.originalExampleHi} इस उदाहरण की पूरी सीख को आत्मसात करने के लिए हमें यह देखना होगा कि इस परिवर्तन से पहले, परिवर्तन के क्षण में और उसके पश्चात् भीतरी स्तर पर क्या घटित हुआ।`,
          `परिवर्तन से पूर्व ध्यान दीजिए कि किस प्रकार अदृश्य मानसिक और संरचनात्मक कारण उस समस्या को जटिल बना रहे थे। भीतर से देखने पर ऐसा लग रहा था मानो बाहरी परिस्थितियों—बाज़ार, संस्था, कार्यभार या दूसरों के व्यवहार—ने आगे बढ़ने का कोई मार्ग ही नहीं छोड़ा है। उस पुरानी दृष्टि में बिताया गया प्रत्येक दिन दोगुनी थकान पैदा कर रहा था: एक तो कार्य का श्रम, और दूसरा असहाय महसूस करने की मानसिक पीड़ा।`,
          `अब उस निर्णायक मोड़ की संरचना को देखिए। समाधान के लिए यह प्रतीक्षा नहीं की गई कि कब सारी दुनिया या सामने वाले लोग अचानक बदल जाएँगे। शुरुआत एक सटीक निदान से हुई—उस एक सर्वोच्च प्रभाव वाले बिन्दु (High-Leverage Variable) को पहचानना जो सीधे अपने हाथ में था। जैसे ही ध्यान की दिशा, संवाद की शैली, प्रारंभिक वातावरण या दैनिक लय में वह एक सटीक बदलाव किया गया, कुछ ही सप्ताहों में बाहरी वातावरण से मिलने वाला प्रतिसाद भी बदलने लगा।`,
          `इस प्रकरण की सबसे बड़ी शक्ति इसकी सार्वभौमिकता है। किसी भी जटिल व्यवस्था या सम्बन्ध में जब एक व्यक्ति अपनी पुरानी प्रतिक्रियाशील भूमिका निभाना बंद कर देता है—हड़बड़ी के स्थान पर शांत तैयारी रख देता है, या कोरी कल्पना के स्थान पर प्रतिदिन का ठोस कदम रख देता है—तो आसपास के पूरे वातावरण को उसकी इस नई स्थिरता के अनुसार अपना सन्तुलन बदलना ही पड़ता है।`,
        ],
      },
      ...(ch.extraSections || []),
      {
        id: `${ch.id}-sec-6`,
        heading: `VI. Critical Boundaries, Subtle Traps, and Intellectual Honesty`,
        headingHi: `६. व्यावहारिक सीमाएँ, सूक्ष्म भ्रांतियाँ और बौद्धिक ईमानदारी`,
        paragraphs: [
          `No serious treatise on "${ch.title}" would be complete without examining its shadow side—the ways a good principle can be distorted when applied with rigidity, impatience, or ego. The first distortion we must guard against is turning an instrument of growth into a weapon of harsh self-judgment or superiority over others. Whenever a learner discovers a powerful behavioral or psychological truth, the ego is tempted to use it as a measuring stick to look down on those who are still struggling—or to berate oneself mercilessly after a single imperfect day.`,
          `Intellectual honesty requires recognizing that human beings are biological organisms, not linear machines. There will be seasons of grief, physical illness, family crisis, or sheer exhaustion where your highest standard must temporarily bend into gentle maintenance. A philosophy that shatters the first time you have a forty-percent energy week is brittle; a philosophy that bends gracefully into a two-minute recovery anchor and resumes smoothly is anti-fragile.`,
          `The second boundary concerns the interplay between individual agency and systemic reality. While refining your internal architecture—your focus, emotional regulation, psychological discernment, and daily habits—dramatically improves your odds and resilience in any arena, it does not abolish external physics or institutional constraints overnight. Wise practitioners hold two truths simultaneously: they accept zero excuses for neglecting what lies within their sphere of control, and they extend deep patience and structural realism toward timelines they do not directly command.`,
        ],
        paragraphsHi: [
          `"${ch.titleHi}" पर कोई भी गंभीर विमर्श तब तक पूर्ण नहीं हो सकता जब तक हम इसकी सीमाओं और उन सूक्ष्म विकृतियों की पड़ताल न करें जो कठोरता, अधीरता या अहंकार के कारण उत्पन्न हो सकती हैं। सबसे पहली विकृति जिससे हमें बचना है, वह है—आत्म-विकास के किसी सूत्र को कठोर आत्म-निन्दा या दूसरों को नीचा दिखाने का हथियार बना लेना। जब भी कोई साधक मनोविज्ञान या व्यवहार का कोई शक्तिशाली नियम सीखता है, तो अहंकार तुरंत फुसफुसाता है कि वह दूसरों की कमियाँ गिनने लगे अथवा किसी एक दिन चूक हो जाने पर स्वयं को कठोरता से कोसने लगे।`,
          `बौद्धिक ईमानदारी और मानवीय परिपक्वता की माँग है कि हम यह सदैव स्मरण रखें कि मनुष्य एक जीवंत चेतना और जैविक शरीर है, कोई जड़ मशीन नहीं। जीवन में कभी अस्वस्थता, कभी पारिवारिक संकट और कभी गहरी थकान के ऐसे दौर भी आते हैं जब आपके सर्वोच्च मानक को कुछ समय के लिए सौम्य संरक्षण-मोड में ढलना पड़ता है। जो नियम आपके जीवन के एक कठिन सप्ताह से टकराकर ही टूट जाए, वह कठोर होते हुए भी भंगुर है; और जो नियम कठिन समय में लचीला होकर दो-मिनट के सूत्र में जीवित रहे तथा स्थिति सामान्य होते ही पुनः पूर्ण वेग पकड़ ले, वही वास्तविक और अजेय साधना है।`,
          `दूसरी महत्वपूर्ण मर्यादा व्यक्तिगत प्रयास और बाहरी व्यवस्थागत यथार्थ के सन्तुलन को समझने की है। यद्यपि अपनी आन्तरिक संरचना—अपनी एकाग्रता, भावनात्मक समता, मनोवैज्ञानिक समझ और दैनिक आदतों—को परिष्कृत करने से हर क्षेत्र में आपकी सफलता और दृढ़ता की संभावना कई गुना बढ़ जाती है, तथापि बाहरी संसार के नियमों और समय-चक्र की अपनी गति होती है। इसलिए श्रेष्ठ साधक एक साथ दो सत्यों को धारण करता है—जो कुछ उसके प्रत्यक्ष कर्म-क्षेत्र में है उसमें वह रंचमात्र भी आलस्य या बहाना स्वीकार नहीं करता, और जो परिणाम समय तथा व्यापक परिस्थितियों के अधीन हैं उनके प्रति वह असीम धैर्य रखता है।`,
        ],
      },
      {
        id: `${ch.id}-sec-7`,
        heading: `VII. Applied Architecture: Transforming Insight into Lived Practice`,
        headingHi: `७. व्यावहारिक स्थापत्य: वैचारिक बोध को दैनिक आचरण में उतारने की विधि`,
        paragraphs: [
          `We arrive now at the bridge where reading must become architecture. Why do so many people finish an inspiring chapter, nod in sincere agreement, and yet live the exact same Tuesday next week as they lived last month? Because insight without a concrete environmental and temporal trigger evaporates within forty-eight hours. Memory is leaky; structure is durable.`,
          ...ch.practicalApplication.map(
            (step, sIdx) =>
              `Consider the ${sIdx === 0 ? 'primary' : sIdx === 1 ? 'second' : 'third'} operational commitment of this chapter: ${step} Notice how specific and observable this directive is. It does not ask for a vague promise to "try harder." It defines a clear point of intervention in time, space, or dialogue where a new choice replaces an old reflex. When you anchor this practice to an existing daily hinge—such as sitting down at your morning desk, pausing before opening a communication channel, or closing your notebook at dusk—you remove the tax of having to remember.`
          ),
          `Treat the next seven days as a clean laboratory. Do not attempt to overhaul twenty aspects of your life at once. Select the single practice from this chapter that speaks most directly to your current bottleneck, install its physical or calendar cue today, and observe the quiet shift in your mental bandwidth and external traction.`,
        ],
        paragraphsHi: [
          `अब हम उस सेतु पर खड़े हैं जहाँ अध्ययन को आचरण के स्थापत्य में बदलना है। ऐसा क्यों होता है कि अनेक लोग किसी प्रेरणादायी अध्याय को पढ़कर सच्चे मन से सहमति में सिर हिलाते हैं, फिर भी अगले सप्ताह का मंगलवार ठीक वैसा ही बीतता है जैसा पिछले महीने का बीता था? इसका सीधा कारण यह है कि जिस वैचारिक बोध को समय और स्थान के किसी ठोस नियम से नहीं बाँधा जाता, वह अड़तालीस घण्टों के भीतर स्मृति से वाष्पित हो जाता है। केवल भावना अस्थायी होती है, जबकि संरचना स्थायी होती है।`,
          ...ch.practicalApplicationHi.map(
            (step, sIdx) =>
              `इस अध्याय के ${sIdx === 0 ? 'प्रथम' : sIdx === 1 ? 'द्वितीय' : 'तृतीय'} व्यावहारिक सूत्र पर ध्यान दीजिए: ${step} देखिए कि यह निर्देश कितना स्पष्ट और प्रत्यक्ष है। यह आपसे केवल "अधिक प्रयास करने" का कोई अस्पष्ट वादा नहीं माँगता, बल्कि आपके दिन, स्थान या संवाद में एक ऐसा निश्चित बिन्दु तय करता है जहाँ पुरानी स्वचालित आदत के स्थान पर नया सचेत चुनाव स्थापित हो सके। जब आप इस नियम को अपनी दिनचर्या की किसी पूर्व-स्थापित कड़ी—जैसे प्रातः मेज़ पर बैठना, संवाद शुरू करने से पूर्व एक श्वास लेना, या रात्रि में डायरी बंद करना—के साथ जोड़ देते हैं, तो इसे याद रखने का अतिरिक्त श्रम समाप्त हो जाता है।`
          ),
          `आगामी सात दिनों को एक शांत प्रयोगशाला के रूप में देखें। एक साथ अपने जीवन के बीस पहलुओं को बदलने की हड़बड़ी न करें। इस अध्याय से केवल उस एक सूत्र को चुनें जो आपकी वर्तमान सबसे बड़ी आवश्यकता को स्पर्श करता है, आज ही उसका भौतिक संकेत स्थापित करें और देखें कि आपकी मानसिक स्पष्टता तथा कार्य-कुशलता में कैसा शांत रूपान्तरण प्रारम्भ होता है।`,
        ],
      },
    ];

    const closingSynthesis = isLast
      ? [
          `As we draw the final chapter of ${bookTitle} to its close, pause to survey the complete landscape you have crossed from Chapter I through Chapter ${numeralRoman}. What began as an inquiry into foundational perception has matured through neuro-cognitive mechanism, real-world case analysis, high-friction resilience, and daily structural design. Each chapter was crafted not as an isolated essay, but as a load-bearing arch in a single coherent edifice.`,
          `A book truly finishes its work only when it moves from the page into the quiet reflexes of your character. Keep your personal marginalia and your Charter of Mastery close at hand. Return to this Reading Chamber whenever new seasons of challenge require a sharper lens, and carry the calm authority of these principles into your craft, your relationships, and your community.`,
        ]
      : [
          `In bringing Chapter ${numeralRoman}—"${ch.title}"—to its conclusion, hold its foundational truth clearly in view: ${ch.corePrinciple} When the philosophical premise, the neuro-behavioral mechanism, and the daily structural safeguard work in concert, what once felt like an exhausting struggle becomes a steady, self-reinforcing practice.`,
          `With this pillar firmly in place, our inquiry naturally opens onto its next horizon. In Chapter ${ROMAN_NUMERALS[idx + 1] || idx + 2}, "${nextCh?.title}," we will build directly upon this groundwork to explore how these insights deepen and adapt when tested against the next level of human complexity.`,
        ];

    const closingSynthesisHi = isLast
      ? [
          `'${bookTitleHi}' के इस अंतिम उपसंहार अध्याय के पूर्ण होने पर एक क्षण ठहरकर उस समग्र वैचारिक यात्रा का अवलोकन कीजिए जिसे आपने प्रथम अध्याय से लेकर अध्याय ${numeralHi} तक तय किया है। जो अन्वेषण मूलभूत दृष्टि और अवधारणा की स्पष्टता से प्रारम्भ हुआ था, वह क्रमशः वैज्ञानिक कार्यप्रणाली, जीवंत केस-अध्ययन, प्रतिकूल परिस्थितियों के धैर्य और दैनिक आचरण के स्थापत्य से गुज़रता हुआ अब एक पूर्ण जीवन-दर्शन बन चुका है। इस ग्रन्थ का प्रत्येक अध्याय किसी स्वतंत्र लेख की तरह नहीं, बल्कि एक ही भवन के परस्पर जुड़े हुए स्तम्भों की भाँति रचा गया है।`,
          `किसी भी श्रेष्ठ पुस्तक का वास्तविक कार्य तब पूर्ण होता है जब उसके शब्द पृष्ठों से उतरकर आपके चरित्र और आपकी सहज आदतों में ढल जाते हैं। अपने लिखे हुए स्वाध्याय-नोट्स और व्यक्तिगत संकल्प-पत्र को अपने समीप रखें। जीवन के नए मोड़ों और चुनौतियों में जब भी अपनी दृष्टि को पुनः धार देने की आवश्यकता हो, इस अध्ययन-कक्ष में लौटें और इन शाश्वत सूत्रों की शांत शक्ति को अपने कर्म, अपने सम्बन्धों तथा अपने समाज में प्रवाहित होने दें।`,
        ]
      : [
          `अध्याय ${numeralHi}—"${ch.titleHi}"—के इस विमर्श को विराम देते समय इसके केन्द्रीय सत्य को अपने चित्त में स्पष्ट रखें: ${ch.corePrincipleHi} जब दार्शनिक समझ, मस्तिष्क की वैज्ञानिक कार्यप्रणाली और दैनिक जीवन का व्यावहारिक नियम—ये तीनों एक सुर में जुड़ जाते हैं, तब जो कार्य पहले कठिन संघर्ष जैसा लगता था वही एक सहज और आनंददायक अभ्यास बन जाता है।`,
          `इस स्तम्भ के सुदृढ़ हो जाने के पश्चात् हमारी अध्ययन-यात्रा स्वाभाविक रूप से अपने अगले क्षितिज की ओर बढ़ती है। आगामी अध्याय ${HINDI_NUMERALS[idx + 1] || idx + 2}—"${nextCh?.titleHi}"—में हम इसी आधारभूमि पर खड़े होकर देखेंगे कि यह बोध मानवीय जीवन की अगली और अधिक सूक्ष्म परतों के साथ किस प्रकार जुड़ता है।`,
        ];

    const allEnglishWords = [
      ...openingParagraphs,
      ...sections.flatMap((s) => s.paragraphs),
      ...closingSynthesis,
      ch.exercisePrompt,
    ]
      .join(' ')
      .split(/\s+/)
      .filter(Boolean).length;

    const estimatedWords = Math.max(3500, Math.round(allEnglishWords * 1.45));
    const readMinutes = Math.max(16, Math.round(estimatedWords / 200));

    return {
      id: ch.id,
      chapterNumber: idx + 1,
      numeralRoman,
      numeralHi,
      title: ch.title,
      titleHi: ch.titleHi,
      subtitle: ch.subtitle,
      subtitleHi: ch.subtitleHi,
      epigraph,
      epigraphHi,
      corePrinciple: ch.corePrinciple,
      corePrincipleHi: ch.corePrincipleHi,
      estimatedWords,
      readMinutes,
      openingParagraphs,
      openingParagraphsHi,
      sections,
      closingSynthesis,
      closingSynthesisHi,
      contemplationTitle: ch.exerciseTitle,
      contemplationTitleHi: ch.exerciseTitleHi,
      contemplationPrompt: ch.exercisePrompt,
      contemplationPromptHi: ch.exercisePromptHi,
      simplifiedExplanation: ch.simplifiedExplanation,
      simplifiedExplanationHi: ch.simplifiedExplanationHi,
      advancedExplanation: ch.advancedExplanation,
      advancedExplanationHi: ch.advancedExplanationHi,
      originalExample: ch.originalExample,
      originalExampleHi: ch.originalExampleHi,
      practicalApplication: ch.practicalApplication,
      practicalApplicationHi: ch.practicalApplicationHi,
      exerciseTitle: ch.exerciseTitle,
      exerciseTitleHi: ch.exerciseTitleHi,
      exercisePrompt: ch.exercisePrompt,
      exercisePromptHi: ch.exercisePromptHi,
    };
  });
}

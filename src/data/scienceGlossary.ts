export interface GlossaryTerm {
  id: string;
  term: string;
  termHi: string;
  discipline: string;
  disciplineHi: string;
  aliases: string[];
  definition: string;
  definitionHi: string;
  keyMetricOrFormula?: string;
  keyMetricOrFormulaHi?: string;
  significance?: string;
  significanceHi?: string;
  category:
    | 'quantum'
    | 'psychology'
    | 'microbiology'
    | 'oceanography'
    | 'neuroscience'
    | 'astrophysics'
    | 'biology';
  relatedTermIds?: string[];
}

export const SCIENCE_GLOSSARY_TERMS: GlossaryTerm[] = [
  // --- QUANTUM PHYSICS & INFORMATION ---
  {
    id: 'quantum-entanglement',
    term: 'Quantum Entanglement',
    termHi: 'क्वांटम उलझाव (Entanglement)',
    discipline: 'Quantum Information & Foundations of Physics',
    disciplineHi: 'क्वांटम सूचना एवं मूलभूत भौतिकी',
    aliases: [
      'quantum entanglement',
      'entangled particles',
      'entanglement',
      'क्वांटम उलझाव',
      'उलझे हुए कण',
      'उलझाव',
    ],
    definition:
      'A quantum phenomenon where two or more particles become inextricably linked such that the state of one instantly dictates the state of the other, regardless of the spatial distance separating them.',
    definitionHi:
      'एक ऐसी क्वांटम परिघटना जिसमें दो या अधिक कण इस प्रकार परस्पर जुड़ जाते हैं कि एक कण की अवस्था का मापन तुरंत दूसरे कण की अवस्था को तय कर देता है, भले ही वे अरबों प्रकाश-वर्ष दूर हों।',
    keyMetricOrFormula: '|Ψ⁺⟩ = (|01⟩ + |10⟩) / √2',
    keyMetricOrFormulaHi: '|Ψ⁺⟩ = (|01⟩ + |10⟩) / √2',
    significance:
      'Violates Einsteinian local realism and forms the bedrock of quantum computing, quantum teleportation, and quantum cryptography (2022 Nobel Prize).',
    significanceHi:
      'यह आइंस्टीन के स्थानीय यथार्थवाद का खण्डन करता है तथा क्वांटम कम्प्यूटिंग, टेलीपोर्टेशन और क्रिप्टोग्राफी का मूल आधार है (२०२२ नोबेल पुरस्कार)।',
    category: 'quantum',
    relatedTermIds: ['non-locality', 'bells-theorem', 'chsh-inequality', 'er-epr'],
  },
  {
    id: 'non-locality',
    term: 'Quantum Non-Locality',
    termHi: 'क्वांटम गैर-स्थानिकता (Non-Locality)',
    discipline: 'Quantum Mechanics',
    disciplineHi: 'क्वांटम यांत्रिकी',
    aliases: [
      'non-locality',
      'quantum non-locality',
      'non-local',
      'nonlocality',
      'गैर-स्थानिकता',
      'गैर-स्थानिक',
    ],
    definition:
      'The principle that physical actions at one location can have immediate, correlated consequences at space-like separated locations without exchanging any subluminal classical signal.',
    definitionHi:
      'यह वैज्ञानिक सिद्धान्त कि एक स्थान पर किया गया मापन बिना किसी प्रकाश-धीमी सूचना के सम्प्रेषण के दूरस्थ स्थान पर तात्कालिक परिणाम प्रकट कर सकता है।',
    keyMetricOrFormula: 'Space-like separation: Δs² = c²Δt² - Δr² < 0',
    keyMetricOrFormulaHi: 'स्पेस-लाइक अंतराल: Δs² = c²Δt² - Δr² < ०',
    significance:
      'Demonstrated through loophole-free Bell tests in 2015, proving nature cannot be described by any local hidden variable theory.',
    significanceHi:
      '२०१५ के लूपहोल-मुक्त परीक्षणों द्वारा सिद्ध हुआ कि प्रकृति को किसी भी स्थानीय गुप्त चर सिद्धान्त से नहीं समझाया जा सकता।',
    category: 'quantum',
    relatedTermIds: ['quantum-entanglement', 'bells-theorem', 'tsirelsons-bound'],
  },
  {
    id: 'bells-theorem',
    term: "Bell's Theorem",
    termHi: 'बेल प्रमेय (Bell’s Theorem)',
    discipline: 'Quantum Foundations',
    disciplineHi: 'क्वांटम भौतिकी के आधार',
    aliases: [
      "bell's theorem",
      'bell theorem',
      "bell inequality",
      'bell test',
      'बेल प्रमेय',
      'बेल असमानता',
      'बेल परीक्षण',
    ],
    definition:
      "Formulated by John Stewart Bell in 1964, proving that no physical theory based on Local Hidden Variables can reproduce all statistical predictions of quantum mechanics.",
    definitionHi:
      'सन् १९६४ में जॉन स्टीवर्ट बेल द्वारा प्रतिपादित प्रमेय, जिसने गणितीय रूप से सिद्ध किया कि कोई भी स्थानीय गुप्त चर सिद्धान्त क्वांटम यांत्रिकी के भविष्यवाणियों की बराबरी नहीं कर सकता।',
    keyMetricOrFormula: '|S_classical| ≤ 2 vs |S_quantum| = 2√2',
    keyMetricOrFormulaHi: '|S_शास्त्रीय| ≤ २ बनाम |S_क्वांटम| = २√२',
    significance:
      'Transformed quantum metaphysics into experimental laboratory physics, opening the door to quantum information science.',
    significanceHi:
      'इसने दार्शनिक बहस को प्रयोगात्मक प्रयोगशाला भौतिकी में बदला और आधुनिक क्वांटम सूचना क्रांति को जन्म दिया।',
    category: 'quantum',
    relatedTermIds: ['chsh-inequality', 'quantum-entanglement', 'tsirelsons-bound'],
  },
  {
    id: 'chsh-inequality',
    term: 'CHSH Inequality',
    termHi: 'CHSH असमानता (CHSH Inequality)',
    discipline: 'Quantum Information Metrology',
    disciplineHi: 'क्वांटम सूचना मापिकी',
    aliases: [
      'chsh inequality',
      'chsh',
      'CHSH inequality',
      'CHSH',
      'CHSH असमानता',
    ],
    definition:
      'An experimentally testable formulation of Bell’s Theorem derived by Clauser, Horne, Shimony, and Holt in 1969 bounding correlations in bipartite experiments.',
    definitionHi:
      'सन् १९६९ में क्लॉसर, हॉर्न, शिमोनी और होल्ट द्वारा प्रतिपादित बेल प्रमेय का प्रयोगात्मक सूत्र जो स्थानीय यथार्थवाद में सह-सम्बन्ध की अधिकतम सीमा तय करता है।',
    keyMetricOrFormula: 'S = E(a,b) - E(a,b\') + E(a\',b) + E(a\',b\') ≤ 2',
    keyMetricOrFormulaHi: 'S = E(a,b) - E(a,b\') + E(a\',b) + E(a\',b\') ≤ २',
    significance:
      'Experimental value S_exp = 2.827 ± 0.005 exceeds classical limit 2 by >160 standard deviations, disproving local realism.',
    significanceHi:
      'प्रयोगात्मक मान २.८२७ शास्त्रीय सीमा २ का १६० से अधिक मानक विचलनों के साथ उल्लंघन करता है।',
    category: 'quantum',
    relatedTermIds: ['bells-theorem', 'tsirelsons-bound', 'quantum-entanglement'],
  },
  {
    id: 'tsirelsons-bound',
    term: "Tsirelson's Bound",
    termHi: 'सिरेलसन सीमा (Tsirelson’s Bound)',
    discipline: 'Quantum Information Mathematics',
    disciplineHi: 'क्वांटम सूचना गणित',
    aliases: [
      "tsirelson's bound",
      'tsirelson bound',
      'tsirelson',
      'सिरेलसन सीमा',
      'सिरेलसन बाउंड',
    ],
    definition:
      'The maximum quantum correlation value allowed by the laws of quantum mechanics for the CHSH parameter, mathematically bounded at 2√2 ≈ 2.8284.',
    definitionHi:
      'क्वांटम यांत्रिकी के गणितीय नियमों (C*-बीजगणित) द्वारा CHSH पैरामीटर हेतु अनुमत उच्चतम सह-सम्बन्ध मान, जो २√२ (लगभग २.८२८४) होता है।',
    keyMetricOrFormula: 'S_max = 2√2 ≈ 2.828427',
    keyMetricOrFormulaHi: 'S_max = २√२ ≈ २.८२८४२७',
    significance:
      'Proves that while quantum correlations exceed classical limits, they respect relativistic causality and prevent superluminal signaling.',
    significanceHi:
      'सिद्ध करता है कि क्वांटम सह-सम्बन्ध अधिक शक्तिशाली होते हुए भी प्रकाश-गति से तेज संकेत सम्प्रेषण की अनुमति नहीं देते।',
    category: 'quantum',
    relatedTermIds: ['chsh-inequality', 'bells-theorem'],
  },
  {
    id: 'casimir-effect',
    term: 'Casimir Effect',
    termHi: 'कैसिमिर प्रभाव (Casimir Effect)',
    discipline: 'Quantum Field Theory & Vacuum Electrodynamics',
    disciplineHi: 'क्वांटम फील्ड थ्योरी एवं निर्वात विद्युतगतिकी',
    aliases: [
      'casimir effect',
      'casimir forces',
      'casimir force',
      'कैसिमिर प्रभाव',
      'कैसिमिर बल',
    ],
    definition:
      'An attractive physical force arising between two closely spaced, uncharged conducting plates in vacuum due to the modification of zero-point vacuum fluctuations.',
    definitionHi:
      'निर्वात में अत्यधिक निकट रखी दो अनावेशित धात्विक पट्टिकाओं के बीच उत्पन्न होने वाला वास्तविक यांत्रिक आकर्षण बल, जो शून्य-बिन्दु निर्वात दोलनों के संशोधन से पैदा होता है।',
    keyMetricOrFormula: 'F/A = - (π² ħ c) / (240 d⁴)',
    keyMetricOrFormulaHi: 'F/A = - (π² ħ c) / (२४० d⁴)',
    significance:
      'Direct macro-mechanical proof that the quantum vacuum possesses genuine zero-point energy and physical stress-energy tensor.',
    significanceHi:
      'प्रत्यक्ष स्थूल-यांत्रिक प्रमाण कि क्वांटम निर्वात में वास्तविक शून्य-बिन्दु ऊर्जा और भौतिक तनाव मौजूद है।',
    category: 'quantum',
    relatedTermIds: ['zero-point-energy', 'lamb-shift'],
  },
  {
    id: 'zero-point-energy',
    term: 'Zero-Point Energy',
    termHi: 'शून्य-बिन्दु ऊर्जा (Zero-Point Energy)',
    discipline: 'Quantum Field Theory',
    disciplineHi: 'क्वांटम फील्ड थ्योरी',
    aliases: [
      'zero-point energy',
      'zero-point fields',
      'vacuum fluctuations',
      'शून्य-बिन्दु ऊर्जा',
      'शून्य-बिन्दु क्षेत्र',
      'निर्वात दोलन',
    ],
    definition:
      'The irreducible minimum quantum vibrational energy retained by all physical fields even at absolute zero temperature (0 Kelvin) with all particles evacuated.',
    definitionHi:
      'परम शून्य तापमान (० केल्विन) पर समस्त कणों को बाहर निकाल देने के बावजूद सभी क्वांटम क्षेत्रों में अनिवार्य रूप से संचित रहने वाली न्यूनतम ऊर्जा।',
    keyMetricOrFormula: 'E₀ = ½ ħ ω (per mode)',
    keyMetricOrFormulaHi: 'E₀ = ½ ħ ω (प्रति मोड)',
    significance:
      'Governs atomic stability, seeds primordial cosmic structure during inflation, and creates the 120-order cosmological constant problem.',
    significanceHi:
      'परमाणु स्थिरता को नियंत्रित करता है, कॉस्मिक इन्फ्लेशन में ब्रह्मांड के बीज बोता है, और १२० परिमाण-क्रम के विरोधाभास का जनक है।',
    category: 'quantum',
    relatedTermIds: ['casimir-effect', 'lamb-shift'],
  },
  {
    id: 'lamb-shift',
    term: 'Lamb Shift',
    termHi: 'लैम्ब शिफ्ट (Lamb Shift)',
    discipline: 'Quantum Electrodynamics (QED)',
    disciplineHi: 'क्वांटम इलेक्ट्रोडायनामिक्स (QED)',
    aliases: ['lamb shift', 'lamb-shift', 'लैम्ब शिफ्ट', 'लैम्ब विस्थापन'],
    definition:
      'A minute frequency splitting in hydrogen between the 2S₁/₂ and 2P₁/₂ states caused by the electron continuously interacting with vacuum virtual photons.',
    definitionHi:
      'हाइड्रोजन परमाणु के 2S₁/₂ और 2P₁/₂ ऊर्जा स्तरों के बीच उत्पन्न सूक्ष्म आवृत्ति अन्तर (~१०५७.८ MHz), जो निर्वात के आभासी फोटॉनों से इलेक्ट्रॉन के दोलन से पैदा होता है।',
    keyMetricOrFormula: 'Δν ≈ 1057.8 MHz',
    keyMetricOrFormulaHi: 'Δν ≈ १०५७.८ MHz',
    significance:
      'Directly stimulated the creation of modern Quantum Electrodynamics (QED) and the Feynman-Schwinger renormalization procedure.',
    significanceHi:
      'इसने आधुनिक क्वांटम इलेक्ट्रोडायनामिक्स (QED) और फाइनमैन-श्विंगर रीनॉर्मलाइजेशन की नींव रखी।',
    category: 'quantum',
    relatedTermIds: ['zero-point-energy', 'casimir-effect'],
  },
  {
    id: 'er-epr',
    term: 'ER = EPR Conjecture',
    termHi: 'ER = EPR परिकल्पना',
    discipline: 'Holographic Quantum Gravity',
    disciplineHi: 'होलोग्राफिक क्वांटम गुरुत्वाकर्षण',
    aliases: ['er=epr', 'ER=EPR', 'ER = EPR', 'ईआर=ईपीआर'],
    definition:
      'A theoretical physics conjecture by Juan Maldacena and Leonard Susskind proposing that Einstein-Rosen bridges (wormholes) are mathematically equivalent to Einstein-Podolsky-Rosen (EPR) quantum entanglement.',
    definitionHi:
      'जुआन मालदासेना और लियोनार्ड सस्किंड की परिकल्पना जिसके अनुसार दिक्-काल के वर्महोल (ER) और क्वांटम उलझाव (EPR) गणितीय रूप से एक ही वास्तविकता के दो रूप हैं।',
    keyMetricOrFormula: 'S_EE = Area(γ_A) / (4 G_N ħ)',
    keyMetricOrFormulaHi: 'S_EE = Area(γ_A) / (४ G_N ħ)',
    significance:
      'Suggests that continuous spacetime geometry emerges directly from microscopic networks of quantum entanglement.',
    significanceHi:
      'इंगित करता है कि त्रि-आयामी दिक्-काल वास्तव में सूक्ष्म क्वांटम उलझाव के जाल से ही प्रकट होता है।',
    category: 'quantum',
    relatedTermIds: ['quantum-entanglement', 'sagittarius-a'],
  },

  // --- DARK PSYCHOLOGY & SOCIAL NEUROBIOLOGY ---
  {
    id: 'dark-triad',
    term: 'Dark Triad',
    termHi: 'डार्क ट्रायड (Dark Triad)',
    discipline: 'Evolutionary Behavioral Psychology',
    disciplineHi: 'विकासीय व्यवहार मनोविज्ञान',
    aliases: [
      'dark triad',
      'dark personalities',
      'dark psychological',
      'डार्क ट्रायड',
      'डार्क साइकोलॉजी',
      'डार्क मनोवैज्ञानिक',
    ],
    definition:
      'A constellation of three subclinical personality traits—Machiavellianism, Narcissism, and Subclinical Psychopathy—characterized by interpersonal manipulation, emotional callousness, and calculated self-interest.',
    definitionHi:
      'तीन अंतर्संबंधित व्यक्तित्व लक्षणों—मैकियावेलियनिज्म, नार्सिसिज्म और साइकोपैथी—का समूह, जो रणनीतिक हेरफेर, भावनात्मक संवेदनहीनता और स्वार्थपरकता पर आधारित है।',
    keyMetricOrFormula: 'PCL-R & Dirty Dozen Scale Index',
    keyMetricOrFormulaHi: 'PCL-R एवं डर्टी डज़न इंडेक्स',
    significance:
      'Represents a frequency-dependent evolutionary "cheater strategy" maintained at low population frequencies (1–4%) in cooperative human societies.',
    significanceHi:
      'सहकारी मानव समाज में १ से ४ प्रतिशत की सीमित संख्या में जीवित रहने वाली एक विकासीय "चीटर रणनीति" का प्रतिनिधित्व करता है।',
    category: 'psychology',
    relatedTermIds: [
      'machiavellianism',
      'vmpfc',
      'amygdala',
      'cognitive-empathy',
      'somatic-marker',
    ],
  },
  {
    id: 'machiavellianism',
    term: 'Machiavellianism',
    termHi: 'मैकियावेलियनिज्म (Machiavellianism)',
    discipline: 'Social & Personality Psychology',
    disciplineHi: 'सामाजिक एवं व्यक्तित्व मनोविज्ञान',
    aliases: [
      'machiavellianism',
      'machiavellian',
      'मैकियावेलियनिज्म',
      'मैकियावेलियन',
    ],
    definition:
      'A trait characterized by cold, calculated duplicity, long-term strategic manipulation, cynical worldview, and utilitarian exploitation of social norms for personal advantage.',
    definitionHi:
      'एक ऐसा व्यक्तित्व लक्षण जिसमें ठण्डी, सोची-समझी धूर्तता, दीर्घकालिक रणनीतिक हेरफेर, स्वार्थी दृष्टिकोण और अपने लाभ हेतु सामाजिक मर्यादाओं का दोहन शामिल होता है।',
    keyMetricOrFormula: 'Mach-IV Psychometric Scale (Score > 80)',
    keyMetricOrFormulaHi: 'मैक-IV साइकोमेट्रिक स्केल (स्कोर > ८०)',
    significance:
      'Maintains intact cognitive Theory-of-Mind to accurately read human weaknesses while decoupling moral inhibition from instrumental action.',
    significanceHi:
      'दूसरों की कमजोरियों को भाँपने की उच्च संज्ञानात्मक क्षमता रखता है परन्तु नैतिक ग्लानि को अपने कर्मों से पूरी तरह अलग रखता है।',
    category: 'psychology',
    relatedTermIds: ['dark-triad', 'cognitive-empathy', 'vmpfc'],
  },
  {
    id: 'vmpfc',
    term: 'Ventromedial Prefrontal Cortex (vmPFC)',
    termHi: 'वेंट्रोमेडियल प्रीफ्रॉन्टल कॉर्टेक्स (vmPFC)',
    discipline: 'Cognitive & Affective Neuroscience',
    disciplineHi: 'संज्ञानात्मक एवं संवेदी तंत्रिका विज्ञान',
    aliases: [
      'ventromedial prefrontal cortex',
      'vmpfc',
      'vmPFC',
      'वेंट्रोमेडियल प्रीफ्रॉन्टल कॉर्टेक्स',
    ],
    definition:
      'A fronto-cortical brain region responsible for integrating visceral somatic signals into decision making, mediating moral emotion, risk aversion, and empathy.',
    definitionHi:
      'मस्तिष्क का वह वल्कुटीय भाग जो शारीरिक संवेदी संकेतों को निर्णय-प्रक्रिया से जोड़ता है, नैतिक भावनाओं, जोखिम-भय और सहानुभूति को नियंत्रित करता है।',
    keyMetricOrFormula: 'BOLD Hemodynamic Attenuation: 40–60%',
    keyMetricOrFormulaHi: 'BOLD हेमोडायनामिक मन्दता: ४०–६०%',
    significance:
      'Hyporeactivity or lesion in vmPFC eliminates anticipatory autonomic guilt, enabling frictionless deception and moral disinhibition.',
    significanceHi:
      'vmPFC की निष्क्रियता या क्षति आंतरिक ग्लानि और घबराहट को समाप्त कर देती है, जिससे व्यक्ति बिना संकोच के झूठ और छल कर सकता है।',
    category: 'psychology',
    relatedTermIds: ['somatic-marker', 'amygdala', 'dark-triad'],
  },
  {
    id: 'amygdala',
    term: 'Amygdala',
    termHi: 'अमिग्डाला (Amygdala)',
    discipline: 'Limbic Neurobiology',
    disciplineHi: 'लिम्बिक तंत्रिका विज्ञान',
    aliases: ['amygdala', 'amygdalar', 'अमिग्डाला'],
    definition:
      'An almond-shaped subcortical nuclear complex in the temporal lobe that processes threat detection, fear conditioning, and visceral empathic resonance with others’ distress.',
    definitionHi:
      'टेम्पोरल लोब में स्थित बादाम के आकार का तंत्रिका केंद्र जो खतरे की पहचान, भय अनुकूलन और दूसरों के दर्द को देखकर सहानुभूति महसूस कराने हेतु उत्तरदायी है।',
    keyMetricOrFormula: 'Volume: ~1.5–1.8 cm³ per hemisphere',
    keyMetricOrFormulaHi: 'आयतन: ~१.५–१.८ सेमी³ प्रति गोलार्ध',
    significance:
      'In psychopathic and Dark Triad individuals, the amygdala shows severe hyporeactivity to fearful faces and perceived pain.',
    significanceHi:
      'साइकोपैथी और डार्क ट्रायड व्यक्तियों में अमिग्डाला दूसरों के भय और पीड़ा को देखकर अत्यंत मन्द या शून्य प्रतिक्रिया देता है।',
    category: 'psychology',
    relatedTermIds: ['vmpfc', 'dark-triad', 'somatic-marker'],
  },
  {
    id: 'cognitive-empathy',
    term: 'Cognitive vs Affective Empathy',
    termHi: 'संज्ञानात्मक बनाम भावनात्मक सहानुभूति',
    discipline: 'Social Neuroscience',
    disciplineHi: 'सामाजिक तंत्रिका विज्ञान',
    aliases: [
      'cognitive empathy',
      'affective empathy',
      'theory of mind',
      'संज्ञानात्मक सहानुभूति',
      'भावनात्मक सहानुभूति',
    ],
    definition:
      'The neuroanatomical dissociation between understanding what someone else is thinking/feeling (Cognitive Empathy / dlPFC-TPJ) versus viscerally feeling their pain (Affective Empathy / Insula-Amygdala).',
    definitionHi:
      'दूसरों के विचारों को मानसिक रूप से समझने (संज्ञानात्मक / dlPFC-TPJ) और उनके दर्द को अपने शरीर में महसूस करने (भावनात्मक / इन्सुला-अमिग्डाला) के बीच का गहरा तंत्रिका विच्छेदन।',
    keyMetricOrFormula: 'Dissociation: dlPFC High / AI-Amygdala Flat',
    keyMetricOrFormulaHi: 'विच्छेदन: dlPFC उच्च / इन्सुला-अमिग्डाला सपाट',
    significance:
      'Dark Triad individuals possess high cognitive empathy (Theory of Mind) to target vulnerabilities, but lack affective empathy to stop their predation.',
    significanceHi:
      'डार्क ट्रायड व्यक्ति दूसरों को ठगने हेतु उनके मन को भली-भाँति समझ सकते हैं, परन्तु उन्हें रोकने वाली भावनात्मक दया उनमें शून्य होती है।',
    category: 'psychology',
    relatedTermIds: ['dark-triad', 'vmpfc', 'machiavellianism'],
  },
  {
    id: 'somatic-marker',
    term: 'Somatic Marker Hypothesis',
    termHi: 'सोमैटिक मार्कर परिकल्पना (Somatic Marker)',
    discipline: 'Neuroeconomics & Neuropsychology',
    disciplineHi: 'तंत्रिका अर्थशास्त्र एवं न्यूरोसाइकोलॉजी',
    aliases: [
      'somatic marker hypothesis',
      'somatic marker',
      'somatic markers',
      'सोमैटिक मार्कर परिकल्पना',
      'सोमैटिक मार्कर',
    ],
    definition:
      'Antonio Damasio’s theory proposing that visceral autonomic bodily signals (heart rate spikes, galvanic skin conductance) subconsciously guide moral risk appraisal and decision making.',
    definitionHi:
      'एंटोनियो दामासियो का सिद्धान्त कि स्वायत्त तंत्रिका तंत्र के शारीरिक संकेत (हृदय गति, त्वचा विद्युत चालकता) अवचेतन रूप से नैतिक निर्णयों को सही दिशा में मोड़ते हैं।',
    keyMetricOrFormula: 'Electrodermal Response: ΔG ≈ 0 μS (flatline in psychopathy)',
    keyMetricOrFormulaHi: 'त्वचा चालकता: ΔG ≈ ० μS (साइकोपैथी में सपाट)',
    significance:
      'Explains why individuals with fronto-limbic disconnection make cold, remorseless choices despite knowing social rules intellectually.',
    significanceHi:
      'स्पष्ट करता है कि फ्रंटोलिम्बिक बाधा वाले व्यक्ति नियम जानने के बावजूद बिना किसी आंतरिक भय या ग्लानि के क्रूर निर्णय क्यों लेते हैं।',
    category: 'psychology',
    relatedTermIds: ['vmpfc', 'amygdala', 'dark-triad'],
  },

  // --- MICROBIOLOGY & GENETICS ---
  {
    id: 'crispr-cas9',
    term: 'CRISPR-Cas9',
    termHi: 'क्रिस्पर-कैस९ (CRISPR-Cas9)',
    discipline: 'Extremophile Microbiology & Molecular Genetics',
    disciplineHi: 'सूक्ष्मजीविकी एवं आण्विक आनुवंशिकी',
    aliases: [
      'crispr-cas',
      'crispr-cas9',
      'CRISPR-Cas9',
      'CRISPR',
      'cas9',
      'क्रिस्पर',
      'क्रिस्पर-कैस',
      'क्रिस्पर-कैस९',
    ],
    definition:
      'An RNA-guided adaptive bacterial and archaeal immune system that utilizes a dual-RNA guide to direct the Cas9 endonuclease to introduce precise double-stranded cuts in invading viral DNA.',
    definitionHi:
      'जीवाणुओं और आर्किया की आरएनए-निर्देशित अनुकूली प्रतिरक्षा प्रणाली, जो गाइड आरएनए के माध्यम से Cas9 आण्विक कैंची को निर्देशित कर हमलावर वायरस के डीएनए को सटीकता से काटती है।',
    keyMetricOrFormula: 'PAM Sequence: 5\'-NGG-3\' (SpyCas9)',
    keyMetricOrFormulaHi: 'PAM अनुक्रम: 5\'-NGG-3\' (SpyCas9)',
    significance:
      'Adapted by Doudna and Charpentier into a universal, programmable genetic editing technology for all living organisms (2020 Nobel Prize in Chemistry).',
    significanceHi:
      'डाउडना और चारपेंटियर द्वारा सभी जीवों के डीएनए को प्रोग्राम-योग्य रूप से संपादित करने वाले सार्वभौमिक उपकरण में रूपांतरित (२०२० रसायन नोबेल)।',
    category: 'microbiology',
    relatedTermIds: ['archaea', 'reverse-gyrase', 'bacteriophage'],
  },
  {
    id: 'archaea',
    term: 'Archaea',
    termHi: 'आर्किया (Archaea)',
    discipline: 'Evolutionary Microbiology',
    disciplineHi: 'विकासीय सूक्ष्मजीविकी',
    aliases: ['archaea', 'archaeal', 'आर्किया', 'आर्कियल'],
    definition:
      'A fundamental third domain of life discovered by Carl Woese in 1977, distinct from Bacteria and Eukarya, possessing unique ether-linked membrane lipids that allow survival at planetary physical extremes.',
    definitionHi:
      'सन् १९७७ में कार्ल वोस द्वारा खोजा गया जीवन का तीसरा मूलभूत साम्राज्य, जिसकी कोशिका झिल्ली में ईथर-युक्त लिपिड पाए जाते हैं जो उबलते ताप और तेजाब में भी नष्ट नहीं होते।',
    keyMetricOrFormula: 'sn-Glycerol-1-Phosphate Ether Linkage',
    keyMetricOrFormulaHi: 'sn-ग्लिसरॉल-१-फॉस्फेट ईथर बन्धन',
    significance:
      'Represents Earth’s premier extremophiles and serves as the evolutionary bridge from prokaryotes to complex eukaryotic cells (Asgard archaea).',
    significanceHi:
      'पृथ्वी के सबसे चरम-जीव और प्रोकैरियोट्स से जटिल यूकेरियोटिक कोशिकाओं (Asgard archaea) के विकास की महत्वपूर्ण कड़ी।',
    category: 'microbiology',
    relatedTermIds: ['crispr-cas9', 'reverse-gyrase', 'piezophiles'],
  },
  {
    id: 'reverse-gyrase',
    term: 'Reverse Gyrase',
    termHi: 'रिवर्स गाइरेज (Reverse Gyrase)',
    discipline: 'Extremophile Enzymology',
    disciplineHi: 'चरम-जीव एंजाइम विज्ञान',
    aliases: ['reverse gyrase', 'रिवर्स गाइरेज'],
    definition:
      'A unique ATP-dependent topoisomerase-helicase fusion enzyme found exclusively in hyperthermophiles growing above 70°C that introduces positive supercoils into circular DNA to prevent thermal denaturation.',
    definitionHi:
      'केवल ७०°C से अधिक तापमान पर रहने वाले हाइपरथर्मोफाइल्स में पाया जाने वाला अद्वितीय एंजाइम, जो एटीपी ऊर्जा खर्च करके डीएनए में पॉजिटिव सुपरकॉइलिंग उत्पन्न कर उसे उबलने से बचाता है।',
    keyMetricOrFormula: 'Thermostability: T_growth > 70°C to 122°C',
    keyMetricOrFormulaHi: 'ऊष्मीय स्थिरता: T_वृद्धि > ७०°C से १२२°C',
    significance:
      'Mechanically tightens the DNA double helix so its melting temperature (T_m) exceeds the ambient boiling point of water.',
    significanceHi:
      'डीएनए के दोहरे धागे को इतना कस देता है कि उसका गलनांक (T_m) उबलते पानी के तापमान से भी बहुत ऊपर चला जाता है।',
    category: 'microbiology',
    relatedTermIds: ['archaea', 'crispr-cas9'],
  },
  {
    id: 'bacteriophage',
    term: 'Bacteriophage',
    termHi: 'बैक्टीरियोफेज (Bacteriophage)',
    discipline: 'Virology & Microbial Ecology',
    disciplineHi: 'विषाणु विज्ञान एवं सूक्ष्मजैविक पारिस्थितिकी',
    aliases: ['bacteriophage', 'bacteriophages', 'phage', 'phages', 'बैक्टीरियोफेज'],
    definition:
      'A virus that infects and replicates within bacteria and archaea, outnumbering prokaryotes by tenfold in oceanic ecosystems and driving microbial evolutionary arms races.',
    definitionHi:
      'जीवाणुओं और आर्किया को संक्रमित करने वाला वायरस, जो महासागरों में जीवाणुओं से दस गुना अधिक संख्या में पाया जाता है और सूक्ष्मजैविक विकास को गति देता है।',
    keyMetricOrFormula: 'Oceanic Abundance: ~10³¹ Global Virions',
    keyMetricOrFormulaHi: 'वैश्विक प्रचुरता: ~१०³¹ कुल वायरस कण',
    significance:
      'The relentless predation by bacteriophages drove the evolutionary innovation of bacterial immune systems, including restriction enzymes and CRISPR-Cas.',
    significanceHi:
      'बैक्टीरियोफेज के हमलों ने ही जीवाणुओं में रिस्ट्रिक्शन एंजाइम और क्रिस्पर-कैस जैसी प्रतिरक्षा प्रणालियों को विकसित किया।',
    category: 'microbiology',
    relatedTermIds: ['crispr-cas9', 'archaea'],
  },

  // --- DEEP OCEAN & HADAL ECOSYSTEMS ---
  {
    id: 'hadal-zone',
    term: 'Hadal Zone',
    termHi: 'हेडल ज़ोन (Hadal Zone)',
    discipline: 'Deep-Sea Oceanography',
    disciplineHi: 'गहन समुद्र विज्ञान',
    aliases: [
      'hadal zone',
      'hadal realm',
      'hadal trenches',
      'hadal',
      'हेडल ज़ोन',
      'हेडल क्षेत्र',
      'हेडल खाइयाँ',
    ],
    definition:
      'The deepest marine biogeographic realm, consisting of V-shaped tectonic subduction trenches extending from 6,000 meters down to 10,935 meters at Challenger Deep in the Mariana Trench.',
    definitionHi:
      'समुद्र का सबसे गहरा क्षेत्र (६,००० से १०,९३५ मीटर), जो टेक्टोनिक प्लेटों के धंसने से बनी V-आकार की खाइयों (जैसे मेरियाना गर्त के चैलेंजर डीप) में स्थित है।',
    keyMetricOrFormula: 'Depth: 6,000–10,935 m | Area: < 0.2% Ocean Floor',
    keyMetricOrFormulaHi: 'गहराई: ६,०००–१०,९३५ मी | क्षेत्रफल: < ०.२% समुद्री तल',
    significance:
      'Accounts for 45% of the ocean’s vertical depth range and hosts ultra-specialized piezophilic biospheres under crushing hydrostatic forces.',
    significanceHi:
      'महासागरों की ४५% ऊर्ध्वाधर गहराई इसी क्षेत्र में है और यह १,१०० बार तक के दबाव में अनुकूलित जीवों का निवास स्थल है।',
    category: 'oceanography',
    relatedTermIds: ['tmao', 'piezophiles', 'mariana-trench', 'serpentinization'],
  },
  {
    id: 'mariana-trench',
    term: 'Mariana Trench (Challenger Deep)',
    termHi: 'मेरियाना गर्त / चैलेंजर डीप',
    discipline: 'Marine Geophysics & Trench Oceanography',
    disciplineHi: 'समुद्री भूभौतिकी एवं गर्त समुद्र विज्ञान',
    aliases: [
      'mariana trench',
      'challenger deep',
      'mariana',
      'मेरियाना गर्त',
      'चैलेंजर डीप',
      'मेरियाना',
    ],
    definition:
      'The deepest known tectonic feature on Earth, located in the western Pacific Ocean, where the Pacific Plate subducts beneath the Mariana Plate, reaching maximum depths of ~10,935 meters.',
    definitionHi:
      'पृथ्वी की सबसे गहरी ज्ञात भू-वैज्ञानिक खाई, जो पश्चिमी प्रशांत महासागर में स्थित है जहाँ प्रशांत प्लेट मेरियाना प्लेट के नीचे धंसती है (~१०,९३५ मीटर गहराई)।',
    keyMetricOrFormula: 'Hydrostatic Pressure: 1,086 bar (108.6 MPa)',
    keyMetricOrFormulaHi: 'जलस्थैतिक दबाव: १,०८६ बार (१०८.६ MPa)',
    significance:
      'Serves as the primary earthly testing ground for extreme hydrostatic biology and the premier planetary analog for Europa’s and Enceladus’s sub-surface oceans.',
    significanceHi:
      'चरम दबाव जीवविज्ञान और बृहस्पति के यूरोपा व शनि के एन्सेलेडस के बर्फीले महासागरों के अध्ययन हेतु पृथ्वी का सर्वश्रेष्ठ मॉडल।',
    category: 'oceanography',
    relatedTermIds: ['hadal-zone', 'tmao', 'piezophiles', 'serpentinization'],
  },
  {
    id: 'tmao',
    term: 'Trimethylamine N-oxide (TMAO)',
    termHi: 'TMAO (ट्राईमिथाइलअमीन एन-ऑक्साइड)',
    discipline: 'Marine Piezobiology & Cellular Biophysics',
    disciplineHi: 'समुद्री पीजोबायोलॉजी एवं जैव-भौतिकी',
    aliases: [
      'trimethylamine n-oxide',
      'tmao',
      'TMAO',
      'piezolyte',
      'piezolytes',
      'ट्राईमिथाइलअमीन एन-ऑक्साइड',
      'पीजोलाइट',
    ],
    definition:
      'A small zwitterionic osmolyte that forms a rigid hydration cage around intracellular proteins, counteracting the volume compression of water and protecting enzymes from pressure-induced denaturation.',
    definitionHi:
      'एक छोटा कार्बनिक ऑस्मोलाइट जो प्रोटीनों के चारों ओर पानी का एक ठोस हाइड्रेशन पिंजरा बना देता है, जिससे १,००० बार के दबाव पर भी एंजाइम विकृत नहीं होते।',
    keyMetricOrFormula: '8,400 m Depth Barrier: [TMAO] = Seawater (~1100 mOsm/kg)',
    keyMetricOrFormulaHi: '८,४०० मी गहराई सीमा: [TMAO] = समुद्री जल (~११०० mOsm/kg)',
    significance:
      'Dictates the absolute 8,400-meter biochemical depth barrier beyond which vertebrate teleost fish cannot survive without fatal hyperosmotic water uptake.',
    significanceHi:
      'यह ८,४०० मीटर की वह परम सीमा निर्धारित करता है जिससे नीचे रीढ़धारी मछलियाँ जीवित नहीं रह सकतीं क्योंकि वे अपने ही ऊतकों में पानी भरकर फट जाएँगी।',
    category: 'oceanography',
    relatedTermIds: ['hadal-zone', 'piezophiles', 'mariana-trench'],
  },
  {
    id: 'piezophiles',
    term: 'Piezophiles (Barophiles)',
    termHi: 'पीजोफाइल / दबाव-प्रेमी जीव',
    discipline: 'Extremophile Marine Microbiology',
    disciplineHi: 'चरम-जीव समुद्री सूक्ष्मजीविकी',
    aliases: [
      'piezophiles',
      'piezophilic',
      'barophiles',
      'barophilic',
      'पीजोफाइल',
      'पीजोफिलिक',
      'दबाव-प्रेमी',
    ],
    definition:
      'Organisms that thrive optimally under extreme hydrostatic pressures exceeding 400 to 1,000 atmospheres, possessing unsaturated membrane fatty acids (DHA) and pressure-resistant enzymes.',
    definitionHi:
      'वे जीव जो ४०० से १,००० वायुमंडलीय दबाव में ही सर्वोत्तम रूप से फलते-फूलते हैं, जिनकी कोशिका झिल्ली में बहु-असंतृप्त वसा (DHA) पाई जाती है जो झिल्ली को पत्थर बनने से रोकती है।',
    keyMetricOrFormula: 'Growth Optimum: P > 40–110 MPa',
    keyMetricOrFormulaHi: 'इष्टतम वृद्धि: P > ४०–११० MPa',
    significance:
      'Essential for hadal organic nutrient cycling and developing pressure-stabilized industrial enzymes for biocatalysis.',
    significanceHi:
      'हेडल खाइयों में पोषक तत्वों के चक्रण और औद्योगिक जैव-उत्प्रेरण हेतु उच्च-दबाव प्रतिरोधी एंजाइम प्रदान करने में सहायक।',
    category: 'oceanography',
    relatedTermIds: ['hadal-zone', 'tmao', 'mariana-trench'],
  },
  {
    id: 'serpentinization',
    term: 'Serpentinization',
    termHi: 'सर्पेन्टिनाइजेशन (Serpentinization)',
    discipline: 'Marine Geochemistry & Geobiology',
    disciplineHi: 'समुद्री भू-रसायन एवं भू-जीविकी',
    aliases: [
      'serpentinization',
      'serpentinizing',
      'सर्पेन्टिनाइजेशन',
      'सर्पेन्टाइन',
    ],
    definition:
      'An abiotic exothermic reaction between cold seawater and mantle peridotite rock (olivine) that generates alkaline hydrothermal fluids, mineral magnetite, and vast quantities of molecular hydrogen (H₂) and methane (CH₄).',
    definitionHi:
      'समुद्री जल और मेंटल की पेरिडोटाइट (ओलिविन) चट्टानों के बीच बिना धूप के होने वाली ऊष्माक्षेपी रासायनिक क्रिया, जो भारी मात्रा में आण्विक हाइड्रोजन (H₂) और मीथेन (CH₄) उत्सर्जित करती है।',
    keyMetricOrFormula: '6(Mg,Fe)₂SiO₄ + 7H₂O → 3(Mg,Fe)₃Si₂O₅(OH)₄ + Fe₃O₄ + H₂',
    keyMetricOrFormulaHi: '६(Mg,Fe)₂SiO₄ + ७H₂O → ३(Mg,Fe)₃Si₂O₅(OH)₄ + Fe₃O₄ + H₂',
    significance:
      'Powers sunlight-independent chemotrophic ecosystems in subduction trenches and is hypothesized as the geochemical cradle for the origin of life 4.1 billion years ago.',
    significanceHi:
      'अंधकारमय खाइयों में जीवन को भोजन प्रदान करता है और ४.१ अरब वर्ष पूर्व पृथ्वी पर जीवन की प्रथम कोशिकाओं की उत्पत्ति का मुख्य स्रोत माना जाता है।',
    category: 'oceanography',
    relatedTermIds: ['hadal-zone', 'mariana-trench', 'piezophiles'],
  },

  // --- COGNITIVE PSYCHOLOGY & MEMORY ---
  {
    id: 'synaptic-engram',
    term: 'Synaptic Engram',
    termHi: 'सिनेप्टिक एनग्राम (Synaptic Engram)',
    discipline: 'Cognitive Neuroscience & Memory Systems',
    disciplineHi: 'संज्ञानात्मक तंत्रिका विज्ञान एवं स्मृति तंत्र',
    aliases: [
      'synaptic engram',
      'engram',
      'engram cells',
      'memory engram',
      'एनग्राम',
      'स्मृति एनग्राम',
      'सिनेप्टिक एनग्राम',
    ],
    definition:
      'The enduring physical, biochemical, and morphological trace that an episodic experience leaves in a sparse, interconnected network of neurons across the brain.',
    definitionHi:
      'मस्तिष्क में न्यूरॉनों के एक विरल व आपस में जुड़े नेटवर्क में किसी अनुभव द्वारा छोड़ा गया स्थायी भौतिक, रासायनिक और संरचनात्मक स्मृति-चिह्न।',
    keyMetricOrFormula: '~2–4% Dentate Gyrus Neuronal Specificity',
    keyMetricOrFormulaHi: '~२–४% डेंटेट गाइरस न्यूरॉन विशिष्टता',
    significance:
      'Optogenetically proven by Tonegawa in 2012, confirming that memories are discrete, light-activatable cellular ensembles rather than diffuse brain states.',
    significanceHi:
      'सन् २०१२ में तोनेगावा द्वारा ऑप्टोजेनेटिक्स से सिद्ध हुआ कि यादें न्यूरॉनों के विशिष्ट समूह में भौतिक रूप से संजोई जाती हैं।',
    category: 'neuroscience',
    relatedTermIds: ['long-term-potentiation', 'nmda-receptor', 'sharp-wave-ripples'],
  },
  {
    id: 'long-term-potentiation',
    term: 'Long-Term Potentiation (LTP)',
    termHi: 'दीर्घकालिक विभव (Long-Term Potentiation - LTP)',
    discipline: 'Cellular & Molecular Neurobiology',
    disciplineHi: 'कोशिकीय एवं आण्विक तंत्रिका विज्ञान',
    aliases: [
      'long-term potentiation',
      'ltp',
      'LTP',
      'दीर्घकालिक विभव',
      'एलटीपी',
    ],
    definition:
      'A persistent strengthening of synapses based on recent patterns of high-frequency activity, producing a long-lasting increase in signal transmission between two neurons.',
    definitionHi:
      'उच्च-आवृत्ति के संकेतों के बाद दो न्यूरॉनों के बीच के सिनेप्टिक जुड़ाव का दीर्घकालिक सुदृढ़ीकरण, जो स्मृति निर्माण की मूल आण्विक प्रक्रिया है।',
    keyMetricOrFormula: 'Postsynaptic Sensitivity: AMPA Receptor Exocytosis (+150%)',
    keyMetricOrFormulaHi: 'Postsynaptic संवेदनशीलता: AMPA रिसेप्टर्स (+१५०%)',
    significance:
      'The foundational cellular mechanism of synaptic plasticity, learning, and associative memory encoding in the mammalian hippocampus.',
    significanceHi:
      'स्तनधारियों के हिप्पोकैम्पस में सीखने, अनुकूलन और स्मृति निर्माण का मूलभूत कोशिकीय तंत्र।',
    category: 'neuroscience',
    relatedTermIds: ['synaptic-engram', 'nmda-receptor', 'sharp-wave-ripples'],
  },
  {
    id: 'nmda-receptor',
    term: 'NMDA Receptor',
    termHi: 'एनएमडीए रिसेप्टर (NMDA Receptor)',
    discipline: 'Molecular Neurophysiology',
    disciplineHi: 'आण्विक तंत्रिका शरीर-क्रिया विज्ञान',
    aliases: ['nmda receptor', 'nmda', 'NMDA', 'एनएमडीए रिसेप्टर', 'एनएमडीए'],
    definition:
      'An ionotropic glutamate receptor that acts as a coincidence detector in neurons; it is blocked by magnesium (Mg²⁺) at resting potentials and only permits calcium influx upon simultaneous depolarization.',
    definitionHi:
      'ग्लूटामेट रिसेप्टर जो न्यूरॉनों में एक आण्विक संयोग-संसूचक की भाँति कार्य करता है; सामान्य अवस्था में यह मैग्नीशियम प्लग से बन्द रहता है और विध्रुवण होने पर ही कैल्शियम को भीतर आने देता है।',
    keyMetricOrFormula: 'Mg²⁺ Block Displacement: Membrane V > -30 mV',
    keyMetricOrFormulaHi: 'मैग्नीशियम विस्थापन: झिल्ली विभव > -३० mV',
    significance:
      'Triggers the calcium cascade that activates CaMKII and CREB, driving the transcription and morphological remodeling of dendritic spines.',
    significanceHi:
      'कैल्शियम प्रवाह द्वारा CaMKII और CREB को सक्रिय कर डेंड्राइटिक स्पाइन के भौतिक विस्तार को संचालित करता है।',
    category: 'neuroscience',
    relatedTermIds: ['long-term-potentiation', 'synaptic-engram'],
  },
  {
    id: 'sharp-wave-ripples',
    term: 'Sharp-Wave Ripples (SWRs)',
    termHi: 'शार्प-वेव रिपल्स (Sharp-Wave Ripples)',
    discipline: 'Systems Neurophysiology & Sleep Research',
    disciplineHi: 'सिस्टम तंत्रिका विज्ञान एवं निद्रा शोध',
    aliases: [
      'sharp-wave ripples',
      'sharp-wave ripple',
      'swr',
      'SWR',
      'SWRs',
      'शार्प-वेव रिपल्स',
      'शार्प-वेव रिपल',
    ],
    definition:
      'High-frequency (150–250 Hz) synchronized oscillatory bursts generated in the hippocampus during non-REM slow-wave sleep and quiet rest.',
    definitionHi:
      'गहरी गैर-आरईएम निद्रा और विश्राम के दौरान हिप्पोकैम्पस में उत्पन्न होने वाली १५० से २५० हर्ट्ज़ की अति-तीव्र समकालिक तरंगें।',
    keyMetricOrFormula: 'Frequency: 150–250 Hz | Replay Speed: ~15–20× real-time',
    keyMetricOrFormulaHi: 'आवृत्ति: १५०–२५० Hz | रीप्ले गति: ~१५–२० गुना तीव्र',
    significance:
      'Coordinates offline hippocampal-neocortical memory replay, transferring labile daytime memories to long-term cerebral storage.',
    significanceHi:
      'दिन भर की यादों को तेज गति से रीप्ले करके हिप्पोकैम्पस से मस्तिष्क के स्थायी नियोकोर्टेक्स में स्थानांतरित करता है।',
    category: 'neuroscience',
    relatedTermIds: ['synaptic-engram', 'long-term-potentiation'],
  },

  // --- ASTROPHYSICS & MILKY WAY ---
  {
    id: 'sagittarius-a',
    term: 'Sagittarius A* (Sgr A*)',
    termHi: 'सैजिटेरियस ए* (Sagittarius A*)',
    discipline: 'Galactic Astrophysics & Relativistic Cosmology',
    disciplineHi: 'गांगेय खगोल-भौतिकी एवं आपेक्षिकीय ब्रह्माण्ड विज्ञान',
    aliases: [
      'sagittarius a*',
      'sagittarius a',
      'sgr a*',
      'sgr a',
      'सैजिटेरियस ए*',
      'सैजिटेरियस ए',
    ],
    definition:
      'The supermassive black hole anchored at the exact gravitational center of the Milky Way galaxy, situated 26,673 light-years from Earth in the constellation Sagittarius.',
    definitionHi:
      'हमारी आकाशगंगा के ठीक गुरुत्वाकर्षण केंद्र में स्थित अतिविशाल ब्लैक होल, जो पृथ्वी से २६,६७३ प्रकाश-वर्ष दूर धनु तारामंडल की दिशा में स्थित है।',
    keyMetricOrFormula: 'Mass: (4.154 ± 0.014) × 10⁶ Solar Masses (M☉)',
    keyMetricOrFormulaHi: 'द्रव्यमान: (४.१५४ ± ०.०१४) × १०⁶ सौर द्रव्यमान (M☉)',
    significance:
      'Proved conclusively through the 16-year relativistic orbit of star S2 (2020 Nobel Prize in Physics) and imaged directly by the Event Horizon Telescope in 2022.',
    significanceHi:
      'S2 तारे की १६ वर्षीय आपेक्षिकीय कक्षा (२०२० नोबेल पुरस्कार) और २०२२ में EHT द्वारा ली गई पहली प्रत्यक्ष छाया तस्वीर द्वारा सिद्ध।',
    category: 'astrophysics',
    relatedTermIds: ['schwarzschild-radius', 'event-horizon', 'er-epr'],
  },
  {
    id: 'schwarzschild-radius',
    term: 'Schwarzschild Radius',
    termHi: 'श्वार्ज़शिल्ड त्रिज्या (Schwarzschild Radius)',
    discipline: 'General Relativity',
    disciplineHi: 'सामान्य आपेक्षिकता',
    aliases: [
      'schwarzschild radius',
      'schwarzschild metric',
      'श्वार्ज़शिल्ड त्रिज्या',
      'श्वार्ज़शिल्ड मीट्रिक',
    ],
    definition:
      'The critical physical radius to which a given mass must be compressed for its escape velocity to equal the speed of light, defining the event horizon boundary of a non-rotating black hole.',
    definitionHi:
      'वह क्रांतिक भौतिक त्रिज्या जहाँ तक किसी द्रव्यमान को सिकोड़ने पर उसका पलायन वेग प्रकाश की गति के बराबर हो जाता है, जो ब्लैक होल के घटना क्षितिज की सीमा तय करता है।',
    keyMetricOrFormula: 'R_s = (2 G M) / c²',
    keyMetricOrFormulaHi: 'R_s = (२ G M) / c²',
    significance:
      'For Sagittarius A*, R_s is approximately 1.23 × 10⁷ kilometers (~0.082 AU), smaller than the orbit of Mercury.',
    significanceHi:
      'सैजिटेरियस ए* हेतु यह त्रिज्या लगभग १.२३ × १०⁷ किमी है, जो बुध ग्रह की कक्षा से भी छोटी है।',
    category: 'astrophysics',
    relatedTermIds: ['sagittarius-a', 'event-horizon'],
  },
  {
    id: 'event-horizon',
    term: 'Event Horizon',
    termHi: 'घटना क्षितिज (Event Horizon)',
    discipline: 'Relativistic Astrophysics',
    disciplineHi: 'आपेक्षिकीय खगोल-भौतिकी',
    aliases: ['event horizon', 'photon sphere', 'घटना क्षितिज', 'फोटॉन स्फीयर'],
    definition:
      'The mathematical boundary in spacetime surrounding a black hole beyond which matter and radiation cannot escape the gravitational pull to reach an outside observer.',
    definitionHi:
      'ब्लैक होल के चारों ओर दिक्-काल की वह अंतिम सीमा जिसके पार जाने के बाद कोई भी पदार्थ या प्रकाश कभी बाहर नहीं आ सकता।',
    keyMetricOrFormula: 'Photon Sphere Radius: R_ph = 1.5 R_s = (3 G M) / c²',
    keyMetricOrFormulaHi: 'फोटॉन स्फीयर त्रिज्या: R_ph = १.५ R_s',
    significance:
      'Acts as a cosmic one-way membrane where time dilates infinitely and quantum information conservation encounters the black hole information paradox.',
    significanceHi:
      'ब्रह्मांडीय एकतरफा द्वार जहाँ समय अनन्त रूप से धीमा हो जाता है और ब्लैक होल सूचना विरोधाभास जन्म लेता है।',
    category: 'astrophysics',
    relatedTermIds: ['sagittarius-a', 'schwarzschild-radius'],
  },
  {
    id: 'gravitational-redshift',
    term: 'Gravitational Redshift',
    termHi: 'गुरुत्वीय रेडशिफ्ट (Gravitational Redshift)',
    discipline: 'General Relativity & Observational Spectroscopy',
    disciplineHi: 'सामान्य आपेक्षिकता एवं स्पेक्ट्रोस्कोपी',
    aliases: [
      'gravitational redshift',
      'redshift',
      'गुरुत्वीय रेडशिफ्ट',
      'रेडशिफ्ट',
    ],
    definition:
      'The relativistic lengthening of electromagnetic wavelengths as photons climb outward against a strong gravitational potential well, losing energy to the spacetime curvature.',
    definitionHi:
      'प्रचंड गुरुत्वाकर्षण कूप से बाहर निकलते समय प्रकाश तरंगों की तरंगदैर्घ्य का लंबा हो जाना (लाल रंग की ओर झुकना), क्योंकि फोटॉन दिक्-काल की वक्रता से लड़ते हुए ऊर्जा खो देते हैं।',
    keyMetricOrFormula: 'z = (λ_obs - λ_emit) / λ_emit = (1 - 2GM/rc²)^(-1/2) - 1',
    keyMetricOrFormulaHi: 'z = (λ_प्रेक्षित - λ_उत्सर्जित) / λ_उत्सर्जित',
    significance:
      'Directly measured in May 2018 during star S2’s close passage around Sagittarius A*, validating Einstein’s equivalence principle in extreme gravity.',
    significanceHi:
      'मई २०१८ में सैजिटेरियस ए* के निकट S2 तारे के प्रकाश में प्रत्यक्ष मापा गया, जिसने चरम गुरुत्वाकर्षण में आइंस्टीन के सिद्धान्त की पुष्टि की।',
    category: 'astrophysics',
    relatedTermIds: ['sagittarius-a', 'schwarzschild-radius'],
  },
  {
    id: 'predictive-processing',
    term: 'Predictive Processing & Free Energy',
    termHi: 'प्रेडिक्टिव प्रोसेसिंग एवं मुक्त ऊर्जा',
    discipline: 'Theoretical Neuroscience & Cognitive Science',
    disciplineHi: 'सैद्धान्तिक तंत्रिका विज्ञान एवं संज्ञानिकी',
    aliases: [
      'predictive processing',
      'free energy principle',
      'prediction error',
      'प्रेडिक्टिव प्रोसेसिंग',
      'मुक्त ऊर्जा सिद्धान्त',
      'प्रेडिक्शन एरर',
    ],
    definition:
      'The neuroscience framework asserting that the brain is an active prediction machine that projects generative hypotheses of sensory reality and processes only residual prediction errors.',
    definitionHi:
      'तंत्रिका विज्ञान का नया ढाँचा जिसके अनुसार मस्तिष्क संवेदी संकेतों का निष्क्रिय रिसीवर नहीं, बल्कि एक सक्रिय पूर्वानुमान इंजन है जो केवल अनपेक्षित त्रुटियों को प्रोसेस करता है।',
    keyMetricOrFormula: 'Prediction Error: δ = y - g(r) | F ≤ -ln p(y)',
    keyMetricOrFormulaHi: 'प्रेडिक्शन एरर: δ = y - g(r) | F ≤ -ln p(y)',
    significance:
      'Karl Friston’s Free Energy Principle explains conscious perception, action, and psychiatric pathologies under a single thermodynamic law.',
    significanceHi:
      'कार्ल फ्रिस्टन का मुक्त ऊर्जा सिद्धान्त चेतना, क्रिया और मानसिक विकारों को एक सार्वभौमिक नियम के तहत समझाता है।',
    category: 'neuroscience',
    relatedTermIds: ['vmpfc', 'synaptic-engram'],
  },
];

/**
 * Fast lookup map for quick retrieval by term id or lowercased name/alias
 */
export const GLOSSARY_LOOKUP = new Map<string, GlossaryTerm>();

SCIENCE_GLOSSARY_TERMS.forEach((term) => {
  GLOSSARY_LOOKUP.set(term.id, term);
  GLOSSARY_LOOKUP.set(term.term.toLowerCase(), term);
  GLOSSARY_LOOKUP.set(term.termHi.toLowerCase(), term);
  term.aliases.forEach((alias) => {
    GLOSSARY_LOOKUP.set(alias.toLowerCase(), term);
  });
});

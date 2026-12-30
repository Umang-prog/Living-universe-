import type {PadachedaAnalysis, PadachedaToken, SacredVerse} from '../types/universe';
import {lookupCuratedPadas} from '../data/padaMeanings';
import {stripVedicAccents} from './padaParser';

interface EtymologyEntry {
  stem: string;
  meaningHi: string;
  meaningEn: string;
  etymologyHi: string;
  etymologyEn: string;
  exactOnly?: boolean;
}

/**
 * Scholarly Vedic & Classical Sanskrit etymological (Nirukta / Dhātupāṭha) lexicon
 * for Padacheda word-by-word root and grammatical analysis.
 */
const ETYMOLOGY_LEXICON: ReadonlyArray<EtymologyEntry> = [
  {
    stem: 'अग्नि',
    meaningHi: 'अग्निदेव (यज्ञ-अग्नि / दिव्य तेज)',
    meaningEn: 'Agni (sacred fire / divine radiance)',
    etymologyHi: '√अग् / अङ्ग् (अग्रणी गति व प्रकाश)',
    etymologyEn: '√ag/aṅg (leading forward, luminous force)',
  },
  {
    stem: 'अग्ने',
    meaningHi: 'हे अग्निदेव',
    meaningEn: 'O Agni',
    etymologyHi: 'अग्नि · संबोधन एकवचन',
    etymologyEn: 'agni · vocative sg.',
  },
  {
    stem: 'ईळे',
    meaningHi: 'मैं स्तुति / अर्चना करता हूँ',
    meaningEn: 'I praise / extol',
    etymologyHi: '√ईड् (स्तुति करना) · लट् उत्तम एकवचन',
    etymologyEn: '√īḍ (to praise) · pres. 1st sg.',
  },
  {
    stem: 'पुरोहित',
    meaningHi: 'यज्ञ के अग्रणी पुरोहित',
    meaningEn: 'foremost officiating priest',
    etymologyHi: 'पुरः (आगे) + √धा (स्थापित) · समास',
    etymologyEn: 'puraḥ (in front) + √dhā (placed) · compound',
  },
  {
    stem: 'पुरःहित',
    meaningHi: 'यज्ञ के अग्रणी पुरोहित',
    meaningEn: 'foremost officiating priest',
    etymologyHi: 'पुरः (आगे) + √धा (स्थापित) · समास',
    etymologyEn: 'puraḥ (in front) + √dhā (placed) · compound',
  },
  {
    stem: 'पुरः',
    meaningHi: 'आगे / सम्मुख',
    meaningEn: 'in front / foremost',
    etymologyHi: 'अव्यय (अग्रस्थान वाचक)',
    etymologyEn: 'indeclinable (ahead, before)',
    exactOnly: true,
  },
  {
    stem: 'यज्ञ',
    meaningHi: 'यज्ञ (देवपूजन / श्रेष्ठ लोककर्म)',
    meaningEn: 'Yajña (sacred offering / cosmic rite)',
    etymologyHi: '√यज् (देवपूजा, संगतिकरण, दान)',
    etymologyEn: '√yaj (to worship, offer, unite)',
  },
  {
    stem: 'देव',
    meaningHi: 'प्रकाशमान देव (दिव्य शक्ति)',
    meaningEn: 'Deva (radiant / luminous deity)',
    etymologyHi: '√दिव् (दीप्त होना / प्रकाश देना)',
    etymologyEn: '√div (to shine, bestow light)',
  },
  {
    stem: 'ऋत्विज',
    meaningHi: 'ऋतु-अनुकूल यज्ञकर्ता ऋत्विक्',
    meaningEn: 'priest officiating in due season',
    etymologyHi: 'ऋतु (उचित काल) + √यज् (यजन करना)',
    etymologyEn: 'ṛtu (season) + √yaj (sacrificer)',
  },
  {
    stem: 'होता',
    meaningHi: 'देवों के आह्वाता (होता ऋत्विक्)',
    meaningEn: 'Hotṛ (invoking / pouring priest)',
    etymologyHi: '√हु / √ह्वे (आहुति देना / आह्वान करना)',
    etymologyEn: '√hu / √hve (to offer / invoke)',
  },
  {
    stem: 'रत्नधातम',
    meaningHi: 'सर्वश्रेष्ठ रत्नों के धारक व प्रदाता',
    meaningEn: 'supreme bearer & bestower of treasures',
    etymologyHi: 'रत्न (निधि) + √धा (धारण) + तमप् (अतिशय)',
    etymologyEn: 'ratna (treasure) + √dhā (holder) + -tama (superlative)',
  },
  {
    stem: 'रत्न',
    meaningHi: 'रत्न / रमणीय ऐश्वर्य',
    meaningEn: 'treasure / delight-giving wealth',
    etymologyHi: '√रम् (आनन्द देना)',
    etymologyEn: '√ram (to delight)',
  },
  {
    stem: 'सविता',
    meaningHi: 'प्रेरक सूर्यदेव (सविता)',
    meaningEn: 'Savitṛ (impelling solar deity)',
    etymologyHi: '√सू (प्रेरणा व सृजन करना)',
    etymologyEn: '√sū (to impel, vivify)',
  },
  {
    stem: 'सवितु',
    meaningHi: 'सविता देव के',
    meaningEn: 'of Savitṛ',
    etymologyHi: 'सविता (√सू) · षष्ठी एकवचन',
    etymologyEn: 'savitṛ (√sū) · genitive sg.',
  },
  {
    stem: 'वरेण्य',
    meaningHi: 'सर्वश्रेष्ठ वरण करने योग्य',
    meaningEn: 'most adorable / worthy of choice',
    etymologyHi: '√वृ (वरण करना) + एण्य प्रत्यय',
    etymologyEn: '√vṛ (to choose) · gerundive',
  },
  {
    stem: 'भर्ग',
    meaningHi: 'पाप-दहक दिव्य तेज',
    meaningEn: 'effulgent light that consumes darkness',
    etymologyHi: '√भ्रस्ज् / √भृज् (परिपक्व / प्रकाशित करना)',
    etymologyEn: '√bhraj / √bhrasj (radiance, purifying heat)',
  },
  {
    stem: 'धीमहि',
    meaningHi: 'हम ध्यान / धारण करते हैं',
    meaningEn: 'we meditate upon / hold within',
    etymologyHi: '√ध्यै / √धा (चिन्तन व धारण) · उत्तम बहुवचन',
    etymologyEn: '√dhyai / √dhā (to contemplate) · 1st pl.',
  },
  {
    stem: 'धिय',
    meaningHi: 'हमारी बुद्धियाँ / प्रज्ञाएँ',
    meaningEn: 'intellects / contemplative insights',
    etymologyHi: 'धी (√ध्यै) · प्रथमा/द्वितीया बहुवचन',
    etymologyEn: 'dhī (√dhyai) · pl. (thoughts/intellect)',
  },
  {
    stem: 'प्रचोदयात्',
    meaningHi: 'सन्मार्ग की ओर प्रेरित करें',
    meaningEn: 'may impel / illuminate onward',
    etymologyHi: 'प्र + √चुद् (प्रेरित करना) · विधिलिङ्',
    etymologyEn: 'pra + √cud (to impel) · optative',
  },
  {
    stem: 'इषे',
    meaningHi: 'अन्न-रस की प्राप्ति हेतु',
    meaningEn: 'for nourishment / sustenance',
    etymologyHi: 'इष् (√इष् — अन्न/इच्छा) · चतुर्थी एकवचन',
    etymologyEn: 'iṣ (food/vital sap) · dative sg.',
  },
  {
    stem: 'ऊर्जे',
    meaningHi: 'प्राण-बल व ऊर्जा हेतु',
    meaningEn: 'for vital energy & vigor',
    etymologyHi: 'ऊर्ज् (√ऊर्ज् — बल/शक्ति) · चतुर्थी एकवचन',
    etymologyEn: 'ūrj (strength/vigor) · dative sg.',
  },
  {
    stem: 'वायु',
    meaningHi: 'वायु / प्राण-प्रवाह',
    meaningEn: 'Vāyu (wind / vital breath)',
    etymologyHi: '√वा (गति व गन्धन करना)',
    etymologyEn: '√vā (to blow, move)',
  },
  {
    stem: 'वायव',
    meaningHi: 'वायु के समान गतिशील शक्तियाँ',
    meaningEn: 'wind-like vital powers',
    etymologyHi: 'वायु (√वा) · बहुवचन',
    etymologyEn: 'vāyu (√vā) · plural',
  },
  {
    stem: 'प्रार्पयतु',
    meaningHi: 'प्रवृत्त / प्रेरित करें',
    meaningEn: 'may impel / direct forward',
    etymologyHi: 'प्र + √ऋ (प्रेरणार्थक) · लोट् प्रथम एकवचन',
    etymologyEn: 'pra + √ṛ (causative) · imperative 3rd sg.',
  },
  {
    stem: 'श्रेष्ठ',
    meaningHi: 'सर्वश्रेष्ठ / प्रशस्यतम',
    meaningEn: 'most excellent / supreme',
    etymologyHi: 'प्रशस्य + इष्ठन् (अतिशयार्थक)',
    etymologyEn: 'superlative of praiseworthy',
  },
  {
    stem: 'कर्म',
    meaningHi: 'कर्म / यज्ञीय कर्तव्य',
    meaningEn: 'action / sacred duty',
    etymologyHi: '√कृ (करना) + मन् प्रत्यय',
    etymologyEn: '√kṛ (to do, perform) + -man',
  },
  {
    stem: 'इन्द्र',
    meaningHi: 'इन्द्र (परम ऐश्वर्यवान् देव)',
    meaningEn: 'Indra (sovereign cosmic power)',
    etymologyHi: '√इदि (परमैश्वर्य) · वैदिक संज्ञा',
    etymologyEn: '√idi (supreme sovereignty)',
  },
  {
    stem: 'सोम',
    meaningHi: 'सोम (अमृत-रस / आह्लादक तत्त्व)',
    meaningEn: 'Soma (sacred elixir / delight)',
    etymologyHi: '√सु (अभिषव / रस-निष्कासन करना)',
    etymologyEn: '√su (to press out sacred sap)',
  },
  {
    stem: 'विष्णु',
    meaningHi: 'सर्वव्यापक विष्णु',
    meaningEn: 'all-pervading Viṣṇu',
    etymologyHi: '√विष् (व्याप्त होना) + नु प्रत्यय',
    etymologyEn: '√viṣ (to pervade all space)',
  },
  {
    stem: 'विष्णो',
    meaningHi: 'हे सर्वव्यापक विष्णु',
    meaningEn: 'O all-pervading Viṣṇu',
    etymologyHi: 'विष्णु (√विष्) · संबोधन एकवचन',
    etymologyEn: 'viṣṇu (√viṣ) · vocative sg.',
  },
  {
    stem: 'रुद्र',
    meaningHi: 'रुद्र (दुःख-विद्रावक तेजस्वी देव)',
    meaningEn: 'Rudra (fierce dispeller of sorrow)',
    etymologyHi: '√रुद् (रुलाना / दुःख दूर करना)',
    etymologyEn: '√rud (roarer / dispeller of affliction)',
  },
  {
    stem: 'शिवसङ्कल्प',
    meaningHi: 'कल्याणकारी संकल्प से युक्त',
    meaningEn: 'of auspicious, benevolent resolve',
    etymologyHi: 'शिव (मंगल) + सम् + √कॢप् (संकल्प)',
    etymologyEn: 'śiva (auspicious) + saṅkalpa (resolve)',
  },
  {
    stem: 'शिव',
    meaningHi: 'कल्याणकारी / परम मंगलमय शिव',
    meaningEn: 'auspicious / benevolent Śiva',
    etymologyHi: '√शी (विश्राम व मंगल का आधार)',
    etymologyEn: '√śī (resting place of auspiciousness)',
  },
  {
    stem: 'शम्भव',
    meaningHi: 'शान्ति-सुख के उद्गम',
    meaningEn: 'source of spiritual peace',
    etymologyHi: 'शम् (कल्याण) + √भू (उद्भव होना)',
    etymologyEn: 'śam (peace) + √bhū (arising from)',
  },
  {
    stem: 'शङ्कर',
    meaningHi: 'कल्याण करने वाले',
    meaningEn: 'maker of welfare',
    etymologyHi: 'शम् (कल्याण) + √कृ (करना)',
    etymologyEn: 'śam (welfare) + √kṛ (maker)',
  },
  {
    stem: 'वरुण',
    meaningHi: 'वरुण (ऋत के नियामक देव)',
    meaningEn: 'Varuṇa (keeper of cosmic law)',
    etymologyHi: '√वृ (आवरण / नियमन करना)',
    etymologyEn: '√vṛ (to encompass, govern)',
  },
  {
    stem: 'मित्र',
    meaningHi: 'मित्र (सुहृद् / सखा सूर्यदेव)',
    meaningEn: 'Mitra (friendly solar principle)',
    etymologyHi: '√मिद् (स्नेह / मैत्री करना)',
    etymologyEn: '√mid (to be friendly, bind in amity)',
  },
  {
    stem: 'सूर्य',
    meaningHi: 'सूर्यदेव (जगत्-प्रवर्तक)',
    meaningEn: 'Sūrya (the Sun, cosmic mover)',
    etymologyHi: '√सृ / √सू (गति व प्रेरणा देना)',
    etymologyEn: '√sṛ / √sū (to move, impel)',
  },
  {
    stem: 'आदित्य',
    meaningHi: 'आदित्य (अदिति-पुत्र सूर्य)',
    meaningEn: 'Āditya (solar sovereign of infinity)',
    etymologyHi: 'अदिति (अखण्डता) + यत् प्रत्यय',
    etymologyEn: 'aditi (boundless) + patronymic',
  },
  {
    stem: 'पवित्र',
    meaningHi: 'पवित्र करने वाला शोधक साधन',
    meaningEn: 'purifier / cleansing instrument',
    etymologyHi: '√पू (पवित्र करना) + इत्र प्रत्यय',
    etymologyEn: '√pū (to purify) + -itra (instrument)',
  },
  {
    stem: 'पुनातु',
    meaningHi: 'पवित्र करें',
    meaningEn: 'may purify',
    etymologyHi: '√पू (शुद्ध करना) · लोट् प्रथम एकवचन',
    etymologyEn: '√pū (to cleanse) · imperative 3rd sg.',
  },
  {
    stem: 'व्रतपते',
    meaningHi: 'हे व्रतों के अधिपति',
    meaningEn: 'O Lord of Vows',
    etymologyHi: 'व्रत + पति (√पा — रक्षक) · संबोधन',
    etymologyEn: 'vrata (vow) + pati (lord) · vocative',
  },
  {
    stem: 'व्रत',
    meaningHi: 'व्रत / संकल्पित अनुशासन',
    meaningEn: 'sacred vow / disciplined observance',
    etymologyHi: '√वृ (वरण करना) + त प्रत्यय',
    etymologyEn: '√vṛ (chosen observance)',
  },
  {
    stem: 'सत्य',
    meaningHi: 'सत्य (शाश्वत अविनाशी यथार्थ)',
    meaningEn: 'Satya (immutable Truth)',
    etymologyHi: 'सत् (√अस् — होना) + यत् प्रत्यय',
    etymologyEn: 'sat (√as — being) + -ya',
  },
  {
    stem: 'अनृत',
    meaningHi: 'असत्य / ऋत-विपरीत अवस्था',
    meaningEn: 'untruth / deviation from cosmic order',
    etymologyHi: 'अन् (निषेध) + ऋत (√ऋ)',
    etymologyEn: 'an- (negation) + ṛta (cosmic order)',
  },
  {
    stem: 'ऋत',
    meaningHi: 'ऋत (शाश्वत ब्रह्माण्ड-नियम)',
    meaningEn: 'Ṛta (universal cosmic order)',
    etymologyHi: '√ऋ (गति / यथार्थ व्यवस्था)',
    etymologyEn: '√ṛ (dynamic cosmic harmony)',
  },
  {
    stem: 'उपैमि',
    meaningHi: 'मैं समीप जाता / प्राप्त होता हूँ',
    meaningEn: 'I approach / enter into',
    etymologyHi: 'उप + √इ (जाना) · लट् उत्तम एकवचन',
    etymologyEn: 'upa + √i (to go toward) · 1st sg.',
  },
  {
    stem: 'धर्म',
    meaningHi: 'धर्म (धारक नियम / कर्तव्य)',
    meaningEn: 'Dharma (sustaining law / duty)',
    etymologyHi: '√धृ (धारण करना) + मन् प्रत्यय',
    etymologyEn: '√dhṛ (to uphold, sustain)',
  },
  {
    stem: 'ब्रह्म',
    meaningHi: 'परब्रह्म / अनन्त वेदतत्त्व',
    meaningEn: 'Brahman (the Infinite / sacred Word)',
    etymologyHi: '√बृह् (विस्तार व वृद्धि होना)',
    etymologyEn: '√bṛh (to expand, grow vast)',
  },
  {
    stem: 'आत्म',
    meaningHi: 'आत्मा (अन्तर्यामी चेतन तत्त्व)',
    meaningEn: 'Ātman (inner Self / consciousness)',
    etymologyHi: '√अत् (सतत व्याप्ति) / √अन् (प्राण)',
    etymologyEn: '√at (pervading) / √an (breathing)',
  },
  {
    stem: 'पुरुष',
    meaningHi: 'विराट् पुरुष (चेतन अधिष्ठाता)',
    meaningEn: 'Puruṣa (Cosmic Consciousness / Being)',
    etymologyHi: 'पुरि (शरीर/ब्रह्माण्ड में) + √शी (स्थित)',
    etymologyEn: 'puri (in the citadel) + √śī (indwelling)',
  },
  {
    stem: 'प्रजापति',
    meaningHi: 'प्रजापति (समस्त सृष्टि के पालक)',
    meaningEn: 'Prajāpati (Lord of all creatures)',
    etymologyHi: 'प्रजा (प्र + √जन्) + पति (पालक)',
    etymologyEn: 'prajā (progeny) + pati (lord)',
  },
  {
    stem: 'प्रजा',
    meaningHi: 'प्रजा / सन्तति / प्राणी',
    meaningEn: 'offspring / living beings',
    etymologyHi: 'प्र + √जन् (उत्पन्न होना)',
    etymologyEn: 'pra + √jan (to be born)',
  },
  {
    stem: 'प्राण',
    meaningHi: 'प्राण (जीवनी शक्ति)',
    meaningEn: 'Prāṇa (vital breath / life-force)',
    etymologyHi: 'प्र + √अन् (श्वसन / जीवित रहना)',
    etymologyEn: 'pra + √an (to breathe forth)',
  },
  {
    stem: 'मनः',
    meaningHi: 'मन (संकल्प-विकल्प चेतना)',
    meaningEn: 'mind (faculty of thought & resolve)',
    etymologyHi: '√मन् (मनन / चिन्तन करना)',
    etymologyEn: '√man (to think, reflect)',
  },
  {
    stem: 'मनस',
    meaningHi: 'मन से / मन का',
    meaningEn: 'of / by the mind',
    etymologyHi: 'मनस् (√मन्) · विभक्ति रूप',
    etymologyEn: 'manas (√man) · inflected',
  },
  {
    stem: 'शान्ति',
    meaningHi: 'शान्ति (परम प्रशमन व सामञ्जस्य)',
    meaningEn: 'Śānti (deep peace & stillness)',
    etymologyHi: '√शम् (शान्त होना) + क्तिन् प्रत्यय',
    etymologyEn: '√śam (to calm, pacify) + -ti',
  },
  {
    stem: 'द्यौ',
    meaningHi: 'द्युलोक (प्रकाशमय आकाश)',
    meaningEn: 'heaven / luminous sky',
    etymologyHi: '√दिव् (दीप्त होना) · प्रथमा एकवचन',
    etymologyEn: '√div (shining sky) · nom. sg.',
  },
  {
    stem: 'अन्तरिक्ष',
    meaningHi: 'अन्तरिक्ष (आकाश-मध्यलोक)',
    meaningEn: 'mid-space / atmospheric expanse',
    etymologyHi: 'अन्तरा (मध्य) + √ईक्ष् (दृष्टिगोचर)',
    etymologyEn: 'antarā (between) + √īkṣ (visible space)',
  },
  {
    stem: 'पृथिवी',
    meaningHi: 'पृथ्वी (विस्तृत धरा)',
    meaningEn: 'Pṛthivī (the broad Earth)',
    etymologyHi: '√प्रथ् (विस्तृत होना)',
    etymologyEn: '√prath (the wide, expansive one)',
  },
  {
    stem: 'भूमि',
    meaningHi: 'भूमि (समस्त जीवों का आधार)',
    meaningEn: 'Bhūmi (Mother Earth)',
    etymologyHi: '√भू (होना / धारण करना)',
    etymologyEn: '√bhū (ground of being)',
  },
  {
    stem: 'आपः',
    meaningHi: 'जल-तत्त्व (जीवनदायी जलराशि)',
    meaningEn: 'the sacred waters',
    etymologyHi: '√आप् (व्याप्त होना) · बहुवचन',
    etymologyEn: '√āp (all-pervading waters) · pl.',
  },
  {
    stem: 'ओषधय',
    meaningHi: 'औषधियाँ / आरोग्यदायी वनस्पति',
    meaningEn: 'healing herbs & plants',
    etymologyHi: 'ओष (तेज/ताप) + √धा (धारण करने वाली)',
    etymologyEn: 'oṣa (vital heat) + √dhā (bearing)',
  },
  {
    stem: 'वनस्पत',
    meaningHi: 'वनस्पतियाँ / महावृक्ष',
    meaningEn: 'forests & great trees',
    etymologyHi: 'वन + पति (वन के स्वामी वृक्ष)',
    etymologyEn: 'vana (forest) + pati (lords of the forest)',
  },
  {
    stem: 'ज्योति',
    meaningHi: 'दिव्य ज्योति (चेतन प्रकाश)',
    meaningEn: 'radiant light / inner illumination',
    etymologyHi: '√द्युत् (प्रकाशित होना)',
    etymologyEn: '√dyut (to shine, illuminate)',
  },
  {
    stem: 'तेज',
    meaningHi: 'तेज / ओजस्विता',
    meaningEn: 'splendor / spiritual vigor',
    etymologyHi: '√तिज् (तीक्ष्ण व दीप्त होना)',
    etymologyEn: '√tij (sharp brilliance, vigor)',
  },
  {
    stem: 'अमृत',
    meaningHi: 'अमृत / अमरत्व',
    meaningEn: 'immortality / nectar of life',
    etymologyHi: 'अ (नहीं) + √मृ (मृत्यु) + क्त',
    etymologyEn: 'a- (not) + √mṛ (dying) · deathless',
  },
  {
    stem: 'पूर्ण',
    meaningHi: 'परिपूर्ण / अनन्त अखण्डता',
    meaningEn: 'infinite wholeness / fullness',
    etymologyHi: '√पॄ (भरना / पूर्ण करना) + क्त',
    etymologyEn: '√pṝ (to fill completely) · p.p.',
  },
  {
    stem: 'ईशा',
    meaningHi: 'ईश्वर (सर्वनियन्ता) द्वारा',
    meaningEn: 'by the Supreme Lord',
    etymologyHi: 'ईश् (√ईश् — शासन करना) · तृतीया एकवचन',
    etymologyEn: 'īś (√īś — to rule) · instrumental sg.',
  },
  {
    stem: 'वास्य',
    meaningHi: 'व्याप्त / आच्छादित करने योग्य',
    meaningEn: 'enveloped / indwelt',
    etymologyHi: '√वस् (निवास / आच्छादन करना) + ण्यत्',
    etymologyEn: '√vas (to dwell in / clothe)',
  },
  {
    stem: 'जगत्या',
    meaningHi: 'गतिशील ब्रह्माण्ड में',
    meaningEn: 'in the ever-moving universe',
    etymologyHi: 'जगती (√गम् — सतत गतिशील) · सप्तमी',
    etymologyEn: 'jagatī (√gam — moving) · locative sg.',
  },
  {
    stem: 'जगत्',
    meaningHi: 'जगत् (परिवर्तनशील सृष्टि)',
    meaningEn: 'the moving world / cosmos',
    etymologyHi: '√गम् (गमनशील होना)',
    etymologyEn: '√gam (that which continuously moves)',
  },
  {
    stem: 'त्यक्तेन',
    meaningHi: 'त्यागभाव (अनासक्ति) से',
    meaningEn: 'through renunciation / non-attachment',
    etymologyHi: '√त्यज् (त्याग करना) + क्त · तृतीया',
    etymologyEn: '√tyaj (to let go) · instrumental sg.',
  },
  {
    stem: 'भुञ्जीथा',
    meaningHi: 'उपभोग / पालन करो',
    meaningEn: 'enjoy / nourish thyself',
    etymologyHi: '√भुज् (भोग / रक्षा करना) · विधिलिङ्',
    etymologyEn: '√bhuj (to enjoy/sustain) · optative 2nd sg.',
  },
  {
    stem: 'गृध',
    meaningHi: 'लोभ / लालच करो',
    meaningEn: 'covet / crave greedily',
    etymologyHi: '√गृध् (अभिलाषा/लोभ करना)',
    etymologyEn: '√gṛdh (to covet)',
  },
  {
    stem: 'धन',
    meaningHi: 'धन / सम्पत्ति',
    meaningEn: 'wealth / possession',
    etymologyHi: '√धन् (धान्य/समृद्धि उत्पन्न करना)',
    etymologyEn: '√dhan (to yield wealth)',
  },
  {
    stem: 'अधिकार',
    meaningHi: 'अधिकार / कर्तव्य-क्षेत्र',
    meaningEn: 'right / sphere of responsibility',
    etymologyHi: 'अधि + √कृ (करना)',
    etymologyEn: 'adhi + √kṛ (entitlement / duty)',
  },
  {
    stem: 'फलेषु',
    meaningHi: 'फलों (परिणामों) में',
    meaningEn: 'in the fruits / outcomes',
    etymologyHi: 'फल (√फल्) · सप्तमी बहुवचन',
    etymologyEn: 'phala (√phal) · locative pl.',
  },
  {
    stem: 'कदाचन',
    meaningHi: 'कभी भी',
    meaningEn: 'at any time / ever',
    etymologyHi: 'कदा + चन · कालवाचक अव्यय',
    etymologyEn: 'kadā + cana · temporal indeclinable',
  },
  {
    stem: 'सङ्ग',
    meaningHi: 'आसक्ति / लगाव',
    meaningEn: 'attachment / clinging',
    etymologyHi: '√सञ्ज् (संलग्न होना)',
    etymologyEn: '√sañj (to cling, adhere)',
  },
  {
    stem: 'अकर्मणि',
    meaningHi: 'अकर्म (कर्तव्य-त्याग) में',
    meaningEn: 'in inaction',
    etymologyHi: 'अ (निषेध) + कर्मन् · सप्तमी एकवचन',
    etymologyEn: 'a- + karman · locative sg.',
  },
  {
    stem: 'सुपथा',
    meaningHi: 'सन्मार्ग (श्रेष्ठ पथ) से',
    meaningEn: 'along the righteous path',
    etymologyHi: 'सु (श्रेष्ठ) + पथिन् (मार्ग) · तृतीया',
    etymologyEn: 'su- (good) + pathin (path) · instr. sg.',
  },
  {
    stem: 'राये',
    meaningHi: 'कल्याण व आध्यात्मिक ऐश्वर्य हेतु',
    meaningEn: 'unto felicity / spiritual wealth',
    etymologyHi: 'रै (धन/ऐश्वर्य) · चतुर्थी एकवचन',
    etymologyEn: 'rai (wealth/felicity) · dative sg.',
  },
  {
    stem: 'नय',
    meaningHi: 'ले चलिए / मार्गदर्शन कीजिए',
    meaningEn: 'lead / guide onward',
    etymologyHi: '√नी (ले जाना) · लोट् मध्यम एकवचन',
    etymologyEn: '√nī (to lead) · imperative 2nd sg.',
  },
  {
    stem: 'वयुनानि',
    meaningHi: 'समस्त कर्म व ज्ञान-मार्ग',
    meaningEn: 'all deeds, ways & knowledge',
    etymologyHi: 'वयुन (√वी — गति/ज्ञान) · बहुवचन',
    etymologyEn: 'vayuna (path/deed) · neuter pl.',
  },
  {
    stem: 'विद्वान्',
    meaningHi: 'सर्वज्ञ / तत्त्वज्ञानी',
    meaningEn: 'all-knowing / wise seer',
    etymologyHi: '√विद् (जानना) + वसु प्रत्यय',
    etymologyEn: '√vid (to know) · perf. participle',
  },
  {
    stem: 'युयोधि',
    meaningHi: 'दूर हटाइए / पृथक् कीजिए',
    meaningEn: 'ward off / separate from us',
    etymologyHi: '√यु (पृथक् करना) · वैदिक लोट्',
    etymologyEn: '√yu (to ward off) · Vedic imperative',
  },
  {
    stem: 'विधेम',
    meaningHi: 'हम अर्पित / सम्पादित करें',
    meaningEn: 'may we offer / render',
    etymologyHi: 'वि + √धा (रचना/अर्पण) · विधिलिङ् उत्तम बहुवचन',
    etymologyEn: 'vi + √dhā (to offer) · optative 1st pl.',
  },
  {
    stem: 'नमः',
    meaningHi: 'नमस्कार / अनन्य समर्पण',
    meaningEn: 'salutation / reverent surrender',
    etymologyHi: '√नम् (झुकना / प्रणाम करना)',
    etymologyEn: '√nam (to bow, pay homage)',
  },
  {
    stem: 'रयि',
    meaningHi: 'धन / दिव्य समृद्धि',
    meaningEn: 'wealth / radiant prosperity',
    etymologyHi: '√रा (दान/प्रदान करना)',
    etymologyEn: '√rā (to bestow wealth)',
  },
  {
    stem: 'पोष',
    meaningHi: 'पोषण / निरन्तर वृद्धि',
    meaningEn: 'nourishment / steady growth',
    etymologyHi: '√पुष् (पुष्ट होना)',
    etymologyEn: '√puṣ (to thrive, nourish)',
  },
  {
    stem: 'दिवे',
    meaningHi: 'प्रतिदिन / दिवस-प्रतिदिवस',
    meaningEn: 'day by day',
    etymologyHi: 'दिव् (दिन/प्रकाश) · सप्तमी',
    etymologyEn: 'div (day/light) · locative',
  },
  {
    stem: 'यशस',
    meaningHi: 'यशस्वी / कीर्तियुक्त',
    meaningEn: 'glorious / renowned',
    etymologyHi: 'यशस् (कीर्ति)',
    etymologyEn: 'yaśas (fame, glory)',
  },
  {
    stem: 'वीरवत्',
    meaningHi: 'वीर सामर्थ्य व सन्तति से युक्त',
    meaningEn: 'rich in heroic strength',
    etymologyHi: 'वीर + मतुप् (युक्तार्थक)',
    etymologyEn: 'vīra (hero) + -vat (possessing)',
  },
  {
    stem: 'हव्य',
    meaningHi: 'हव्य (देवों को अर्पित आहुति)',
    meaningEn: 'sacred oblation',
    etymologyHi: '√हु (आहुति देना) + यत्',
    etymologyEn: '√hu (to offer in fire) · gerundive',
  },
  {
    stem: 'बर्हिषि',
    meaningHi: 'पवित्र कुश-आसन पर',
    meaningEn: 'upon the sacred strewn grass',
    etymologyHi: 'बर्हिस् (कुश) · सप्तमी एकवचन',
    etymologyEn: 'barhis (sacred grass) · locative sg.',
  },
  {
    stem: 'माता',
    meaningHi: 'माता / जननी',
    meaningEn: 'Mother',
    etymologyHi: '√मा (निर्माण व मापन करने वाली)',
    etymologyEn: '√mā (she who forms & nurtures)',
  },
  {
    stem: 'पिता',
    meaningHi: 'पिता / रक्षक',
    meaningEn: 'Father / protector',
    etymologyHi: '√पा (रक्षा व पालन करना)',
    etymologyEn: '√pā (he who protects & sustains)',
  },
  {
    stem: 'पुत्र',
    meaningHi: 'पुत्र / सन्तति',
    meaningEn: 'son / child',
    etymologyHi: 'पुत् + √त्रै (रक्षा करने वाला)',
    etymologyEn: 'put + √trai (deliverer / child)',
  },
  {
    stem: 'पर्जन्य',
    meaningHi: 'पर्जन्य (वर्षाकारी मेघदेव)',
    meaningEn: 'Parjanya (rain-bearing cloud)',
    etymologyHi: 'परि + √जन् / √पृच् (सिञ्चनकर्ता)',
    etymologyEn: 'rain-giver / cosmic nourisher',
  },
  {
    stem: 'योग',
    meaningHi: 'योग (समत्व व संयोग)',
    meaningEn: 'Yoga (union / equanimity)',
    etymologyHi: '√युज् (जोड़ना / समाहित करना)',
    etymologyEn: '√yuj (to yoke, unite)',
  },
  {
    stem: 'ज्ञान',
    meaningHi: 'ज्ञान (यथार्थ बोध)',
    meaningEn: 'knowledge / realization',
    etymologyHi: '√ज्ञा (जानना) + ल्युट्',
    etymologyEn: '√jñā (to know) · verbal noun',
  },
  {
    stem: 'विद्या',
    meaningHi: 'विद्या (आत्मज्ञान / परा-प्रज्ञा)',
    meaningEn: 'Vidyā (liberating wisdom)',
    etymologyHi: '√विद् (जानना/पाना)',
    etymologyEn: '√vid (to know, attain)',
  },
  {
    stem: 'तप',
    meaningHi: 'तपस्या (संयम व सृजन-ऊष्मा)',
    meaningEn: 'Tapas (austerity / creative heat)',
    etymologyHi: '√तप् (तपना / प्रदीप्त होना)',
    etymologyEn: '√tap (to glow, refine through heat)',
  },
  {
    stem: 'श्रद्धा',
    meaningHi: 'श्रद्धा (सत्य-निष्ठा)',
    meaningEn: 'Śraddhā (steadfast trust in Truth)',
    etymologyHi: 'श्रत् (सत्य) + √धा (धारण करना)',
    etymologyEn: 'śrat (truth) + √dhā (to hold fast)',
  },
  {
    stem: 'रक्ष',
    meaningHi: 'रक्षा करो / निवारण करो',
    meaningEn: 'protect / guard',
    etymologyHi: '√रक्ष् (रक्षा करना)',
    etymologyEn: '√rakṣ (to guard, protect)',
  },
  {
    stem: 'पाहि',
    meaningHi: 'रक्षा कीजिए',
    meaningEn: 'protect / preserve',
    etymologyHi: '√पा (रक्षा करना) · लोट् मध्यम एकवचन',
    etymologyEn: '√pā (to guard) · imperative 2nd sg.',
  },
  {
    stem: 'स्वाहा',
    meaningHi: 'सुहुत समर्पण (स्वाहा)',
    meaningEn: 'sacred oblation call (Svāhā)',
    etymologyHi: 'सु + आ + √हु (भली-भाँति समर्पित)',
    etymologyEn: 'su + ā + √hu (well-offered)',
  },
  {
    stem: 'प्रत्युष्ट',
    meaningHi: 'दग्ध / भस्म किया गया',
    meaningEn: 'scorched / burnt back',
    etymologyHi: 'प्रति + √उष् (दहन करना) + क्त',
    etymologyEn: 'prati + √uṣ (to burn back) · p.p.',
  },
  {
    stem: 'निष्टप्त',
    meaningHi: 'पूर्णतः संतप्त / निर्मूल',
    meaningEn: 'seared / utterly consumed',
    etymologyHi: 'निस् + √तप् (तपाना) + क्त',
    etymologyEn: 'nis + √tap (to heat through) · p.p.',
  },
  {
    stem: 'अराति',
    meaningHi: 'द्वेषी / विघ्नकारी शक्ति',
    meaningEn: 'hostile / obstructing force',
    etymologyHi: 'अ (नहीं) + √रा (दान) — अनुदार/शत्रु',
    etymologyEn: 'a- (not) + √rā (giving) · adversary',
  },
  {
    stem: 'विश्वे',
    meaningHi: 'समस्त / सर्वव्यापी',
    meaningEn: 'all / universal',
    etymologyHi: 'विश्व (√विश् — सर्वत्र प्रविष्ट)',
    etymologyEn: 'viśva (√viś — all-entering)',
  },
  {
    stem: 'सर्व',
    meaningHi: 'सम्पूर्ण / सब कुछ',
    meaningEn: 'all / entire',
    etymologyHi: 'सर्वनाम (समग्रता वाचक)',
    etymologyEn: 'pronominal adj. (all, whole)',
  },
  {
    stem: 'ऋषि',
    meaningHi: 'ऋषि (मन्त्रद्रष्टा ज्ञानी)',
    meaningEn: 'Ṛṣi (seer of Vedic mantras)',
    etymologyHi: '√ऋष् (ज्ञान/दर्शन को प्राप्त होना)',
    etymologyEn: '√ṛṣ (seer of truth)',
  },
  {
    stem: 'वाक्',
    meaningHi: 'वाणी / शब्द-शक्ति',
    meaningEn: 'Vāk (sacred speech / Word)',
    etymologyHi: '√वच् (बोलना / अभिव्यक्त करना)',
    etymologyEn: '√vac (to speak, express)',
  },
  {
    stem: 'हृदय',
    meaningHi: 'हृदय (अन्तश्चेतना का केन्द्र)',
    meaningEn: 'heart (seat of consciousness)',
    etymologyHi: 'हृ + दा + इ (ग्रहण, दान व गति)',
    etymologyEn: 'hṛ + dā + i (receiving, giving, circulating)',
  },
  {
    stem: 'चक्षु',
    meaningHi: 'नेत्र / दृष्टि-शक्ति',
    meaningEn: 'eye / faculty of sight',
    etymologyHi: '√चक्ष् (देखना / प्रकाशित करना)',
    etymologyEn: '√cakṣ (to see, perceive)',
  },
  {
    stem: 'श्रोत्र',
    meaningHi: 'श्रवण-इन्द्रिय / कान',
    meaningEn: 'ear / faculty of hearing',
    etymologyHi: '√श्रु (सुनना) + त्रन् प्रत्यय',
    etymologyEn: '√śru (to hear) + -tra',
  },
  {
    stem: 'ॐ',
    meaningHi: 'ॐ (प्रणव — परमात्मा का अक्षर नाम)',
    meaningEn: 'Om (Praṇava — primordial syllable)',
    etymologyHi: 'अ + उ + म् (जाग्रत्, स्वप्न, सुषुप्ति व तुरीय)',
    etymologyEn: 'a + u + m (primordial vibration of Brahman)',
  },
  // Exact-match high-frequency particles & pronouns
  {
    stem: 'तत्',
    meaningHi: 'वह (परम तत्त्व)',
    meaningEn: 'That (transcendent Reality)',
    etymologyHi: 'तद् सर्वनाम · नपुंसकलिंग प्रथमा',
    etymologyEn: 'tad pronoun · nom. neut. sg.',
    exactOnly: true,
  },
  {
    stem: 'इदम्',
    meaningHi: 'यह (प्रत्यक्ष जगत्)',
    meaningEn: 'this (manifest reality)',
    etymologyHi: 'इदम् सर्वनाम · प्रथमा एकवचन',
    etymologyEn: 'idam pronoun · nom. sg.',
    exactOnly: true,
  },
  {
    stem: 'इदं',
    meaningHi: 'यह (प्रत्यक्ष)',
    meaningEn: 'this',
    etymologyHi: 'इदम् सर्वनाम · प्रथमा एकवचन',
    etymologyEn: 'idam pronoun · nom. sg.',
    exactOnly: true,
  },
  {
    stem: 'अदः',
    meaningHi: 'वह (परोक्ष अनन्त परब्रह्म)',
    meaningEn: 'That (transcendent Beyond)',
    etymologyHi: 'अदस् सर्वनाम · प्रथमा एकवचन',
    etymologyEn: 'adas pronoun · nom. sg.',
    exactOnly: true,
  },
  {
    stem: 'अहम्',
    meaningHi: 'मैं',
    meaningEn: 'I',
    etymologyHi: 'अस्मद् सर्वनाम · प्रथमा एकवचन',
    etymologyEn: 'asmad pronoun · 1st sg. nom.',
    exactOnly: true,
  },
  {
    stem: 'अहं',
    meaningHi: 'मैं',
    meaningEn: 'I',
    etymologyHi: 'अस्मद् सर्वनाम · प्रथमा एकवचन',
    etymologyEn: 'asmad pronoun · 1st sg. nom.',
    exactOnly: true,
  },
  {
    stem: 'त्वा',
    meaningHi: 'तुम्हें',
    meaningEn: 'thee',
    etymologyHi: 'युष्मद् सर्वनाम · वैदिक द्वितीया एकवचन',
    etymologyEn: 'yuṣmad · Vedic acc. sg.',
    exactOnly: true,
  },
  {
    stem: 'ते',
    meaningHi: 'तुम्हारा / तुम्हें',
    meaningEn: 'thy / unto thee',
    etymologyHi: 'युष्मद् · चतुर्थी/षष्ठी एकवचन',
    etymologyEn: 'yuṣmad · dat./gen. sg.',
    exactOnly: true,
  },
  {
    stem: 'मे',
    meaningHi: 'मेरा / मेरे लिए',
    meaningEn: 'my / unto me',
    etymologyHi: 'अस्मद् · चतुर्थी/षष्ठी एकवचन',
    etymologyEn: 'asmad · dat./gen. sg.',
    exactOnly: true,
  },
  {
    stem: 'नः',
    meaningHi: 'हमारा / हमें',
    meaningEn: 'our / unto us',
    etymologyHi: 'अस्मद् · बहुवचन',
    etymologyEn: 'asmad · pl. (us/our)',
    exactOnly: true,
  },
  {
    stem: 'वः',
    meaningHi: 'तुम्हें / तुम्हारा',
    meaningEn: 'you / your',
    etymologyHi: 'युष्मद् · बहुवचन',
    etymologyEn: 'yuṣmad · pl. (you/your)',
    exactOnly: true,
  },
  {
    stem: 'मा',
    meaningHi: 'मत / निषेध',
    meaningEn: 'not / let not',
    etymologyHi: 'निषेधार्थक अव्यय',
    etymologyEn: 'prohibitive particle',
    exactOnly: true,
  },
  {
    stem: 'च',
    meaningHi: 'और / तथा',
    meaningEn: 'and',
    etymologyHi: 'समुच्चयबोधक अव्यय',
    etymologyEn: 'conjunctive particle',
    exactOnly: true,
  },
  {
    stem: 'एव',
    meaningHi: 'ही / निश्चय ही',
    meaningEn: 'alone / indeed',
    etymologyHi: 'अवधारणार्थक अव्यय',
    etymologyEn: 'emphatic particle',
    exactOnly: true,
  },
  {
    stem: 'यः',
    meaningHi: 'जो',
    meaningEn: 'who / which',
    etymologyHi: 'यद् सर्वनाम · पुल्लिंग प्रथमा',
    etymologyEn: 'yad relative pronoun · masc. nom. sg.',
    exactOnly: true,
  },
  {
    stem: 'यो',
    meaningHi: 'जो',
    meaningEn: 'who / which',
    etymologyHi: 'यः (सन्धि-रूप) · यद् सर्वनाम',
    etymologyEn: 'yaḥ (sandhi form) · relative pronoun',
    exactOnly: true,
  },
  {
    stem: 'सः',
    meaningHi: 'वह',
    meaningEn: 'He / that one',
    etymologyHi: 'तद् सर्वनाम · पुल्लिंग प्रथमा',
    etymologyEn: 'tad pronoun · masc. nom. sg.',
    exactOnly: true,
  },
  {
    stem: 'सा',
    meaningHi: 'वह (स्त्रीलिंग)',
    meaningEn: 'She / that',
    etymologyHi: 'तद् सर्वनाम · स्त्रीलिंग प्रथमा',
    etymologyEn: 'tad pronoun · fem. nom. sg.',
    exactOnly: true,
  },
  {
    stem: 'तेन',
    meaningHi: 'उस (त्यागभाव / ईश्वर) के द्वारा',
    meaningEn: 'by that / through it',
    etymologyHi: 'तद् सर्वनाम · तृतीया एकवचन',
    etymologyEn: 'tad pronoun · instrumental sg.',
    exactOnly: true,
  },
  {
    stem: 'स्थ',
    meaningHi: 'तुम हो',
    meaningEn: 'you are',
    etymologyHi: '√अस् (होना) · लट् मध्यम बहुवचन',
    etymologyEn: '√as (to be) · pres. 2nd pl.',
    exactOnly: true,
  },
  {
    stem: 'अस्तु',
    meaningHi: 'हो / होवे',
    meaningEn: 'may it be / let there be',
    etymologyHi: '√अस् (होना) · लोट् प्रथम एकवचन',
    etymologyEn: '√as (to be) · imperative 3rd sg.',
    exactOnly: true,
  },
  {
    stem: 'भूः',
    meaningHi: 'बनो / होओ',
    meaningEn: 'become / be',
    etymologyHi: '√भू (होना) · लुङ् मध्यम एकवचन',
    etymologyEn: '√bhū (to become) · aor. 2nd sg.',
    exactOnly: true,
  },
  {
    stem: 'अस्मान्',
    meaningHi: 'हमें / हम सबको',
    meaningEn: 'us',
    etymologyHi: 'अस्मद् सर्वनाम · द्वितीया बहुवचन',
    etymologyEn: 'asmad pronoun · acc. pl.',
    exactOnly: true,
  },
];

const SORTED_ETYMOLOGY = [...ETYMOLOGY_LEXICON].sort((a, b) => b.stem.length - a.stem.length);

/**
 * Exact high-confidence Sanskrit sandhi expansions used when a verse does not
 * ship with an authentic Śākalya Padapāṭha (`anvayaHi`).
 */
const SANDHI_EXPANSIONS: Record<string, string[]> = {
  'अग्निमीळे': ['अग्निम्', 'ईळे'],
  'देवमृत्विजम्': ['देवम्', 'ऋत्विजम्'],
  'देवमृत्विजं': ['देवम्', 'ऋत्विजम्'],
  'त्वोर्जे': ['त्वा', 'ऊर्जे'],
  'सविता': ['सविता'],
  'प्रार्पयतु': ['प्र', 'अर्पयतु'],
  'नमस्ते': ['नमः', 'ते'],
  'तन्मे': ['तत्', 'मे'],
  'तच्छकेयं': ['तत्', 'शकेयम्'],
  'तच्छकेयम्': ['तत्', 'शकेयम्'],
  'इदमहमनृतात्सत्यमुपैमि': ['इदम्', 'अहम्', 'अनृतात्', 'सत्यम्', 'उपैमि'],
  'तत्सवितुर्वरेण्यं': ['तत्', 'सवितुः', 'वरेण्यम्'],
  'तत्सवितुर्वरेण्यम्': ['तत्', 'सवितुः', 'वरेण्यम्'],
  'पूर्णमदः': ['पूर्णम्', 'अदः'],
  'पूर्णमिदं': ['पूर्णम्', 'इदम्'],
  'पूर्णमिदम्': ['पूर्णम्', 'इदम्'],
  'पूर्णात्पूर्णमुदच्यते': ['पूर्णात्', 'पूर्णम्', 'उदच्यते'],
  'पूर्णमेवावशिष्यते': ['पूर्णम्', 'एव', 'अवशिष्यते'],
  'वास्यमिदँ': ['वास्यम्', 'इदम्'],
  'वास्यमिदं': ['वास्यम्', 'इदम्'],
  'यत्किञ्च': ['यत्', 'किम्', 'च'],
  'कस्यस्विद्धनम्': ['कस्य', 'स्वित्', 'धनम्'],
  'कर्मण्येवाधिकारस्ते': ['कर्मणि', 'एव', 'अधिकारः', 'ते'],
  'कर्मफलहेतुर्भूर्मा': ['कर्मफलहेतुः', 'भूः', 'मा'],
  'सङ्गोऽस्त्वकर्मणि': ['सङ्गः', 'अस्तु', 'अकर्मणि'],
  'शान्तिरन्तरिक्षं': ['शान्तिः', 'अन्तरिक्षम्'],
  'शान्तिरापः': ['शान्तिः', 'आपः'],
  'शान्तिरोषधयः': ['शान्तिः', 'ओषधयः'],
  'शान्तिर्विश्वे': ['शान्तिः', 'विश्वे'],
  'शान्तिर्ब्रह्म': ['शान्तिः', 'ब्रह्म'],
  'शान्तिरेव': ['शान्तिः', 'एव'],
  'शान्तिरेधि': ['शान्तिः', 'एधि'],
  'यज्जाग्रतो': ['यत्', 'जाग्रतः'],
  'तथैवैति': ['तथा', 'एव', 'एति'],
  'ज्योतिरेकं': ['ज्योतिः', 'एकम्'],
  'शिवसङ्कल्पमस्तु': ['शिवसङ्कल्पम्', 'अस्तु'],
  'अस्मान्विश्वानि': ['अस्मान्', 'विश्वानि'],
  'अस्मान्निश्वाणि': ['अस्मान्', 'विश्वानि'],
  'युयोध्यस्मज्जुहुराणमेनो': ['युयोधि', 'अस्मत्', 'जुहुराणम्', 'एनः'],
  'युयोध्यस्मज्जुजुराणमेनो': ['युयोधि', 'अस्मत्', 'जुहुराणम्', 'एनः'],
  'सुपथॉ': ['सुपथा'],
  'बाहुभ्यामुत': ['बाहुभ्याम्', 'उत'],
  'सोमेनातनच्मि': ['सोमेन', 'आतनच्मि'],
};

const INDEP_VOWELS: Record<string, string> = {
  अ: 'a',
  आ: 'ā',
  इ: 'i',
  ई: 'ī',
  उ: 'u',
  ऊ: 'ū',
  ऋ: 'ṛ',
  ॠ: 'ṝ',
  ऌ: 'ḷ',
  ए: 'e',
  ऐ: 'ai',
  ओ: 'o',
  औ: 'au',
  ॐ: 'oṃ',
};

const MATRAS: Record<string, string> = {
  'ा': 'ā',
  'ि': 'i',
  'ी': 'ī',
  'ु': 'u',
  'ू': 'ū',
  'ृ': 'ṛ',
  'ॄ': 'ṝ',
  'ॢ': 'ḷ',
  'े': 'e',
  'ै': 'ai',
  'ो': 'o',
  'ौ': 'au',
};

const CONSONANTS: Record<string, string> = {
  क: 'k',
  ख: 'kh',
  ग: 'g',
  घ: 'gh',
  ङ: 'ṅ',
  च: 'c',
  छ: 'ch',
  ज: 'j',
  झ: 'jh',
  ञ: 'ñ',
  ट: 'ṭ',
  ठ: 'ṭh',
  ड: 'ḍ',
  ढ: 'ḍh',
  ण: 'ṇ',
  त: 't',
  थ: 'th',
  द: 'd',
  ध: 'dh',
  न: 'n',
  प: 'p',
  फ: 'ph',
  ब: 'b',
  भ: 'bh',
  म: 'm',
  य: 'y',
  र: 'r',
  ल: 'l',
  ळ: 'ḷ',
  व: 'v',
  श: 'ś',
  ष: 'ṣ',
  स: 's',
  ह: 'h',
};

/**
 * Deterministic Devanagari-to-IAST transliterator for individual Padacheda words.
 */
export function devanagariToIast(devanagari: string): string {
  const clean = stripVedicAccents(devanagari).trim();
  if (!clean) return '';

  let out = '';
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (CONSONANTS[ch]) {
      out += CONSONANTS[ch];
      if (next === '्') {
        i += 1; // virāma / halant suppresses inherent 'a'
      } else if (next && MATRAS[next]) {
        out += MATRAS[next];
        i += 1;
      } else {
        out += 'a';
      }
    } else if (INDEP_VOWELS[ch]) {
      out += INDEP_VOWELS[ch];
    } else if (ch === 'ं' || ch === 'ँ' || ch === 'ᳪ' || ch === 'ꣳ') {
      out += 'ṃ';
    } else if (ch === 'ः') {
      out += 'ḥ';
    } else if (ch === 'ऽ') {
      out += '-';
    } else if (ch === ' ' || ch === '+' || ch === '-') {
      out += ch;
    }
  }
  return out.trim();
}

function lookupEtymology(normalizedWord: string): EtymologyEntry | null {
  const clean = normalizedWord.replace(/ऽ/g, '').trim();
  if (!clean || clean.length < 1) return null;

  for (const entry of SORTED_ETYMOLOGY) {
    if (entry.exactOnly || entry.stem.length <= 2) {
      if (clean === entry.stem) return entry;
    } else if (entry.stem.length === 3) {
      if (clean.startsWith(entry.stem)) return entry;
    } else if (clean.startsWith(entry.stem) || clean.includes(entry.stem)) {
      return entry;
    }
  }
  return null;
}

/**
 * Parse curated padartha string (e.g. `अग्निम् — अग्निदेव की · ईळे — मैं स्तुति करता हूँ`)
 * into a lookup map from single normalized word to its context-specific meaning.
 */
function buildCuratedWordMeaningMap(
  curatedPadas: ReturnType<typeof lookupCuratedPadas>
): {
  hiMap: Map<string, string>;
  enMap: Map<string, string>;
} {
  const hiMap = new Map<string, string>();
  const enMap = new Map<string, string>();

  if (!curatedPadas) return {hiMap, enMap};

  for (const pada of curatedPadas) {
    const hiPairs = (pada.padarthaHi || '')
      .split('·')
      .map((s) => s.trim())
      .filter(Boolean);
    const enPairs = (pada.padarthaEn || '')
      .split('·')
      .map((s) => s.trim())
      .filter(Boolean);

    hiPairs.forEach((pair, idx) => {
      const [rawKey, ...rest] = pair.split(/\s*[—–]\s*|\s+-\s+/);
      const meaningHi = rest.join(' — ').trim();
      const cleanKey = stripVedicAccents(rawKey || '').trim();
      if (!cleanKey || !meaningHi) return;

      const enPair = enPairs[idx] || '';
      const [, ...enRest] = enPair.split(/\s*[—–]\s*|\s+-\s+/);
      const meaningEn = enRest.join(' — ').trim();

      // Only bind single-word curated keys to avoid overwriting individual
      // particle meanings with multi-word phrase glosses.
      const subWords = cleanKey.split(/\s+/).filter(Boolean);
      if (subWords.length === 1) {
        hiMap.set(cleanKey, meaningHi);
        if (meaningEn) enMap.set(cleanKey, meaningEn);
      }
    });
  }

  return {hiMap, enMap};
}

function cleanTokenPunctuation(raw: string): string {
  return raw
    .replace(/[।॥|0-9०-९.,;:\-—()[\]¬]/g, '')
    .trim();
}

/**
 * Extract Padacheda (word-by-word separation + etymological study breakdown)
 * for any mantra or verse across the entire Vāṇmaya library.
 */
export function extractVersePadacheda(
  verse: Pick<
    SacredVerse,
    'id' | 'sanskritDevanagari' | 'padapatha' | 'anvayaHi' | 'padas'
  >
): PadachedaAnalysis {
  const curatedPadas =
    verse.padas && verse.padas.length > 0
      ? verse.padas
      : lookupCuratedPadas(verse.id, verse.sanskritDevanagari);

  const curatedMap = buildCuratedWordMeaningMap(curatedPadas);

  // 1. PRIORITY 1: Authentic Traditional Śākalya Padapāṭha (`verse.padapatha` or `verse.anvayaHi`)
  const rawPadapatha = verse.padapatha?.trim() || verse.anvayaHi?.trim();
  if (rawPadapatha && rawPadapatha.length > 0) {
    const rawParts = rawPadapatha
      .split(/[।॥|]+/)
      .map((p) => p.trim())
      .filter((p) => cleanTokenPunctuation(p).length > 0);

    const tokens: PadachedaToken[] = rawParts.map((rawWord, idx) => {
      const cleanedWord = rawWord.replace(/[0-9०-९]+/g, '').trim();
      const normalized = stripVedicAccents(cleanedWord);
      const hasCompoundAvagraha = normalized.includes('ऽ');
      const compoundParts = hasCompoundAvagraha
        ? normalized
            .split('ऽ')
            .map((part) => part.trim())
            .filter(Boolean)
        : undefined;

      const lookupKey = normalized.replace(/ऽ/g, '');
      const curatedHi =
        curatedMap.hiMap.get(normalized) || curatedMap.hiMap.get(lookupKey);
      const curatedEn =
        curatedMap.enMap.get(normalized) || curatedMap.enMap.get(lookupKey);

      const ety =
        lookupEtymology(lookupKey) ||
        (compoundParts ? lookupEtymology(compoundParts[0]) || lookupEtymology(compoundParts[1] || '') : null);

      return {
        index: idx + 1,
        word: cleanedWord,
        normalized,
        compoundParts,
        transliteration: devanagariToIast(cleanedWord),
        meaningHi: curatedHi || ety?.meaningHi,
        meaningEn: curatedEn || ety?.meaningEn,
        etymologyHi:
          ety?.etymologyHi ||
          (compoundParts
            ? `समास-विभाग (${compoundParts.join(' + ')})`
            : undefined),
        etymologyEn:
          ety?.etymologyEn ||
          (compoundParts
            ? `compound split (${compoundParts.map(devanagariToIast).join(' + ')})`
            : undefined),
      };
    });

    return {
      sourceType: 'padapatha',
      separatedLine: tokens.map((t) => t.word).join(' । '),
      tokens,
    };
  }

  // 2. PRIORITY 2 & 3: Sandhi-split word separation enriched with Curated & Etymological Lexicon
  const rawSanskritTokens = verse.sanskritDevanagari
    .replace(/\r?\n+/g, ' ')
    .split(/\s+/)
    .map(cleanTokenPunctuation)
    .filter((w) => w.length > 0);

  const expandedWords: string[] = [];
  let usedCuratedExpansion = false;

  for (const rawWord of rawSanskritTokens) {
    const norm = stripVedicAccents(rawWord);
    if (SANDHI_EXPANSIONS[norm]) {
      expandedWords.push(...SANDHI_EXPANSIONS[norm]);
      usedCuratedExpansion = true;
    } else if (norm.includes('ऽ') && norm.length > 3) {
      // Avagraha elision split (e.g., सोऽहम् -> सो + अहम्)
      const parts = norm.split('ऽ').filter(Boolean);
      if (parts.length === 2) {
        const first = parts[0].endsWith('ो') ? `${parts[0].slice(0, -1)}ः` : parts[0];
        expandedWords.push(first, `अ${parts[1]}`);
        usedCuratedExpansion = true;
      } else {
        expandedWords.push(rawWord);
      }
    } else {
      expandedWords.push(rawWord);
    }
  }

  const tokens: PadachedaToken[] = expandedWords.map((word, idx) => {
    const normalized = stripVedicAccents(word);
    const curatedHi = curatedMap.hiMap.get(normalized);
    const curatedEn = curatedMap.enMap.get(normalized);
    const ety = lookupEtymology(normalized);

    return {
      index: idx + 1,
      word,
      normalized,
      transliteration: devanagariToIast(word),
      meaningHi: curatedHi || ety?.meaningHi,
      meaningEn: curatedEn || ety?.meaningEn,
      etymologyHi: ety?.etymologyHi,
      etymologyEn: ety?.etymologyEn,
    };
  });

  return {
    sourceType: curatedPadas || usedCuratedExpansion ? 'curated' : 'sandhi',
    separatedLine: tokens.map((t) => t.word).join(' + '),
    tokens,
  };
}

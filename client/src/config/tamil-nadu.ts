// Mirrors server/src/lib/tamil-nadu.ts — keep the two lists in sync.
export const TN_DISTRICTS = [
  'Ariyalur',
  'Chengalpattu',
  'Chennai',
  'Coimbatore',
  'Cuddalore',
  'Dharmapuri',
  'Dindigul',
  'Erode',
  'Kallakurichi',
  'Kancheepuram',
  'Kanniyakumari',
  'Karur',
  'Krishnagiri',
  'Madurai',
  'Mayiladuthurai',
  'Nagapattinam',
  'Namakkal',
  'Nilgiris',
  'Perambalur',
  'Pudukkottai',
  'Ramanathapuram',
  'Ranipet',
  'Salem',
  'Sivaganga',
  'Tenkasi',
  'Thanjavur',
  'Theni',
  'Thoothukudi',
  'Tiruchirappalli',
  'Tirunelveli',
  'Tirupathur',
  'Tiruppur',
  'Tiruvallur',
  'Tiruvannamalai',
  'Tiruvarur',
  'Vellore',
  'Viluppuram',
  'Virudhunagar',
] as const;

export const OUTSIDE_TN = 'Outside Tamil Nadu';
export const DISTRICT_OPTIONS = [...TN_DISTRICTS, OUTSIDE_TN] as const;
export type District = (typeof DISTRICT_OPTIONS)[number];

export const CLASS_OPTIONS = [
  'class9',
  'class10',
  'class11',
  'class12',
  'college',
  'parent',
] as const;
export type ClassOption = (typeof CLASS_OPTIONS)[number];

export const INTEREST_OPTIONS = [
  'engineering',
  'medicine',
  'artsScience',
  'commerce',
  'law',
  'abroad',
  'notSure',
] as const;
export type InterestOption = (typeof INTEREST_OPTIONS)[number];

/** District names for display; the English name stays the stored and submitted value. */
const DISTRICT_NAMES: Record<District, { ta: string; hi: string }> = {
  Ariyalur: { ta: 'அரியலூர்', hi: 'अरियलूर' },
  Chengalpattu: { ta: 'செங்கல்பட்டு', hi: 'चेंगलपट्टू' },
  Chennai: { ta: 'சென்னை', hi: 'चेन्नई' },
  Coimbatore: { ta: 'கோயம்புத்தூர்', hi: 'कोयंबटूर' },
  Cuddalore: { ta: 'கடலூர்', hi: 'कडलूर' },
  Dharmapuri: { ta: 'தர்மபுரி', hi: 'धर्मपुरी' },
  Dindigul: { ta: 'திண்டுக்கல்', hi: 'डिंडीगुल' },
  Erode: { ta: 'ஈரோடு', hi: 'इरोड' },
  Kallakurichi: { ta: 'கள்ளக்குறிச்சி', hi: 'कल्लाकुरिची' },
  Kancheepuram: { ta: 'காஞ்சிபுரம்', hi: 'कांचीपुरम' },
  Kanniyakumari: { ta: 'கன்னியாகுமரி', hi: 'कन्याकुमारी' },
  Karur: { ta: 'கரூர்', hi: 'करूर' },
  Krishnagiri: { ta: 'கிருஷ்ணகிரி', hi: 'कृष्णगिरि' },
  Madurai: { ta: 'மதுரை', hi: 'मदुरै' },
  Mayiladuthurai: { ta: 'மயிலாடுதுறை', hi: 'मयिलादुतुरै' },
  Nagapattinam: { ta: 'நாகப்பட்டினம்', hi: 'नागपट्टिनम' },
  Namakkal: { ta: 'நாமக்கல்', hi: 'नामक्कल' },
  Nilgiris: { ta: 'நீலகிரி', hi: 'नीलगिरि' },
  Perambalur: { ta: 'பெரம்பலூர்', hi: 'पेरम्बलूर' },
  Pudukkottai: { ta: 'புதுக்கோட்டை', hi: 'पुदुक्कोट्टई' },
  Ramanathapuram: { ta: 'இராமநாதபுரம்', hi: 'रामनाथपुरम' },
  Ranipet: { ta: 'இராணிப்பேட்டை', hi: 'रानीपेट' },
  Salem: { ta: 'சேலம்', hi: 'सेलम' },
  Sivaganga: { ta: 'சிவகங்கை', hi: 'शिवगंगा' },
  Tenkasi: { ta: 'தென்காசி', hi: 'तेनकासी' },
  Thanjavur: { ta: 'தஞ்சாவூர்', hi: 'तंजावुर' },
  Theni: { ta: 'தேனி', hi: 'थेनी' },
  Thoothukudi: { ta: 'தூத்துக்குடி', hi: 'तूतीकोरिन' },
  Tiruchirappalli: { ta: 'திருச்சிராப்பள்ளி', hi: 'तिरुचिरापल्ली' },
  Tirunelveli: { ta: 'திருநெல்வேலி', hi: 'तिरुनेलवेली' },
  Tirupathur: { ta: 'திருப்பத்தூர்', hi: 'तिरुपत्तूर' },
  Tiruppur: { ta: 'திருப்பூர்', hi: 'तिरुप्पुर' },
  Tiruvallur: { ta: 'திருவள்ளூர்', hi: 'तिरुवल्लूर' },
  Tiruvannamalai: { ta: 'திருவண்ணாமலை', hi: 'तिरुवन्नामलई' },
  Tiruvarur: { ta: 'திருவாரூர்', hi: 'तिरुवारूर' },
  Vellore: { ta: 'வேலூர்', hi: 'वेल्लोर' },
  Viluppuram: { ta: 'விழுப்புரம்', hi: 'विलुप्पुरम' },
  Virudhunagar: { ta: 'விருதுநகர்', hi: 'विरुधुनगर' },
  [OUTSIDE_TN]: { ta: 'தமிழ்நாட்டுக்கு வெளியே', hi: 'तमिलनाडु के बाहर' },
};

export const districtName = (district: string, lang: string) =>
  (lang === 'ta' || lang === 'hi') && district in DISTRICT_NAMES
    ? DISTRICT_NAMES[district as District][lang]
    : district;

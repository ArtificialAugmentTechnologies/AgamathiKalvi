/** Real campus photographs from Wikimedia Commons, resized. The credit and licence link must stay visible. */
export type Campus = {
  name: string;
  place: string;
  src: string;
  by: string;
  licence: string;
  licenceUrl: string;
  source: string;
};

const BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0';
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;

export const CAMPUSES: Campus[] = [
  {
    name: 'KPR Institute of Engineering and Technology',
    place: 'Coimbatore',
    src: '/images/colleges/kpriet.jpg',
    by: 'ManikandanCPonnusamy',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    source: commons('Kpriet.jpg'),
  },
  {
    name: 'Mahendra Engineering College',
    place: 'Namakkal',
    src: '/images/colleges/mahendra.jpg',
    by: 'Shanze1',
    licence: 'CC BY-SA 4.0',
    licenceUrl: BY_SA_4,
    source: commons('MEC_Namakkal.jpg'),
  },
  {
    name: 'Anna University',
    place: 'Chennai',
    src: '/images/colleges/anna-university.jpg',
    by: 'Thamizhpparithi Maari',
    licence: 'CC BY-SA 4.0',
    licenceUrl: BY_SA_4,
    source: commons('Anna_University_Main_Building.jpg'),
  },
  {
    name: 'Coimbatore Institute of Technology',
    place: 'Coimbatore',
    src: '/images/colleges/cit.jpg',
    by: 'VA MADHANKUMAR',
    licence: 'CC BY-SA 4.0',
    licenceUrl: BY_SA_4,
    source: commons('CIT_Main_Building.jpg'),
  },
  {
    name: 'PSG College of Technology',
    place: 'Coimbatore',
    src: '/images/colleges/psg-tech.jpg',
    by: 'Vkraja',
    licence: 'CC BY-SA 4.0',
    licenceUrl: BY_SA_4,
    source: commons('PSG_College_Of_Technology.jpg'),
  },
  {
    name: 'Madras Medical College',
    place: 'Chennai',
    src: '/images/colleges/madras-medical.jpg',
    by: 'VtTN',
    licence: 'CC BY 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/3.0',
    source: commons('Madras_Medical_College.JPG'),
  },
];

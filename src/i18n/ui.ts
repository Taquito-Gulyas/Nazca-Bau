export const languages = { hu: 'Magyar', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'hu';

export const ui = {
  hu: {
    'meta.title': 'Nazca Bau Kft. | Építőipari vállalkozás',
    'meta.description':
      'Vakolás, felújítás és általános kivitelezés gondossággal, tiszta kommunikációval és határidőre.',
    'nav.home': 'Főoldal',
    'nav.services': 'Szolgáltatások',
    'nav.gallery': 'Galéria',
    'nav.contact': 'Kapcsolat',
    'nav.menu': 'Menü',
    'hero.eyebrow': 'Építőipari vállalkozás',
    'hero.title1': 'Tartósra építünk.',
    'hero.title2': 'Jól építünk.',
    'hero.text':
      'Vakolás, felújítás és általános kivitelezés gondossággal, tiszta kommunikációval és határidőre.',
    'hero.ctaServices': 'Szolgáltatásaink',
    'hero.ctaContact': 'Kapcsolat',
    'hero.photo': 'Főkép',
    'services.eyebrow': 'Szolgáltatások',
    'services.title': 'Amit csinálunk',
    'services.intro':
      'A vakolástól a teljes kivitelezésig egy csapat gondoskodik a munkáról az elejétől a végéig.',
    'services.plaster.title': 'Vakolás és homlokzat',
    'services.plaster.text':
      'Gépi belső és külső vakolás, valamint homlokzati felületképzés tiszta, egyenletes eredménnyel.',
    'services.reno.title': 'Felújítás és korszerűsítés',
    'services.reno.text':
      'Lakások és üzlethelyiségek teljes vagy részleges felújítása a tetőtől és a nyílászáróktól a világításig és a fűtésig.',
    'services.build.title': 'Általános kivitelezés',
    'services.build.text':
      'Egy csapat által összehangolt építési munkák, világos tervvel és ütemezéssel az alapozástól az átadásig.',
    'gallery.eyebrow': 'Galéria',
    'gallery.title': 'Munkáink',
    'gallery.intro': 'Válogatás a legutóbbi projektjeinkből. A fotók hamarosan érkeznek.',
    'gallery.photo': 'Projektfotó',
    'contact.eyebrow': 'Kapcsolat',
    'contact.title': 'Kapcsolat',
    'contact.intro': 'Hívjon vagy írjon, és beszéljük meg a projektjét.',
    'contact.phone': 'Telefon',
    'contact.email': 'E-mail',
    'contact.address': 'Cím',
    'contact.hours': 'Nyitvatartás',
    'contact.hoursValue': 'H – P, 8:00 – 16:00',
    'contact.map': 'Térkép helye',
    'eu.label': 'Kedvezményezetti infoblokk',
    'eu.sentence': 'A projekt az Európai Unió támogatásával, a magyar állam társfinanszírozásával valósult meg.',
    'eu.sentenceTranslation': '',
    'footer.rights': 'Minden jog fenntartva.',
  },
  en: {
    'meta.title': 'Nazca Bau Kft. | Construction company',
    'meta.description':
      'Plastering, renovation and general construction, delivered with care, clear communication and on schedule.',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.gallery': 'Gallery',
    'nav.contact': 'Contact us',
    'nav.menu': 'Menu',
    'hero.eyebrow': 'Construction company',
    'hero.title1': 'Built to last.',
    'hero.title2': 'Built right.',
    'hero.text':
      'Plastering, renovation and general construction, delivered with care, clear communication and on schedule.',
    'hero.ctaServices': 'Our services',
    'hero.ctaContact': 'Contact us',
    'hero.photo': 'Hero photo',
    'services.eyebrow': 'Services',
    'services.title': 'What we do',
    'services.intro':
      'From plastering to complete builds, one team takes care of the work from start to finish.',
    'services.plaster.title': 'Plastering & facades',
    'services.plaster.text':
      'Machine-applied interior and exterior plastering and facade finishes with a clean, even result.',
    'services.reno.title': 'Renovation & refurbishment',
    'services.reno.text':
      'Full or partial renovation of homes and business premises, from roofs and windows to lighting and heating.',
    'services.build.title': 'General construction',
    'services.build.text':
      'Building work coordinated by one team, with a clear plan and schedule from groundwork to handover.',
    'gallery.eyebrow': 'Gallery',
    'gallery.title': 'Our work',
    'gallery.intro': 'A selection of recent projects. Photos to be added.',
    'gallery.photo': 'Project photo',
    'contact.eyebrow': 'Contact',
    'contact.title': 'Contact us',
    'contact.intro': 'Call or write to us to talk about your project.',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.address': 'Address',
    'contact.hours': 'Opening hours',
    'contact.hoursValue': 'Mon – Fri, 8:00 – 16:00',
    'contact.map': 'Map placeholder',
    'eu.label': 'Beneficiary information block',
    'eu.sentence': 'A projekt az Európai Unió támogatásával, a magyar állam társfinanszírozásával valósult meg.',
    'eu.sentenceTranslation': 'The project was implemented with the support of the European Union and co-financing from the Hungarian State.',
    'footer.rights': 'All rights reserved.',
  },
} as const;

export type UiKey = keyof (typeof ui)['hu'];

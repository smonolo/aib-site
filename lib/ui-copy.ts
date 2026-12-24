import type { PhotoId } from '@/lib/photos'
import type { AibLocale } from '@/lib/locale'

export type UiCopy = {
  skipToContent: string
  homeAriaLabel: string
  productsNav: string
  languageAndTheme: string
  languageLabel: string
  languageSelect: string
  languagesAvailable: string
  themeLabel: string
  themeSelect: string
  themesAvailable: string
  themeSystem: string
  themeLight: string
  themeDark: string
  footerNav: string
  footerContacts: string
  footerUnaffiliated: string
  siteTagline: string
  opensInNewTab: string
  cameraSubnav: string
  sitacSubnav: string
  demo: {
    note: string
    place: string
  }
  phone: {
    label: string
    flash: string
    shutter: string
    taken: string
    zoom: string
    photos: string
    photo: string
    openLastPhoto: string
    back: string
  }
  photos: {
    label: string
    cropped: string
    publicDomain: string
    stampAlt: string
    alt: Record<PhotoId, string>
  }
  hub: {
    metaTitle: string
    metaDescription: string
    title: string
    description: string
    cameraTitle: string
    sitacTitle: string
    cameraBody: string
    sitacBody: string
    discoverCamera: string
    discoverSitac: string
    guide: string
    openApp: string
    principlesTitle: string
    principlesLead: string
    principles: {
      title: string
      body: string
    }[]
    cameraHighlights: string[]
    sitacHighlights: string[]
  }
}

const it: UiCopy = {
  skipToContent: 'Vai al contenuto',
  homeAriaLabel: 'AIB, pagina iniziale',
  productsNav: 'Prodotti AIB',
  languageAndTheme: 'Lingua e tema',
  languageLabel: 'Lingua',
  languageSelect: 'Seleziona lingua',
  languagesAvailable: 'Lingue disponibili',
  themeLabel: 'Tema',
  themeSelect: 'Seleziona tema',
  themesAvailable: 'Temi disponibili',
  themeSystem: 'Auto',
  themeLight: 'Chiaro',
  themeDark: 'Scuro',
  footerNav: 'Navigazione',
  footerContacts: 'Contatti',
  footerUnaffiliated: 'Non affiliato a enti pubblici.',
  siteTagline: 'Strumenti indipendenti per antincendio boschivo',
  opensInNewTab: 'si apre in una nuova scheda',
  cameraSubnav: 'Navigazione secondaria AIB Camera',
  sitacSubnav: 'Navigazione secondaria AIB SITAC',
  demo: {
    note: 'Dati di esempio.',
    place: 'Località di esempio · Liguria',
  },
  phone: {
    label: 'AIB Camera, demo interattiva',
    flash: 'Flash',
    shutter: 'Scatta foto',
    taken: 'Foto scattata',
    zoom: 'Zoom',
    photos: 'Foto',
    photo: 'Foto {n} di {total}',
    openLastPhoto: 'Apri ultima foto',
    back: 'Torna alla fotocamera',
  },
  photos: {
    label: 'Foto',
    cropped: 'ritagliata',
    publicDomain: 'pubblico dominio',
    stampAlt:
      'In alto il timbro di AIB Camera: data, ora, coordinate, letture dei sensori e luogo.',
    alt: {
      tuscolo: 'Fumo da un incendio boschivo su un versante collinare.',
      genoa:
        'Di notte, una linea di fuoco lungo il crinale sopra le case di Genova.',
      lasConchas: 'Fiamme lungo un crinale sotto una grande nube di fumo.',
      smokeColumn: 'Colonna di fumo sopra un crinale boscoso al tramonto.',
    },
  },
  hub: {
    metaTitle: 'AIB. Strumenti per il campo.',
    metaDescription:
      'AIB Camera e AIB SITAC: fotocamera di campo e mappa tattica per antincendio boschivo.',
    title: 'Fotografa il punto.\nCondividi la mappa.',
    description:
      'Due strumenti indipendenti per l’antincendio boschivo: una fotocamera che timbra posizione e ora, una mappa tattica da aggiornare insieme.',
    cameraTitle: 'Ogni foto sa dove e quando',
    sitacTitle: 'L’intervento, segno dopo segno',
    cameraBody:
      'Una fotocamera che imprime data, ora e posizione su ogni scatto. Per documentare un incendio, condividere la foto o leggere le coordinate a chi risponde (ad es. 112). È in fase di test: non farci affidamento in un’emergenza reale.',
    sitacBody:
      'Una mappa tattica da disegnare insieme. Ogni segno ha un orario, e la timeline fa ripercorrere l’intervento dall’inizio. È una versione di prova, non per emergenze reali.',
    discoverCamera: 'Scopri AIB Camera',
    discoverSitac: 'Scopri AIB SITAC',
    guide: 'Guida',
    openApp: 'Prova l’app',
    principlesTitle: 'Come sono fatti',
    principlesLead: 'Due progetti indipendenti, con le stesse regole.',
    principles: [
      {
        title: 'Pensati per il campo',
        body: 'Funzionano su telefono e desktop, anche con rete scarsa. Priorità a chiarezza e velocità.',
      },
      {
        title: 'Sul dispositivo',
        body: 'Dati e scatti restano dove li crei quando possibile. Niente account obbligatori per le funzioni di base.',
      },
      {
        title: 'Documentati',
        body: 'Guide, privacy e termini pubblici. Policy leggibili e aggiornate insieme alle app.',
      },
    ],
    cameraHighlights: [
      'Data, ora e posizione impresse sulla foto',
      'Coordinate stimate di un punto lontano',
      'Galleria e registro scatti sul dispositivo',
      'Funziona offline, senza account',
    ],
    sitacHighlights: [
      'Mappe condivise con un link',
      'Segni con orario e timeline',
      'Password opzionale',
      'Export in GeoJSON e PNG',
    ],
  },
}

const en: UiCopy = {
  skipToContent: 'Skip to content',
  homeAriaLabel: 'AIB home',
  productsNav: 'AIB products',
  languageAndTheme: 'Language and theme',
  languageLabel: 'Language',
  languageSelect: 'Select language',
  languagesAvailable: 'Available languages',
  themeLabel: 'Theme',
  themeSelect: 'Select theme',
  themesAvailable: 'Available themes',
  themeSystem: 'Auto',
  themeLight: 'Light',
  themeDark: 'Dark',
  footerNav: 'Navigation',
  footerContacts: 'Contact',
  footerUnaffiliated: 'Not affiliated with public agencies.',
  siteTagline: 'Independent tools for wildfire response',
  opensInNewTab: 'opens in a new tab',
  cameraSubnav: 'AIB Camera secondary navigation',
  sitacSubnav: 'AIB SITAC secondary navigation',
  demo: {
    note: 'Sample data.',
    place: 'Sample location · Liguria',
  },
  phone: {
    label: 'AIB Camera, interactive demo',
    flash: 'Flash',
    shutter: 'Take photo',
    taken: 'Photo taken',
    zoom: 'Zoom',
    photos: 'Photos',
    photo: 'Photo {n} of {total}',
    openLastPhoto: 'Open last photo',
    back: 'Back to the camera',
  },
  photos: {
    label: 'Photo',
    cropped: 'cropped',
    publicDomain: 'public domain',
    stampAlt:
      'The AIB Camera stamp is at the top: date, time, coordinates, sensor readings and place.',
    alt: {
      tuscolo: 'Smoke from a wildfire on a hillside.',
      genoa:
        'At night, a line of fire along the ridge above the houses of Genoa.',
      lasConchas: 'Flames along a ridge under a large cloud of smoke.',
      smokeColumn: 'Column of smoke above a wooded ridge at sunset.',
    },
  },
  hub: {
    metaTitle: 'AIB. Tools for the field.',
    metaDescription:
      'AIB Camera and AIB SITAC: field camera and tactical map for wildfire response.',
    title: 'Capture the point.\nShare the map.',
    description:
      'Two independent tools for wildfire response: a camera that stamps place and time, and a tactical map you update together.',
    cameraTitle: 'Every photo knows where and when',
    sitacTitle: 'The incident, mark by mark',
    cameraBody:
      'A camera that prints date, time and position on every shot. Use it to document a fire, share the photo or read the coordinates to responders (e.g. 112). It is in testing: do not rely on it in a real emergency.',
    sitacBody:
      'A tactical map you draw together. Every mark has a time, and the timeline replays the incident from the start. It is a test version, not for real emergencies.',
    discoverCamera: 'Explore AIB Camera',
    discoverSitac: 'Explore AIB SITAC',
    guide: 'Guide',
    openApp: 'Try the app',
    principlesTitle: 'How they’re built',
    principlesLead: 'Two independent projects, one set of rules.',
    principles: [
      {
        title: 'Built for the field',
        body: 'Work on phone and desktop, even on poor networks. Priority on clarity and speed.',
      },
      {
        title: 'On device',
        body: 'Data and shots stay where you create them when possible. No required accounts for core features.',
      },
      {
        title: 'Documented',
        body: 'Public guides, privacy, and terms. Policies you can read, kept in sync with the apps.',
      },
    ],
    cameraHighlights: [
      'Date, time and position on the photo',
      'Estimated coordinates of a distant point',
      'On-device gallery and capture log',
      'Works offline, no account',
    ],
    sitacHighlights: [
      'Maps shared with a link',
      'Marks with times and a timeline',
      'Optional password',
      'GeoJSON and PNG export',
    ],
  },
}

const catalogs: Record<AibLocale, UiCopy> = { it, en }

export function uiCopy(locale: AibLocale): UiCopy {
  return catalogs[locale] ?? catalogs.it
}

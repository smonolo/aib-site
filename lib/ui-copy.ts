import type { ConsentChoice } from '@/lib/consent'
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
  footerSite: string
  footerPrivacy: string
  footerSource: string
  footerSiteCommit: string
  footerBrand: string
  footerUnaffiliated: string
  footerAbout: string
  opensInNewTab: string
  cameraSubnav: string
  sitacSubnav: string
  demo: {
    note: string
    place: string
  }
  phone: {
    label: string
    tabs: string
    camera: string
    map: string
    settings: string
    mapAlt: string
    saveMap: string
    mapSaved: string
    copy: string
    copied: string
    openInMaps: string
    today: string
    themeSystem: string
    permissions: string
    location: string
    allowed: string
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
  consent: {
    title: string
    body: string
    details: string
    current: Record<ConsentChoice, string>
    accept: string
    reject: string
    settings: string
    policyLink: string
    appPolicyNote: string
  }
  notFound: {
    title: string
    body: string
    home: string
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
  homeAriaLabel: 'OpenAIB, pagina iniziale',
  productsNav: 'Prodotti OpenAIB',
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
  footerSite: 'Sito',
  footerPrivacy: 'Privacy e cookie',
  footerSource: 'Codice sorgente',
  footerSiteCommit: 'Sito:',
  footerBrand: 'Marchio',
  footerUnaffiliated: 'Non affiliato a enti pubblici.',
  footerAbout:
    'AIB sta per antincendio boschivo. Strumenti indipendenti per chi lavora sul terreno.',
  opensInNewTab: 'si apre in una nuova scheda',
  cameraSubnav: 'Navigazione secondaria AIB Camera',
  sitacSubnav: 'Navigazione secondaria AIB SITAC',
  demo: {
    note: 'Dati di esempio.',
    place: 'Località di esempio · Liguria',
  },
  phone: {
    label: 'AIB Camera, demo interattiva',
    tabs: 'Schede dell’app',
    camera: 'Fotocamera',
    map: 'Mappa',
    settings: 'Impostazioni',
    mapAlt: 'Mappa di esempio con la tua posizione e il timbro.',
    saveMap: 'Salva come foto',
    mapSaved: 'Salvata in Foto',
    copy: 'Copia',
    copied: 'Informazioni copiate',
    openInMaps: 'Mappe',
    today: 'Oggi',
    themeSystem: 'Sistema',
    permissions: 'Permessi',
    location: 'Posizione',
    allowed: 'Consentito',
    flash: 'Flash',
    shutter: 'Scatta foto',
    taken: 'Foto scattata',
    zoom: 'Zoom',
    photos: 'Foto',
    photo: 'Foto {n} di {total}',
    openLastPhoto: 'Apri ultima foto',
    back: 'Indietro',
  },
  photos: {
    label: 'Foto',
    cropped: 'ritagliata',
    publicDomain: 'pubblico dominio',
    stampAlt:
      'In alto il timbro di AIB Camera: data, ora, coordinate, letture dei sensori e luogo.',
    alt: {
      simiValley:
        'Un fronte di fiamme risale un crinale sotto dense nubi di fumo.',
      lasConchas: 'Fiamme lungo un crinale sotto una grande nube di fumo.',
      smokeColumn: 'Colonna di fumo sopra un crinale boscoso al tramonto.',
    },
  },
  consent: {
    title: 'Cookie statistici',
    body: 'Con il tuo consenso usiamo Google Analytics per capire quali pagine sono utili. Se rifiuti, il sito funziona allo stesso modo.',
    details: 'Dettagli sui cookie',
    current: {
      granted: 'Scelta attuale: accettati.',
      denied: 'Scelta attuale: rifiutati.',
    },
    accept: 'Accetta',
    reject: 'Rifiuta',
    settings: 'Preferenze cookie',
    policyLink: 'Privacy e cookie del sito',
    appPolicyNote:
      'Questa informativa riguarda l’app. Per il sito aib.smnl.dev vedi',
  },
  notFound: {
    title: 'Pagina non trovata',
    body: 'L’indirizzo potrebbe essere sbagliato o la pagina è stata spostata.',
    home: 'Torna alla home',
  },
  hub: {
    metaTitle: 'OpenAIB: app indipendenti per l’antincendio boschivo',
    metaDescription:
      'AIB Camera imprime data, ora e coordinate GPS sulle foto. AIB SITAC è una mappa tattica condivisa, in versione di prova. Strumenti non ufficiali.',
    title: 'Fotografa il punto.\nCondividi la mappa.',
    description:
      'Due strumenti indipendenti per l’antincendio boschivo: una fotocamera che timbra posizione e ora, una mappa tattica da aggiornare insieme.',
    cameraTitle: 'Ogni foto sa dove e quando',
    sitacTitle: 'L’intervento, segno dopo segno',
    cameraBody:
      'Una fotocamera che imprime data, ora e posizione su ogni scatto. Per documentare un incendio, condividere la foto o leggere le coordinate a chi risponde (ad es. 112). È su App Store per iPhone e arriverà presto su Android.',
    sitacBody:
      'Una mappa tattica da disegnare insieme. Ogni segno ha un orario, e la timeline fa ripercorrere l’intervento dall’inizio. È una versione di prova, non per emergenze reali.',
    discoverCamera: 'Scopri AIB Camera',
    discoverSitac: 'Scopri AIB SITAC',
    guide: 'Guida',
    openApp: 'Prova l’app',
    principlesTitle: 'Fatti per il terreno',
    principlesLead: 'Due strumenti diversi, con le stesse tre regole.',
    principles: [
      {
        title: 'Si leggono al volo',
        body: 'Poche funzioni e comandi chiari, da usare all’aperto e di fretta.',
      },
      {
        title: 'Si aprono e basta',
        body: 'Camera funziona senza account e le foto restano sul telefono. Le mappe di SITAC stanno online, con una password se la vuoi: l’account serve solo per crearle.',
      },
      {
        title: 'Dicono cosa fanno',
        body: 'Guide, privacy e termini sono scritti per essere letti e aggiornati insieme alle app. Anche il codice sorgente è pubblico.',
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
  homeAriaLabel: 'OpenAIB home',
  productsNav: 'OpenAIB products',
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
  footerSite: 'Site',
  footerPrivacy: 'Privacy and cookies',
  footerSource: 'Source code',
  footerSiteCommit: 'Site:',
  footerBrand: 'Brand',
  footerUnaffiliated: 'Not affiliated with public agencies.',
  footerAbout:
    'AIB is short for antincendio boschivo, Italian for wildfire fighting. Independent tools for people on the ground.',
  opensInNewTab: 'opens in a new tab',
  cameraSubnav: 'AIB Camera secondary navigation',
  sitacSubnav: 'AIB SITAC secondary navigation',
  demo: {
    note: 'Sample data.',
    place: 'Sample location · Liguria',
  },
  phone: {
    label: 'AIB Camera, interactive demo',
    tabs: 'App tabs',
    camera: 'Camera',
    map: 'Map',
    settings: 'Settings',
    mapAlt: 'Sample map with your position and the stamp.',
    saveMap: 'Save as photo',
    mapSaved: 'Saved to Photos',
    copy: 'Copy',
    copied: 'Copied to clipboard',
    openInMaps: 'Maps',
    today: 'Today',
    themeSystem: 'System',
    permissions: 'Permissions',
    location: 'Location',
    allowed: 'Allowed',
    flash: 'Flash',
    shutter: 'Take photo',
    taken: 'Photo taken',
    zoom: 'Zoom',
    photos: 'Photos',
    photo: 'Photo {n} of {total}',
    openLastPhoto: 'Open last photo',
    back: 'Back',
  },
  photos: {
    label: 'Photo',
    cropped: 'cropped',
    publicDomain: 'public domain',
    stampAlt:
      'The AIB Camera stamp is at the top: date, time, coordinates, sensor readings and place.',
    alt: {
      simiValley:
        'A wall of flames climbs a ridge under dense clouds of smoke.',
      lasConchas: 'Flames along a ridge under a large cloud of smoke.',
      smokeColumn: 'Column of smoke above a wooded ridge at sunset.',
    },
  },
  consent: {
    title: 'Analytics cookies',
    body: 'With your consent, we use Google Analytics to see which pages are useful. If you reject, the site works just the same.',
    details: 'Cookie details',
    current: {
      granted: 'Current choice: accepted.',
      denied: 'Current choice: rejected.',
    },
    accept: 'Accept',
    reject: 'Reject',
    settings: 'Cookie preferences',
    policyLink: 'Site privacy and cookies',
    appPolicyNote:
      'This policy is about the app. For the aib.smnl.dev site, see',
  },
  notFound: {
    title: 'Page not found',
    body: 'The address may be wrong, or the page has moved.',
    home: 'Back to home',
  },
  hub: {
    metaTitle: 'OpenAIB: independent apps for wildfire response',
    metaDescription:
      'AIB Camera stamps date, time and GPS coordinates on photos. AIB SITAC is a shared tactical map, in testing. Unofficial tools.',
    title: 'Capture the point.\nShare the map.',
    description:
      'Two independent tools for wildfire response: a camera that stamps place and time, and a tactical map you update together.',
    cameraTitle: 'Every photo knows where and when',
    sitacTitle: 'The incident, mark by mark',
    cameraBody:
      'A camera that prints date, time and position on every shot. Use it to document a fire, share the photo or read the coordinates to responders (e.g. 112). It is on the App Store for iPhone and coming soon to Android.',
    sitacBody:
      'A tactical map you draw together. Every mark has a time, and the timeline replays the incident from the start. It is a test version, not for real emergencies.',
    discoverCamera: 'Explore AIB Camera',
    discoverSitac: 'Explore AIB SITAC',
    guide: 'Guide',
    openApp: 'Try the app',
    principlesTitle: 'Made for the ground',
    principlesLead: 'Two different tools that follow the same three rules.',
    principles: [
      {
        title: 'Readable at a glance',
        body: 'Few features and clear controls, for use outdoors and in a hurry.',
      },
      {
        title: 'Open and go',
        body: 'Camera needs no account and photos stay on your phone. SITAC maps are online, with a password if you want one: you only need an account to create them.',
      },
      {
        title: 'Clear about what they do',
        body: 'Guides, privacy and terms are written to be read and updated along with the apps. The source code is public too.',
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

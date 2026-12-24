import type { AibLocale } from '@/lib/locale'
import { GA_COOKIES } from '@/lib/site'

const analyticsCookies = GA_COOKIES.join(', ')

const it = {
  title: 'Privacy e cookie del sito',
  description:
    'Quali dati usa il sito aib.smnl.dev, quali cookie statistici chiede di attivare e come cambiare scelta.',
  updated: 'Ultimo aggiornamento: 24 dicembre 2026',
  intro:
    'Questa pagina riguarda solo il sito aib.smnl.dev. Le app hanno le loro informative:',
  introAnd: 'e',
  summaryTitle: 'In sintesi',
  summary: [
    'Senza il tuo consenso il sito non carica Google Analytics e non salva cookie statistici.',
    'Rifiutare non cambia nulla nell’uso del sito.',
    'Puoi cambiare idea in qualsiasi momento. La scelta vale 6 mesi, poi viene richiesta.',
    'Non ci sono pubblicità né profilazione.',
  ],
  storageTitle: 'Cosa viene salvato nel browser',
  storage: [
    {
      name: 'aib-site-theme',
      body: 'Il tema che hai scelto. Tecnico, in localStorage: resta finché non cancelli i dati del sito.',
    },
    {
      name: 'aib-site-consent',
      body: 'La tua scelta sui cookie e la data. Tecnico, in localStorage: vale 6 mesi.',
    },
    {
      name: analyticsCookies,
      body: 'Cookie di Google Analytics per contare visite e pagine viste. Solo con il tuo consenso: durano 6 mesi e vengono cancellati se lo revochi.',
    },
  ],
  analyticsTitle: 'Google Analytics',
  analytics: [
    'Se accetti, Google Ireland Limited riceve le pagine visitate, il tipo di dispositivo e browser, la zona approssimativa e un identificativo casuale. Serve a capire quali pagine sono utili.',
    'La base giuridica è il consenso. I dati possono essere trattati anche negli Stati Uniti, da Google LLC, nell’ambito del Data Privacy Framework UE-USA. In Google Analytics i dati legati all’identificativo restano al massimo 14 mesi.',
  ],
  googleLink: 'Come Google usa i dati',
  hostingTitle: 'Hosting',
  hosting:
    'Il sito è ospitato da Vercel, che per consegnare le pagine e proteggere il servizio tratta dati tecnici come l’indirizzo IP. La base giuridica è il legittimo interesse a far funzionare il sito in sicurezza.',
  rightsTitle: 'I tuoi diritti',
  rights:
    'Il titolare del trattamento è Stefano Monolo. Puoi chiedere accesso, rettifica, cancellazione, limitazione o portabilità dei dati e opporti al trattamento scrivendo all’indirizzo qui sotto. Puoi anche presentare un reclamo al Garante per la protezione dei dati personali.',
  choiceTitle: 'La tua scelta',
  choice: 'Apri le preferenze per accettare, rifiutare o revocare il consenso.',
}

const en: typeof it = {
  title: 'Site privacy and cookies',
  description:
    'What data the aib.smnl.dev site uses, which analytics cookies it asks to enable, and how to change your choice.',
  updated: 'Last updated: 24 December 2026',
  intro:
    'This page is only about the aib.smnl.dev site. The apps have their own policies:',
  introAnd: 'and',
  summaryTitle: 'In short',
  summary: [
    'Without your consent, the site does not load Google Analytics or store analytics cookies.',
    'Rejecting changes nothing in how the site works.',
    'You can change your mind at any time. Your choice lasts 6 months, then the site asks again.',
    'There is no advertising or profiling.',
  ],
  storageTitle: 'What is stored in your browser',
  storage: [
    {
      name: 'aib-site-theme',
      body: 'The theme you chose. Technical, in localStorage: kept until you clear the site’s data.',
    },
    {
      name: 'aib-site-consent',
      body: 'Your cookie choice and its date. Technical, in localStorage: valid for 6 months.',
    },
    {
      name: analyticsCookies,
      body: 'Google Analytics cookies that count visits and page views. Only with your consent: they last 6 months and are deleted if you withdraw it.',
    },
  ],
  analyticsTitle: 'Google Analytics',
  analytics: [
    'If you accept, Google Ireland Limited receives the pages you visit, your device and browser type, your approximate area and a random identifier. This helps show which pages are useful.',
    'The legal basis is consent. Data may also be processed in the United States by Google LLC, under the EU-US Data Privacy Framework. In Google Analytics, data linked to the identifier is kept for at most 14 months.',
  ],
  googleLink: 'How Google uses data',
  hostingTitle: 'Hosting',
  hosting:
    'The site is hosted by Vercel, which processes technical data such as your IP address to deliver pages and protect the service. The legal basis is the legitimate interest in running the site securely.',
  rightsTitle: 'Your rights',
  rights:
    'The data controller is Stefano Monolo. You can ask to access, correct, delete, restrict or port your data, and object to its processing, by writing to the address below. You can also lodge a complaint with the Italian data protection authority (Garante) or the one in your country.',
  choiceTitle: 'Your choice',
  choice: 'Open the preferences to accept, reject or withdraw consent.',
}

export function cookiesCopy(locale: AibLocale) {
  return locale === 'en' ? en : it
}

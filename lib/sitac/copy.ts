import type { AibLocale } from '@/lib/locale'
import { products } from '@/lib/site'

const it = {
  nav: {
    home: 'AIB SITAC',
    homeAria: 'AIB SITAC: home',
    guide: 'Guida',
    privacy: 'Privacy',
    terms: 'Termini',
    openApp: 'Prova l’app',
  },
  footer: {
    brand: 'AIB SITAC',
  },
  symbols: {
    hotspot: 'Hotspot',
    active_front: 'Fronte attivo',
    burned_area: 'Area bruciata',
    water_point: 'Punto acqua',
    lookout: 'Osservatorio',
    command_post: 'Posto di comando',
    vehicle: 'Mezzo',
    squad: 'Squadra',
    road_closed: 'Strada chiusa',
    wind: 'Vento',
  },
  symbolInfo: {
    close: 'Chiudi',
    previous: 'Simbolo precedente',
    next: 'Simbolo successivo',
    mapAlt: '{symbol} sulla mappa dell’intervento di esempio.',
    purposeTitle: 'A cosa serve',
    howTitle: 'Come si usa',
    drawnAs: {
      point: 'Si disegna come punto',
      line: 'Si disegna come linea',
      arrow: 'Si disegna come freccia',
      polygon: 'Si disegna come area',
    },
    purpose: {
      hotspot: 'Segna un punto caldo o un focolaio.',
      active_front: 'Indica la direzione del fronte attivo.',
      burned_area: 'Segna il perimetro dell’area già bruciata.',
      water_point: 'Segna un punto acqua o di rifornimento.',
      lookout: 'Segna un osservatorio o punto di vista.',
      command_post: 'Segna il posto di comando.',
      vehicle: 'Segna la posizione di un mezzo.',
      squad: 'Segna la posizione di una squadra.',
      road_closed: 'Segna un tratto di strada chiusa.',
      wind: 'Indica la direzione del vento.',
    },
    how: {
      point: 'Tocca la mappa per posizionarlo, anche sopra un’area.',
      line: 'Tocca per aggiungere i punti della linea. Doppio tocco o «Termina» per chiudere.',
      arrow:
        'Tocca l’inizio e la punta della freccia, con più punti se serve. Doppio tocco o «Termina» per chiudere.',
      polygon:
        'Tocca i vertici dell’area. Doppio tocco o «Termina» per chiudere.',
    },
  },
  demo: {
    mapAlt:
      'Mappa di esempio di un incendio boschivo con simboli tattici su curve di livello, strada e invaso.',
    timeline: 'Timeline dell’intervento di esempio',
    visibleMarks: 'Simboli visibili',
    previous: 'Segno precedente',
    next: 'Segno successivo',
    replay: 'Rivedi l’intervento',
    pause: 'Metti in pausa',
  },
  scenario: {
    alt: 'Mappa di esempio di un incendio più esteso: due fronti attivi, un focolaio oltre la strada chiusa, squadre e mezzi divisi in due settori e un’area di attesa, con frecce, forme ed etichette di testo.',
    labels: {
      eastSector: 'Settore Est',
      southSector: 'Settore Sud',
      secondSquad: 'Squadra 2 · 16:40',
      stagingArea: 'Area di attesa',
    },
  },
  home: {
    metaTitle: 'AIB SITAC: mappa tattica condivisa per incendi boschivi',
    description:
      'Disegna simboli, aree e frecce su una mappa condivisa e ripercorri l’intervento. Dal browser, anche senza account. Versione di prova, non per emergenze reali.',
    lead: 'La situazione tattica (SITAC) di un incendio boschivo, disegnata insieme su una mappa.',
    status: 'Versione di prova: non usarla per gestire emergenze reali.',
    intro1:
      'Disegna simboli, aree e frecce su una mappa condivisa. Ogni segno ha un orario, così puoi ripercorrere come si è evoluto l’intervento.',
    intro2:
      'Chiunque può provarla dal browser, su telefono e computer. L’account è facoltativo: senza, gli interventi durano 7 giorni; con un account li conservi.',
    symbolsTitle: 'Una legenda per tutti',
    symbolsLead:
      'Dieci simboli tattici, più frecce, forme e testo libero. Toccane uno per vedere cosa significa e come appare sulla mappa.',
    featuresLabel: 'Dal primo segno all’export',
    features: [
      {
        title: 'Mappe condivise',
        body: 'Crea un intervento e invia il link. Chi lo apre può vedere e disegnare; per limitare l’accesso, imposta una password.',
      },
      {
        title: 'Chi, cosa e quando',
        body: 'Ogni segno aggiunto, spostato o rimosso resta nello storico, con l’orario e il nome di chi l’ha fatto.',
      },
      {
        title: 'Timeline',
        body: 'Torna a qualsiasi momento dell’intervento e condividi il link a quel punto esatto.',
      },
      {
        title: 'Tempo reale ed export',
        body: 'Le modifiche degli altri compaiono sulla mappa da sole. Puoi esportare in GeoJSON o PNG.',
      },
    ],
    appCta: 'Prova l’app',
    guideTitle: 'Guida',
    guideBody:
      'Come creare un intervento, disegnare i simboli, usare la timeline e condividere la mappa.',
    guideLink: 'Leggi la guida',
    privacyTitle: 'Privacy',
    privacyBody:
      'Le mappe sono salvate online. Titolo e data di ogni intervento compaiono in un elenco pubblico; con una password, i segni restano visibili solo a chi la conosce.',
    privacyLink: 'Informativa privacy',
    termsTitle: 'Termini',
    termsBody:
      'Licenza, responsabilità e limiti d’uso. È una versione di prova e non sostituisce i canali di emergenza.',
    termsLink: 'Termini di utilizzo',
    contactsTitle: 'Contatti',
  },
  guide: {
    title: 'Guida: AIB SITAC',
    description:
      'Come usare AIB SITAC: creare un intervento, disegnare simboli e aree sulla mappa, scorrere la timeline, impostare una password ed esportare.',
    heading: 'Guida',
    lead: 'Guida breve per provare la mappa. L’interfaccia è in italiano; tema chiaro o scuro (predefinito: sistema).',
    status: 'Versione di prova: non usarla per gestire emergenze reali.',
    sections: [
      {
        title: '1. Crea o apri un intervento',
        paragraphs: [
          'Dalla home puoi creare un **Nuovo intervento** (titolo e password opzionale, minimo 4 caratteri se la imposti) oppure aprirne uno dall’elenco **Interventi**, con ricerca per titolo. L’elenco è pubblico: senza password, chiunque può aprire l’intervento e modificare la mappa.',
          'In creazione, se il browser lo consente, la mappa può centrarsi sulla tua posizione; altrimenti usa il centro predefinito. Se l’intervento ha già dei segni, all’apertura la mappa li inquadra tutti.',
          'Senza account, l’intervento viene eliminato dopo 7 giorni, o dopo 24 ore se non ha segni. Con un account non scade. Ogni intervento può contenere fino a 2.000 modifiche.',
          'L’account si crea da **Accedi** con email e password. In **I miei interventi** trovi quelli creati con l’account e puoi rinominarli, cambiarne la password o eliminarli; in **Impostazioni** cambi nome e password o elimini l’account. Se hai creato un intervento senza account, accedi dallo stesso browser e scegli **Salva nel mio account** nelle impostazioni dell’intervento, prima che scada. Per una password dimenticata scrivi a stefano@smnl.dev.',
          'Apri la stanza dal link o dall’elenco. Se è protetta, vedi la mappa (basemap) con un dialogo password obbligatorio: finché non sblocchi non partono richieste di dettaglio/eventi e gli strumenti restano disattivati. Dopo lo sblocco la password resta in sessionStorage del browser per quella stanza (si chiude con la sessione).',
        ],
      },
      {
        title: '2. Profilo (nome visualizzato)',
        paragraphs: [
          'In home: profilo nel pannello scuro, accanto a Informazioni e al controllo tema. Nella mappa: in fondo alla sidebar, profilo a sinistra e icona tema a destra.',
          'Imposta un nome (es. Sala / Caposquadra); è obbligatorio prima di aggiungere, spostare, modificare o rimuovere segni. Il nome resta in localStorage; quando disegni, sposti, modifichi o elimini un segno viene copiato sull’evento e compare nella timeline. Con un account, il nome completo scelto nelle impostazioni viene usato come nome.',
        ],
      },
      {
        title: '3. Sidebar: info, segni e azioni',
        paragraphs: [
          'Nella vista mappa non ci sono navbar/footer del sito. Su desktop: sidebar a sinistra e mappa a destra. Su telefono: mappa a tutto schermo e menu (☰) in alto a sinistra che apre la stessa sidebar a cassetto; scegliendo uno strumento il menu si chiude.',
          'Nella sidebar: logo (torna alla home), titolo intervento (lucchetto se protetto), poi «Cursore» e simboli (Freccia / Forma / Testo e tattici non ufficiali). In modalità cursore, tocca un segno per selezionarlo: un bordo bianco lo evidenzia. Il tocco sul vuoto deseleziona.',
          'Sotto: impostazioni, «Esporta», «Informazioni» (su aib.smnl.dev/sitac). In fondo: profilo e icona tema. Rinomina/password solo in «Ora»; se l’intervento appartiene a un account, solo da quell’account; altrimenti, se non ha una password, solo dal browser che lo ha creato.',
        ],
      },
      {
        title: '4. Controlli flottanti in basso',
        paragraphs: [
          'Al centro in basso sulla mappa: nome del tool o del segno selezionato, icona info (apre una finestra con a cosa serve e come si usa), «Termina» / «Annulla» mentre disegni una freccia o una forma, e «Sposta» / «Modifica» / «Elimina» quando hai un segno selezionato («Sposta» = trascina, poi «Termina» per salvare o «Annulla»; «Modifica» = cambia il testo di un’etichetta; «Elimina» con conferma; non mentre guardi uno step passato). «Termina» si attiva quando i punti bastano e la freccia accanto toglie l’ultimo punto; da tastiera, Esc annulla.',
        ],
      },
      {
        title: '5. Timeline flottante in alto',
        paragraphs: [
          'In alto sulla mappa (su telefono può andare su due righe): ogni aggiunta, spostamento, modifica testo o rimozione è uno step automatico. Usa lo slider, ← →, o «« / »» per inizio/fine (live). Lo step corrente va in ?step= nell’URL; «Copia link» include lo step che stai guardando. Su uno step passato gli strumenti sono disattivati: tocca «Torna a ora» per riprendere a modificare.',
        ],
      },
      {
        title: '6. Collaborazione e password',
        paragraphs: [
          'Stanze senza password: chiunque può aprirle dall’elenco, vedere e modificare la mappa; aggiornamenti live via SSE. Se viene aggiunta una password, le connessioni live si chiudono e serve sbloccare.',
          'Stanze con password: la mappa si apre in sola lettura con dialogo password non chiudibile; serve la password per caricare i dati, leggere eventi e modificare; gli aggiornamenti arrivano con polling. Non mettere la password nell’URL.',
        ],
      },
      {
        title: '7. Limiti e buon uso',
        paragraphs: [
          'È una versione di prova: usala con scenari di esempio, non per gestire emergenze reali. I segni possono essere stimati o incompleti. Non presentare la mappa come prodotto ufficiale.',
          'Per dettagli su dati e condizioni d’uso vedi Privacy e Termini.',
        ],
      },
    ],
    openApp: 'Prova l’app',
    seeAlsoBefore: 'Vedi anche',
    seeAlsoAnd: 'e',
  },
  privacy: {
    title: 'Informativa privacy: AIB SITAC',
    description:
      'Quali dati salva AIB SITAC, quali sono pubblici, cosa resta nel browser e come funziona la password opzionale.',
    heading: 'Privacy',
    updated: 'Ultimo aggiornamento: 26 dicembre 2026',
    intro:
      'AIB SITAC è uno strumento per mappe di situazione tattica su incendi boschivi: stanze condivise, segni con timestamp e timeline.',
    sourceBodyHtml: `Puoi controllare come l’app tratta i dati nel <a href="${products.sitac.repo}" class="aib-link">codice sorgente</a>, che è pubblico.`,
    summaryTitle: 'In sintesi',
    summary: [
      'Metadati dell’intervento e lo storico eventi (segni) sono salvati nel database PostgreSQL del prodotto quando crei o apri una stanza.',
      'L’elenco interventi in home (e l’API di elenco) è pubblico: per ogni stanza compaiono titolo, data di creazione (Europe/Rome), eventuale creatore e se è protetta da password; centro mappa e zoom delle stanze protette non sono esposti nell’elenco. Aprire o vedere i segni resta vincolato al link e, se impostata, alla password.',
      'Per evitare abusi, l’API tiene in memoria gli indirizzi IP dei visitatori per circa un giorno, per contare le richieste; non vengono salvati nel database.',
      'Gli interventi creati senza account vengono eliminati dopo 7 giorni, o dopo 24 ore se non hanno segni. Quelli di un account restano finché non elimini l’intervento o l’account.',
      'L’account è facoltativo. Se lo crei, salviamo email, nome completo (se lo imposti), hash della password, date di creazione e ultimo accesso. L’email non è pubblica e non viene usata per inviare messaggi; chi gestisce il servizio può vedere email, nome e interventi degli account.',
      'Puoi eliminare l’account dalle impostazioni: vengono eliminati anche tutti i suoi interventi. I segni che hai aggiunto a interventi di altri restano, con il nome che avevi.',
      'L’app non include SDK di analytics di default.',
      'Il nome visualizzato (profilo in home o in mappa) resta in localStorage del browser; alla creazione di un intervento può essere salvato come creatore (createdBy), e quando aggiungi, sposti, modifichi o rimuovi un segno viene copiato sull’evento come actorLabel.',
      'La preferenza di tema (sistema / chiaro / scuro) resta in localStorage se la cambi dal predefinito (sistema).',
      'Le tile della mappa arrivano da server HOT OSM / openstreetmap.fr, che possono vedere IP e coordinate delle tile richieste.',
      'Guida, Privacy e Termini dall’app si aprono sul sito aib.smnl.dev/sitac (niente copie in-app).',
    ],
    dataTitle: 'Dati trattati',
    colData: 'Dato',
    colWhere: 'Dove',
    colWhy: 'Perché',
    dataRows: [
      {
        data: 'Titolo, data creazione, eventuale creatore, indicatore «protetto» (elenco home / API)',
        where: 'Database (+ risposta API pubblica)',
        why: 'Ricerca e apertura stanze dalla home',
      },
      {
        data: 'Centro mappa e zoom iniziale',
        where: 'Database (solo dopo sblocco)',
        why: 'Aprire le stanze senza segni al centro giusto; redatti nell’elenco pubblico se protetta',
      },
      {
        data: 'Hash della password (opzionale)',
        where: 'Database',
        why: 'Proteggere lettura/modifica',
      },
      {
        data: 'Eventi mappa (geometrie, simboli, note, timestamp, nome attore)',
        where: 'Database',
        why: 'SITAC collaborativa e timeline',
      },
      {
        data: 'Nome visualizzato (profilo locale)',
        where: 'localStorage del browser',
        why: 'Creatore su nuovi interventi + etichetta sugli eventi',
      },
      {
        data: 'Chiave di chi crea l’intervento (casuale; nel database c’è solo l’hash)',
        where: 'localStorage del browser',
        why: 'Permettere a chi lo ha creato di rinominare un intervento aperto o impostare la password',
      },
      {
        data: 'Account facoltativo: email, nome completo, hash della password, date di creazione e ultimo accesso',
        where: 'Database',
        why: 'Accedere e conservare i propri interventi',
      },
      {
        data: 'Cookie di sessione (solo tecnico, dura 30 giorni; nel database c’è solo l’hash)',
        where: 'Browser, solo dopo l’accesso',
        why: 'Restare collegati all’account',
      },
      {
        data: 'Indirizzo IP del visitatore',
        where: 'Solo memoria dell’API',
        why: 'Limitare gli abusi',
      },
      {
        data: 'Preferenza tema (sistema / chiaro / scuro)',
        where: 'localStorage del browser',
        why: 'Ricordare il tema UI',
      },
      {
        data: 'Richieste tile mappa (zoom/x/y)',
        where: 'Server tile HOT OSM',
        why: 'Disegnare lo sfondo mappa',
      },
      {
        data: 'Password stanza (dopo lo sblocco)',
        where: 'sessionStorage del browser',
        why: 'Riaprire la stanza nella stessa sessione',
      },
    ],
    accessTitle: 'Accesso e password',
    access: [
      'Stanze aperte (senza password): chiunque può trovarle nell’elenco in home, vedere e modificare la mappa; solo l’account che le ha create, o il browser se sono state create senza account, può rinominarle o impostare una password; aggiornamenti live via Server-Sent Events. Se viene aggiunta una password, le connessioni live aperte vengono chiuse e serve sbloccare di nuovo.',
      'Stanze protette: l’UI chiede solo se la stanza è protetta (stesso flag dell’elenco home), poi mostra la shell mappa con dialogo password obbligatorio e non fa altre richieste (dettaglio, eventi, SSE) finché non sblocchi; ogni lettura/scrittura richiede la password solo come header HTTP X-Passphrase (mai nell’URL). L’API conserva un hash scrypt salato e limita i tentativi errati. Cambiare o togliere la password disconnette gli ascoltatori live di quella stanza.',
      'Dopo lo sblocco, la password resta in sessionStorage del browser per quella stanza (si chiude con la sessione); non viene messa nell’URL.',
      'Il nome profilo resta in localStorage; alla creazione può diventare createdBy, sugli eventi compare come actorLabel. La preferenza tema resta in localStorage (chiave aib-sitac-theme) se impostata.',
    ],
    shareTitle: 'Condivisioni ed export',
    shareBody:
      'Export GeoJSON / PNG e link condivisi escono dall’app secondo le regole degli strumenti in cui li salvi o inoltri (chat, email, file).',
    contactTitle: 'Contatto',
  },
  terms: {
    title: 'Termini di utilizzo: AIB SITAC',
    description:
      'Termini di utilizzo di AIB SITAC: strumento non ufficiale in versione di prova, licenza e uso responsabile.',
    heading: 'Termini di utilizzo',
    updated: 'Ultimo aggiornamento: 26 dicembre 2026',
    intro:
      'AIB SITAC è uno strumento di volontariato non ufficiale per la mappa tattica di incendi boschivi. Non sostituisce i numeri di emergenza, i canali ufficiali né i sistemi istituzionali.',
    items: [
      'È una versione di prova: non usarla per gestire emergenze reali. In caso di emergenza chiama il 112.',
      'I segni possono essere stimati, incompleti o non aggiornati.',
      'Non presentarlo (né le mappe) come prodotto ufficiale di autorità pubbliche.',
      `Il <a href="${products.sitac.repo}" class="aib-link">codice</a> è pubblico per trasparenza, ma <a href="${products.sitac.repo}/blob/main/LICENSE" class="aib-link">tutti i diritti sono riservati</a>: codice, nome e asset di brand non possono essere riutilizzati senza autorizzazione scritta.`,
      'Il servizio può cambiare, interrompersi o essere ritirato senza preavviso.',
      'Gli interventi creati senza account vengono eliminati dopo 7 giorni, o dopo 24 ore se non hanno segni. Interventi e account usati per abusi possono essere eliminati senza preavviso e la creazione è soggetta a limiti.',
      'Non abusare dell’API (scraping automatico, spam di stanze, tentativi di forzare la password).',
    ],
    contactTitle: 'Contatto',
  },
}

const en = {
  nav: {
    home: 'AIB SITAC',
    homeAria: 'AIB SITAC: home',
    guide: 'Guide',
    privacy: 'Privacy',
    terms: 'Terms',
    openApp: 'Try the app',
  },
  footer: {
    brand: 'AIB SITAC',
  },
  symbols: {
    hotspot: 'Hotspot',
    active_front: 'Active front',
    burned_area: 'Burned area',
    water_point: 'Water point',
    lookout: 'Lookout',
    command_post: 'Command post',
    vehicle: 'Vehicle',
    squad: 'Squad',
    road_closed: 'Road closed',
    wind: 'Wind',
  },
  symbolInfo: {
    close: 'Close',
    previous: 'Previous symbol',
    next: 'Next symbol',
    mapAlt: '{symbol} on the sample incident map.',
    purposeTitle: 'What it is for',
    howTitle: 'How to use it',
    drawnAs: {
      point: 'Drawn as a point',
      line: 'Drawn as a line',
      arrow: 'Drawn as an arrow',
      polygon: 'Drawn as an area',
    },
    purpose: {
      hotspot: 'Marks a hot spot or a new ignition.',
      active_front: 'Shows which way the active front is moving.',
      burned_area: 'Marks the perimeter of the area already burned.',
      water_point: 'Marks a water or refill point.',
      lookout: 'Marks a lookout or vantage point.',
      command_post: 'Marks the command post.',
      vehicle: 'Marks the position of a vehicle.',
      squad: 'Marks the position of a crew.',
      road_closed: 'Marks a closed stretch of road.',
      wind: 'Shows the wind direction.',
    },
    how: {
      point: 'Tap the map to place it, even on top of an area.',
      line: 'Tap to add points to the line. Double-tap or press “Termina” to finish.',
      arrow:
        'Tap the start and the tip of the arrow, with more points if needed. Double-tap or press “Termina” to finish.',
      polygon:
        'Tap the corners of the area. Double-tap or press “Termina” to finish.',
    },
  },
  demo: {
    mapAlt:
      'Sample wildfire map with tactical symbols over contour lines, a road and a reservoir.',
    timeline: 'Sample incident timeline',
    visibleMarks: 'Visible symbols',
    previous: 'Previous mark',
    next: 'Next mark',
    replay: 'Replay the incident',
    pause: 'Pause',
  },
  scenario: {
    alt: 'Sample map of a larger wildfire: two active fronts, a spot fire beyond the closed road, squads and vehicles split into two sectors and a staging area, with arrows, shapes and text labels.',
    labels: {
      eastSector: 'East sector',
      southSector: 'South sector',
      secondSquad: 'Squad 2 · 16:40',
      stagingArea: 'Staging area',
    },
  },
  home: {
    metaTitle: 'AIB SITAC: shared tactical map for wildfires',
    description:
      'Draw symbols, areas and arrows on a shared map and replay the incident. In the browser, with or without an account. Test version, not for real emergencies.',
    lead: 'The tactical situation (SITAC) of a wildfire, drawn together on one map.',
    status: 'Test version: do not use it to manage real emergencies.',
    intro1:
      'Draw symbols, areas and arrows on a shared map. Every mark has a time, so you can replay how the incident evolved.',
    intro2:
      'Anyone can try it in the browser, on phones and computers. An account is optional: without one, incidents last 7 days; with one, you keep them.',
    symbolsTitle: 'One legend for everyone',
    symbolsLead:
      'Ten tactical symbols, plus arrows, shapes and free text. Tap one to see what it means and how it looks on the map.',
    featuresLabel: 'From first mark to export',
    features: [
      {
        title: 'Shared maps',
        body: 'Create an incident and send the link. Anyone who opens it can view and draw; set a password to limit access.',
      },
      {
        title: 'Who, what and when',
        body: 'Every mark added, moved or removed stays in the history, with the time and the name of whoever did it.',
      },
      {
        title: 'Timeline',
        body: 'Go back to any moment of the incident and share a link to that exact point.',
      },
      {
        title: 'Live updates and export',
        body: 'Other people’s changes appear on the map on their own. Export as GeoJSON or PNG.',
      },
    ],
    appCta: 'Try the app',
    guideTitle: 'Guide',
    guideBody:
      'How to create an incident, draw symbols, use the timeline and share the map.',
    guideLink: 'Read the guide',
    privacyTitle: 'Privacy',
    privacyBody:
      'Maps are stored online. The title and date of every incident appear in a public list; with a password, only people who know it can see the marks.',
    privacyLink: 'Privacy policy',
    termsTitle: 'Terms',
    termsBody:
      'License, liability, and use limits. It is a test version and does not replace emergency channels.',
    termsLink: 'Terms of use',
    contactsTitle: 'Contact',
  },
  guide: {
    title: 'Guide: AIB SITAC',
    description:
      'How to use AIB SITAC: create an incident, draw symbols and areas on the map, move through the timeline, set a password and export.',
    heading: 'Guide',
    lead: 'Short guide to trying the map. The app UI is in Italian; light or dark theme (default: system).',
    status: 'Test version: do not use it to manage real emergencies.',
    sections: [
      {
        title: '1. Create or open an incident',
        paragraphs: [
          'From home you can create a **new incident** (title and optional password, minimum 4 characters if you set one) or open one from the **incident list**, searchable by title. The list is public: without a password, anyone can open the incident and edit the map.',
          'When creating, if the browser allows it, the map may center on your location; otherwise it uses the default center. If the incident already has marks, the map opens framed on all of them.',
          'Without an account, an incident is deleted after 7 days, or after 24 hours if it has no marks. With an account it does not expire. Each incident can hold up to 2,000 changes.',
          'Create an account from **Accedi** (sign in) with an email and password. **I miei interventi** (my incidents) lists the ones created with your account, where you can rename them, change their password or delete them; in **Impostazioni** (settings) you change your name and password or delete the account. If you created an incident without an account, sign in from the same browser and choose **Salva nel mio account** (save to my account) in the incident settings before it expires. If you forget your password, write to stefano@smnl.dev.',
          'Open the room from the link or the list. If it is protected, you see the map (basemap) with a required password dialog: until you unlock, detail/event requests do not run and tools stay disabled. After unlock, the password stays in the browser’s sessionStorage for that room (cleared when the session ends).',
        ],
      },
      {
        title: '2. Profile (display name)',
        paragraphs: [
          'On home: profile in the dark panel, next to Information and the theme control. In the map: at the bottom of the sidebar, profile on the left and theme icon on the right.',
          'Set a name (e.g. Dispatch / Crew lead); it is required before you add, move, edit, or remove marks. The name stays in localStorage; when you draw, move, edit, or delete a mark it is copied onto the event and shown on the timeline. With an account, the full name from your settings is used.',
        ],
      },
      {
        title: '3. Sidebar: info, marks, and actions',
        paragraphs: [
          'In map view there is no site navbar/footer. On desktop: sidebar on the left and map on the right. On phone: full-screen map and a menu (☰) top left that opens the same drawer sidebar; choosing a tool closes the menu.',
          'In the sidebar: logo (back to home), incident title (lock if protected), then “Cursor” and symbols (Arrow / Shape / Text and unofficial tactical icons). In cursor mode, tap a mark to select it: a white outline highlights it. Tap empty space to deselect.',
          'Below: settings, “Export”, “Information” (on aib.smnl.dev/sitac). At the bottom: profile and theme icon. Rename/password only in “Now”; if the incident belongs to an account, only from that account; otherwise, if it has no password, only from the browser that created it.',
        ],
      },
      {
        title: '4. Floating controls at the bottom',
        paragraphs: [
          'Center bottom on the map: name of the tool or selected mark, info icon (opens a window explaining what it does and how to use it), “Finish” / “Cancel” while drawing an arrow or shape, and “Move” / “Edit” / “Delete” when a mark is selected (“Move” = drag, then “Finish” to save or “Cancel”; “Edit” = change label text; “Delete” with confirmation; not while viewing a past step). “Finish” turns on once there are enough points, and the arrow next to it removes the last point; on a keyboard, Esc cancels.',
        ],
      },
      {
        title: '5. Floating timeline at the top',
        paragraphs: [
          'Top of the map (may wrap on two lines on phone): every add, move, text edit, or remove is an automatic step. Use the slider, ← →, or “« / »” for start/end (live). The current step goes in ?step= in the URL; “Copy link” includes the step you are viewing. On a past step the tools are turned off: tap “Torna a ora” (back to now) to edit again.',
        ],
      },
      {
        title: '6. Collaboration and password',
        paragraphs: [
          'Rooms without a password: anyone can open them from the list, view and edit the map; live updates via SSE. If a password is added, live connections close and you must unlock again.',
          'Password-protected rooms: the map opens read-only with a non-dismissable password dialog; the password is required to load data, read events, and edit; updates arrive via polling. Do not put the password in the URL.',
        ],
      },
      {
        title: '7. Limits and good practice',
        paragraphs: [
          'This is a test version: use it with sample scenarios, not to manage real emergencies. Marks may be estimated or incomplete. Do not present the map as an official product.',
          'For details on data and conditions of use, see Privacy and Terms.',
        ],
      },
    ],
    openApp: 'Try the app',
    seeAlsoBefore: 'See also',
    seeAlsoAnd: 'and',
  },
  privacy: {
    title: 'Privacy policy: AIB SITAC',
    description:
      'What data AIB SITAC stores, what is public, what stays in the browser and how the optional password works.',
    heading: 'Privacy',
    updated: 'Last updated: 26 December 2026',
    intro:
      'AIB SITAC is a tool for tactical situation maps on wildfires: shared rooms, timestamped marks, and a timeline.',
    sourceBodyHtml: `You can check how the app handles data in the <a href="${products.sitac.repo}" class="aib-link">source code</a>, which is public.`,
    summaryTitle: 'In brief',
    summary: [
      'Incident metadata and event history (marks) are stored in the product PostgreSQL database when you create or open a room.',
      'The incident list on home (and the list API) is public: for each room you see title, creation date (Europe/Rome), optional creator, and whether it is password-protected; map center and zoom for protected rooms are not exposed in the list. Opening or viewing marks still requires the link and, if set, the password.',
      'To prevent abuse, the API keeps visitors’ IP addresses in memory for about a day to count requests; they are not saved in the database.',
      'Incidents created without an account are deleted after 7 days, or after 24 hours if they have no marks. Those of an account stay until you delete the incident or the account.',
      'An account is optional. If you create one, we store your email, full name (if you set it), password hash, and creation and last sign-in dates. The email is not public and is not used to send messages; the service operator can see the email, name and incidents of accounts.',
      'You can delete the account from its settings: all its incidents are deleted too. Marks you added to other people’s incidents stay, with the name you had.',
      'The app includes no analytics SDK by default.',
      'The display name (profile on home or in the map) stays in the browser’s localStorage; when creating an incident it may be saved as creator (createdBy), and when you add, move, edit, or remove a mark it is copied onto the event as actorLabel.',
      'Theme preference (system / light / dark) stays in localStorage if you change it from the default (system).',
      'Map tiles come from HOT OSM / openstreetmap.fr servers, which may see your IP and the coordinates of requested tiles.',
      'Guide, Privacy, and Terms from the app open on aib.smnl.dev/sitac (no in-app copies).',
    ],
    dataTitle: 'Data processed',
    colData: 'Data',
    colWhere: 'Where',
    colWhy: 'Why',
    dataRows: [
      {
        data: 'Title, creation date, optional creator, “protected” indicator (home list / API)',
        where: 'Database (+ public API response)',
        why: 'Search and open rooms from home',
      },
      {
        data: 'Map center and initial zoom',
        where: 'Database (only after unlock)',
        why: 'Open rooms without marks at the right center; redacted in the public list if protected',
      },
      {
        data: 'Password hash (optional)',
        where: 'Database',
        why: 'Protect read/write access',
      },
      {
        data: 'Map events (geometries, symbols, notes, timestamps, actor name)',
        where: 'Database',
        why: 'Collaborative SITAC and timeline',
      },
      {
        data: 'Display name (local profile)',
        where: 'Browser localStorage',
        why: 'Creator on new incidents + label on events',
      },
      {
        data: 'Incident creator key (random; only its hash is in the database)',
        where: 'Browser localStorage',
        why: 'Let the creator rename an open incident or set its password',
      },
      {
        data: 'Optional account: email, full name, password hash, creation and last sign-in dates',
        where: 'Database',
        why: 'Sign in and keep your own incidents',
      },
      {
        data: 'Session cookie (strictly technical, lasts 30 days; only its hash is in the database)',
        where: 'Browser, only after signing in',
        why: 'Stay signed in to the account',
      },
      {
        data: 'Visitor IP address',
        where: 'API memory only',
        why: 'Limit abuse',
      },
      {
        data: 'Theme preference (system / light / dark)',
        where: 'Browser localStorage',
        why: 'Remember UI theme',
      },
      {
        data: 'Map tile requests (zoom/x/y)',
        where: 'HOT OSM tile server',
        why: 'Draw the map background',
      },
      {
        data: 'Room password (after unlock)',
        where: 'Browser sessionStorage',
        why: 'Reopen the room in the same session',
      },
    ],
    accessTitle: 'Access and password',
    access: [
      'Open rooms (no password): anyone can find them in the home list, view and edit the map; only the account that created them, or the browser if they were created without one, can rename them or set a password; live updates via Server-Sent Events. If a password is added, open live connections are closed and you must unlock again.',
      'Protected rooms: the UI only checks whether the room is protected (same flag as the home list), then shows the map shell with a required password dialog and makes no other requests (detail, events, SSE) until you unlock; every read/write sends the password only as the HTTP X-Passphrase header (never in the URL). The API stores a salted scrypt hash and limits failed attempts. Changing or removing the password disconnects live listeners for that room.',
      'After unlock, the password stays in the browser’s sessionStorage for that room (cleared when the session ends); it is not put in the URL.',
      'The profile name stays in localStorage; on creation it may become createdBy, on events it appears as actorLabel. Theme preference stays in localStorage (key aib-sitac-theme) if set.',
    ],
    shareTitle: 'Sharing and export',
    shareBody:
      'GeoJSON / PNG export and shared links leave the app under the rules of whatever tools you save or forward them to (chat, email, files).',
    contactTitle: 'Contact',
  },
  terms: {
    title: 'Terms of use: AIB SITAC',
    description:
      'AIB SITAC terms of use: an unofficial tool in testing, its license and responsible use.',
    heading: 'Terms of use',
    updated: 'Last updated: 26 December 2026',
    intro:
      'AIB SITAC is an unofficial volunteer tool for wildfire tactical mapping. It does not replace emergency numbers, official channels, or institutional systems.',
    items: [
      'This is a test version: do not use it to manage real emergencies. In an emergency, call 112.',
      'Marks may be estimated, incomplete, or out of date.',
      'Do not present it (or the maps) as an official product of public authorities.',
      `The <a href="${products.sitac.repo}" class="aib-link">code</a> is public for transparency, but <a href="${products.sitac.repo}/blob/main/LICENSE" class="aib-link">all rights are reserved</a>: the code, name, and brand assets may not be reused without written permission.`,
      'The service may change, stop, or be withdrawn without notice.',
      'Incidents created without an account are deleted after 7 days, or after 24 hours if they have no marks. Incidents and accounts used for abuse may be deleted without notice, and creation limits apply.',
      'Do not abuse the API (automated scraping, room spam, password-guessing attempts).',
    ],
    contactTitle: 'Contact',
  },
}

export type SitacCopy = typeof it

export function aibSitacCopy(locale: AibLocale): SitacCopy {
  return locale === 'en' ? en : it
}

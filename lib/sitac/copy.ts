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
      'Disegna simboli, aree e frecce su una mappa condivisa e ripercorri l’intervento. Dal browser, senza installare nulla. Versione di prova, non per emergenze reali.',
    lead: 'La situazione tattica (SITAC) di un incendio boschivo, disegnata insieme su una mappa.',
    status: 'Versione di prova: non usarla per gestire emergenze reali.',
    intro1:
      'Disegna simboli, aree e frecce su una mappa condivisa. Ogni segno ha un orario, così puoi ripercorrere come si è evoluto l’intervento.',
    intro2:
      'Chiunque può provarla dal browser, su telefono e computer. Per creare un intervento serve un account; per collaborare basta il link.',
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
        body: 'Le modifiche degli altri compaiono sulla mappa da sole. Puoi esportare la situazione in GeoJSON o PNG e lo storico dei segni in un file di testo.',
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
    lead: 'Guida breve per provare la mappa. L’interfaccia è in italiano e in inglese, con tema chiaro o scuro: si cambiano in fondo a ogni pagina.',
    status: 'Versione di prova: non usarla per gestire emergenze reali.',
    sections: [
      {
        title: '1. Crea o apri un intervento',
        paragraphs: [
          'La home è l’elenco **Interventi**, con ricerca per titolo: aprine uno oppure premi **Nuovo intervento**, accedi se non l’hai già fatto e scegli titolo e password (opzionale, minimo 4 caratteri). L’elenco è pubblico: senza password, chiunque può aprire l’intervento e modificare la mappa.',
          'In creazione, se il browser lo consente, la mappa può centrarsi sulla tua posizione; altrimenti usa il centro predefinito. Se l’intervento ha già dei segni, all’apertura la mappa li inquadra tutti.',
          'Gli interventi non scadono. Ogni intervento può contenere fino a 2.000 modifiche.',
          'L’account si crea da **Accedi** con nome completo, email e password (almeno 10 caratteri), oppure con **Continua con Google**. Se la tua email ha già un account, la prima volta ti viene chiesta la sua password per collegarlo. Usa un’email che leggi davvero: serve per recuperare la password. In **I miei interventi** trovi quelli che hai creato e puoi rinominarli, cambiarne la password o eliminarli; in **Impostazioni**, nel menu con il tuo nome in alto a destra, cambi nome e password o elimini l’account, insieme a tutti i suoi interventi. Se in passato hai creato un intervento senza account, aprilo dallo stesso browser e scegli **Salva nel mio account** nelle sue impostazioni. Se dimentichi la password, premi **Password dimenticata?** nella pagina di accesso: riceverai all’email dell’account un link per sceglierne una nuova, valido 24 ore. Le richieste sono gestite a mano, quindi può volerci un po’.',
          'Apri la stanza dal link o dall’elenco. Se è protetta, vedi la mappa (basemap) con un dialogo password obbligatorio: finché non sblocchi non partono richieste di dettaglio/eventi e gli strumenti restano disattivati. Dopo lo sblocco la password resta in sessionStorage del browser per quella stanza (si chiude con la sessione).',
        ],
      },
      {
        title: '2. Il tuo nome',
        paragraphs: [
          'Ogni segno porta il nome di chi lo ha aggiunto, visibile nella timeline. Con un account è sempre il nome completo, che cambi in **Impostazioni**.',
          'Senza account puoi collaborare lo stesso: al primo segno ti viene chiesto un nome (es. Sala / Caposquadra), che resta salvato nel browser. Lo cambi da **Il tuo nome**, in fondo alla barra laterale della mappa.',
        ],
      },
      {
        title: '3. Sidebar: info, segni e azioni',
        paragraphs: [
          'Nella vista mappa non ci sono navbar/footer del sito. Su desktop: sidebar a sinistra e mappa a destra. Su telefono: mappa a tutto schermo e menu (☰) in alto a sinistra che apre la stessa sidebar a cassetto; scegliendo uno strumento il menu si chiude.',
          'Nella sidebar: logo (torna alla home), titolo intervento (lucchetto se protetto), poi «Cursore» e simboli (Freccia / Forma / Testo e tattici non ufficiali). In modalità cursore, tocca un segno per selezionarlo: un bordo bianco lo evidenzia. Il tocco sul vuoto deseleziona.',
          'Sotto: impostazioni, «Esporta», «Informazioni» (su openaib.io/sitac). In fondo: il tuo nome e i menu per lingua e tema. Rinomina/password solo in «Ora» e solo dall’account che ha creato l’intervento.',
          '«Esporta» salva la situazione che stai guardando in GeoJSON o PNG, oppure lo storico completo dei segni in un file di testo: una riga per ogni modifica, con ora, azione, segno, posizione e nome di chi l’ha fatta, anche per i segni rimossi.',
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
    updated: 'Ultimo aggiornamento: 1 gennaio 2027',
    intro:
      'AIB SITAC è uno strumento per mappe di situazione tattica su incendi boschivi: stanze condivise, segni con timestamp e timeline.',
    sourceBodyHtml: `Puoi controllare come l’app tratta i dati nel <a href="${products.sitac.repo}" class="aib-link">codice sorgente</a>, che è pubblico.`,
    summaryTitle: 'In sintesi',
    summary: [
      'Metadati dell’intervento e lo storico eventi (segni) sono salvati nel database PostgreSQL del prodotto quando crei o apri una stanza.',
      'L’elenco interventi in home (e l’API di elenco) è pubblico: per ogni stanza compaiono titolo, data di creazione (Europe/Rome), eventuale creatore e se è protetta da password; centro mappa e zoom delle stanze protette non sono esposti nell’elenco. Aprire o vedere i segni resta vincolato al link e, se impostata, alla password.',
      'Per evitare abusi, l’API tiene in memoria gli indirizzi IP dei visitatori per circa un giorno, per contare le richieste; non vengono salvati nel database.',
      'Alcuni avvisi arrivano a chi gestisce il servizio tramite Discord, un servizio esterno: richieste di nuova password, registrazioni sospette e creazione insolitamente rapida di account, interventi o segni. Contengono solo il motivo e il codice interno dell’account o dell’intervento, che solo chi gestisce il servizio può collegare a una persona: mai nomi, email, titoli, password o indirizzi IP.',
      'Gli interventi non scadono: restano finché non vengono eliminati l’intervento o il suo account.',
      'Per creare un intervento serve un account; per aprirne uno e disegnare no. Dell’account salviamo nome completo, email, hash della password, date di creazione, ultimo accesso e conferma dell’email (quando usi un link per la password) e, se l’account viene bloccato, la data del blocco. Se accedi con Google, riceviamo da Google nome, email e codice del tuo account Google: salviamo il codice e, se l’account è nuovo, anche nome ed email. Non salviamo password o token di Google. Il nome completo è pubblico: compare sugli interventi che crei e sui segni che aggiungi. L’email non è pubblica e viene usata per scriverti solo se chiedi una nuova password; chi gestisce il servizio può vedere email, nome e interventi degli account, correggere email e nome e bloccare un account.',
      'Chi gestisce il servizio può anche rinominare un intervento, collegarlo a un altro account e sostituirne o toglierne la password. Non può leggere la password esistente, ma sostituendola può aprire l’intervento.',
      'Puoi eliminare l’account dalle impostazioni: vengono eliminati anche tutti i suoi interventi. I segni che hai aggiunto a interventi di altri restano, con il nome che avevi.',
      'L’app non include SDK di analytics di default.',
      'Senza account, il nome che scrivi sulla mappa resta in localStorage del browser. Quando aggiungi, sposti, modifichi o rimuovi un segno, quel nome, o il nome completo dell’account, viene copiato sull’evento (actorLabel).',
      'La preferenza di tema (sistema / chiaro / scuro) resta in localStorage se la cambi dal predefinito (sistema).',
      'Se scegli la lingua, la scelta resta per un anno in un cookie tecnico (aib-sitac-lang). Altrimenti si usa la lingua del browser.',
      'Le tile della mappa arrivano da server HOT OSM / openstreetmap.fr, che possono vedere IP e coordinate delle tile richieste.',
      'Guida, Privacy e Termini dall’app si aprono sul sito openaib.io/sitac (niente copie in-app).',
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
        data: 'Nome scritto sulla mappa da chi non ha un account',
        where: 'localStorage del browser',
        why: 'Etichetta sui segni',
      },
      {
        data: 'Chiave dei vecchi interventi creati senza account (casuale; nel database c’è solo l’hash)',
        where: 'localStorage del browser',
        why: 'Permettere a chi li ha creati di salvarli in un account',
      },
      {
        data: 'Account: nome completo, email, hash della password, codice dell’account Google se lo usi, date di creazione, ultimo accesso, conferma dell’email ed eventuale blocco',
        where: 'Database',
        why: 'Accedere, gestire i propri interventi e firmare i segni',
      },
      {
        data: 'Cookie di sessione (solo tecnico, dura 30 giorni; nel database c’è solo l’hash)',
        where: 'Browser, solo dopo l’accesso',
        why: 'Restare collegati all’account',
      },
      {
        data: 'Cookie per l’accesso con Google (solo tecnico, dura 10 minuti) e pagina a cui tornare',
        where: 'Browser, solo se usi Google',
        why: 'Completare l’accesso in modo sicuro',
      },
      {
        data: 'Link per scegliere una nuova password (solo l’hash, vale 24 ore)',
        where: 'Database',
        why: 'Recuperare l’accesso all’account',
      },
      {
        data: 'Avvisi a chi gestisce il servizio: motivo e codice interno dell’account o dell’intervento',
        where: 'Discord',
        why: 'Rispondere alle richieste di password e notare gli abusi',
      },
      {
        data: 'Backup del database (ogni notte, conservati 14 giorni)',
        where: 'Cloudflare R2',
        why: 'Ripristinare i dati in caso di guasto',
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
        data: 'Lingua scelta (cookie tecnico, dura un anno)',
        where: 'Browser, solo se la cambi',
        why: 'Mostrare l’app nella lingua scelta',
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
      'Stanze aperte (senza password): chiunque può trovarle nell’elenco in home, vedere e modificare la mappa; solo l’account che le ha create può rinominarle o impostare una password; aggiornamenti live via Server-Sent Events. Se viene aggiunta una password, le connessioni live aperte vengono chiuse e serve sbloccare di nuovo.',
      'Stanze protette: l’UI chiede solo se la stanza è protetta (stesso flag dell’elenco home), poi mostra la shell mappa con dialogo password obbligatorio e non fa altre richieste (dettaglio, eventi, SSE) finché non sblocchi; ogni lettura/scrittura richiede la password solo come header HTTP X-Passphrase (mai nell’URL). L’API conserva un hash scrypt salato e limita i tentativi errati. Cambiare o togliere la password disconnette gli ascoltatori live di quella stanza.',
      'Dopo lo sblocco, la password resta in sessionStorage del browser per quella stanza (si chiude con la sessione); non viene messa nell’URL.',
      'Il nome scritto da chi non ha un account resta in localStorage; sugli eventi compare come actorLabel. La preferenza tema resta in localStorage (chiave aib-sitac-theme) se impostata.',
    ],
    shareTitle: 'Condivisioni ed export',
    shareBody:
      'Export GeoJSON / PNG / TXT e link condivisi escono dall’app secondo le regole degli strumenti in cui li salvi o inoltri (chat, email, file). Lo storico dei segni contiene tutte le modifiche, anche dei segni rimossi, con ora, posizione, note e nome di chi le ha fatte.',
    legalTitle: 'Titolare e basi giuridiche',
    legal: [
      'Il titolare del trattamento è Stefano Monolo, che gestisce AIB SITAC come progetto indipendente. L’indirizzo per scrivergli è in fondo alla pagina.',
      'Account, interventi, segni e richieste di nuova password: i dati servono a fornire il servizio che chiedi (esecuzione di un contratto, art. 6.1.b GDPR). Senza email e password, o un account Google, non è possibile creare un account; per aprire un intervento e disegnare non serve.',
      'Indirizzi IP, limiti e avvisi sugli abusi: legittimo interesse a tenere il servizio sicuro e disponibile (art. 6.1.f GDPR).',
      'Nomi sui segni e nello storico, anche di chi non ha un account o lo ha eliminato: legittimo interesse a mostrare chi ha fatto ogni modifica (art. 6.1.f GDPR).',
      'Cookie e dati nel browser sono solo tecnici, quindi non serve il consenso. Non ci sono pubblicità, profilazione o decisioni automatizzate con effetti su di te: gli avvisi vengono valutati da una persona.',
    ],
    recipientsTitle: 'Chi riceve i dati',
    recipients: [
      'Vercel ospita l’app web e Oracle Cloud il server dell’API. Le richieste all’API, con i dati che contengono, passano da Cloudflare, che le protegge e le inoltra. Tutti e tre trattano dati tecnici come l’indirizzo IP. I backup del database sono conservati in Cloudflare R2.',
      'Google, solo se scegli di usarlo per accedere, sa che usi AIB SITAC e gestisce l’accesso secondo la propria informativa privacy.',
      'Discord riceve gli avvisi descritti sopra. I server delle tile (HOT OSM / openstreetmap.fr) ricevono l’indirizzo IP e la zona di mappa richiesta.',
      'Alcuni di questi fornitori possono trattare dati fuori dall’Unione europea, anche negli Stati Uniti, sulla base di una decisione di adeguatezza o delle clausole contrattuali standard, quando il GDPR lo richiede.',
      'Titolo e creatore di ogni intervento sono visibili a chiunque, anche con una password; i segni e i nomi di chi li ha fatti lo sono solo se non c’è una password. I dati non vengono venduti.',
    ],
    retentionTitle: 'Per quanto tempo',
    retention: [
      'Account: finché non lo elimini. Interventi e segni: finché non vengono eliminati l’intervento o l’account che lo possiede.',
      'Sessioni: 30 giorni. Link per la password: 24 ore. Indirizzi IP nella memoria dell’API: circa un giorno.',
      'Backup del database: uno ogni notte, ciascuno eliminato dopo 14 giorni. I dati eliminati possono quindi restare nei backup fino ad altri 14 giorni.',
      'Avvisi su Discord: senza scadenza. Quando l’account o l’intervento viene eliminato, anche dai backup, il codice che contengono non è più collegabile a nessuno.',
    ],
    rightsTitle: 'I tuoi diritti',
    rights:
      'Puoi chiedere accesso, rettifica, cancellazione, limitazione o portabilità dei tuoi dati e opporti al trattamento basato sul legittimo interesse, scrivendo all’indirizzo qui sotto. Nome e password si cambiano, e l’account si elimina, anche da Impostazioni; se il tuo account è bloccato, scrivi all’indirizzo qui sotto. Puoi presentare un reclamo al Garante per la protezione dei dati personali o all’autorità del tuo Paese.',
    minorsTitle: 'Minori',
    minors:
      'L’app non è rivolta ai minori e non raccoglie consapevolmente i loro dati personali.',
    contactTitle: 'Contatto',
  },
  terms: {
    title: 'Termini di utilizzo: AIB SITAC',
    description:
      'Termini di utilizzo di AIB SITAC: strumento non ufficiale in versione di prova, licenza e uso responsabile.',
    heading: 'Termini di utilizzo',
    updated: 'Ultimo aggiornamento: 1 gennaio 2027',
    intro:
      'AIB SITAC è uno strumento di volontariato non ufficiale per la mappa tattica di incendi boschivi. Non sostituisce i numeri di emergenza, i canali ufficiali né i sistemi istituzionali.',
    items: [
      'È una versione di prova: non usarla per gestire emergenze reali. In caso di emergenza chiama il 112.',
      'I segni possono essere stimati, incompleti o non aggiornati.',
      'Non presentarlo (né le mappe) come prodotto ufficiale di autorità pubbliche.',
      `Il <a href="${products.sitac.repo}" class="aib-link">codice</a> è pubblico per trasparenza, ma <a href="${products.sitac.repo}/blob/main/LICENSE" class="aib-link">tutti i diritti sono riservati</a>: codice, nome e asset di brand non possono essere riutilizzati senza autorizzazione scritta.`,
      'Il servizio può cambiare, interrompersi o essere ritirato senza preavviso.',
      'Per creare un intervento serve un account: conserva bene la password o l’account Google con cui accedi. Se la dimentichi, le richieste sono gestite a mano, senza tempi garantiti.',
      'Il nome completo dell’account è pubblico. Senza password, chiunque può aprire un intervento e modificarne la mappa.',
      'Se elimini l’account vengono eliminati anche i suoi interventi, per tutti e senza possibilità di recupero. I segni aggiunti a interventi di altri restano, con il nome che avevi.',
      'Interventi e account usati per abusi possono essere eliminati senza preavviso e gli account possono essere bloccati: un account bloccato può solo accedere e uscire. La creazione è soggetta a limiti.',
      'Non scrivere nei titoli, nei testi o nelle note dati personali di altri, come nomi di persone coinvolte, numeri di telefono o informazioni sulla salute.',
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
      line: 'Tap to add points to the line. Double-tap or press “Finish” to finish.',
      arrow:
        'Tap the start and the tip of the arrow, with more points if needed. Double-tap or press “Finish” to finish.',
      polygon:
        'Tap the corners of the area. Double-tap or press “Finish” to finish.',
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
      'Draw symbols, areas and arrows on a shared map and replay the incident. In the browser, with nothing to install. Test version, not for real emergencies.',
    lead: 'The tactical situation (SITAC) of a wildfire, drawn together on one map.',
    status: 'Test version: do not use it to manage real emergencies.',
    intro1:
      'Draw symbols, areas and arrows on a shared map. Every mark has a time, so you can replay how the incident evolved.',
    intro2:
      'Anyone can try it in the browser, on phones and computers. Creating an incident requires an account; collaborating only needs the link.',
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
        body: 'Other people’s changes appear on the map on their own. Export the situation as GeoJSON or PNG, and the mark history as a text file.',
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
    lead: 'Short guide to trying the map. The app is available in Italian and English, with a light or dark theme: change both at the bottom of any page.',
    status: 'Test version: do not use it to manage real emergencies.',
    sections: [
      {
        title: '1. Create or open an incident',
        paragraphs: [
          'Home is the **Incidents** list, searchable by title: open one, or press **New incident**, sign in if you have not already, and choose a title and an optional password (minimum 4 characters). The list is public: without a password, anyone can open the incident and edit the map.',
          'When creating, if the browser allows it, the map may center on your location; otherwise it uses the default center. If the incident already has marks, the map opens framed on all of them.',
          'Incidents do not expire. Each incident can hold up to 2,000 changes.',
          'Create an account from **Sign in** with your full name, an email and a password (at least 10 characters), or with **Continue with Google**. If your email already has an account, the first time you are asked for its password to connect them. Use an email you actually read: it is needed to recover the password. **My incidents** lists the ones you created, where you can rename them, change their password or delete them; in **Settings**, in the menu with your name at the top right, you change your name and password or delete the account, along with all its incidents. If you created an incident without an account in the past, open it from the same browser and choose **Save to my account** in its settings. If you forget your password, press **Forgot your password?** on the sign-in page: you will receive a link to choose a new one at the email of your account, valid for 24 hours. Requests are handled by hand, so it may take a while.',
          'Open the room from the link or the list. If it is protected, you see the map (basemap) with a required password dialog: until you unlock, detail/event requests do not run and tools stay disabled. After unlock, the password stays in the browser’s sessionStorage for that room (cleared when the session ends).',
        ],
      },
      {
        title: '2. Your name',
        paragraphs: [
          'Every mark carries the name of whoever added it, shown on the timeline. With an account it is always your full name, which you change in **Settings**.',
          'You can collaborate without an account too: at your first mark you are asked for a name (e.g. Dispatch / Crew lead), which stays saved in the browser. Change it from **Your name**, at the bottom of the map sidebar.',
        ],
      },
      {
        title: '3. Sidebar: info, marks, and actions',
        paragraphs: [
          'In map view there is no site navbar/footer. On desktop: sidebar on the left and map on the right. On phone: full-screen map and a menu (☰) top left that opens the same drawer sidebar; choosing a tool closes the menu.',
          'In the sidebar: logo (back to home), incident title (lock if protected), then “Cursor” and symbols (Arrow / Shape / Text and unofficial tactical icons). In cursor mode, tap a mark to select it: a white outline highlights it. Tap empty space to deselect.',
          'Below: settings, “Export”, “Information” (on openaib.io/sitac). At the bottom: your name and the language and theme menus. Rename/password only in “Now” and only from the account that created the incident.',
          '“Export” saves the situation you are viewing as GeoJSON or PNG, or the full mark history as a text file: one line per change, with time, action, mark, position and the name of whoever made it, including removed marks.',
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
          'Top of the map (may wrap on two lines on phone): every add, move, text edit, or remove is an automatic step. Use the slider, ← →, or “« / »” for start/end (live). The current step goes in ?step= in the URL; “Copy link” includes the step you are viewing. On a past step the tools are turned off: tap “Back to now” to edit again.',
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
    updated: 'Last updated: 1 January 2027',
    intro:
      'AIB SITAC is a tool for tactical situation maps on wildfires: shared rooms, timestamped marks, and a timeline.',
    sourceBodyHtml: `You can check how the app handles data in the <a href="${products.sitac.repo}" class="aib-link">source code</a>, which is public.`,
    summaryTitle: 'In brief',
    summary: [
      'Incident metadata and event history (marks) are stored in the product PostgreSQL database when you create or open a room.',
      'The incident list on home (and the list API) is public: for each room you see title, creation date (Europe/Rome), optional creator, and whether it is password-protected; map center and zoom for protected rooms are not exposed in the list. Opening or viewing marks still requires the link and, if set, the password.',
      'To prevent abuse, the API keeps visitors’ IP addresses in memory for about a day to count requests; they are not saved in the database.',
      'Some alerts reach the service operator through Discord, an external service: requests for a new password, suspicious sign-ups, and unusually fast creation of accounts, incidents or marks. They contain only the reason and the internal code of the account or incident, which only the service operator can connect to a person: never names, emails, titles, passwords or IP addresses.',
      'Incidents do not expire: they stay until the incident or its account is deleted.',
      'Creating an incident requires an account; opening one and drawing does not. For an account we store your full name, email, password hash, and the dates of creation, last sign-in and email confirmation (when you use a password link) and, if the account is blocked, of the block. If you sign in with Google, Google gives us your name, email and the code of your Google account: we store the code and, if the account is new, your name and email too. We store no Google password or token. Your full name is public: it appears on the incidents you create and the marks you add. The email is not public and is used to write to you only if you ask for a new password; the service operator can see the email, name and incidents of accounts, correct the email and name, and block an account.',
      'The service operator can also rename an incident, connect it to another account, and replace or remove its password. They cannot read the existing password, but replacing it lets them open the incident.',
      'You can delete the account from its settings: all its incidents are deleted too. Marks you added to other people’s incidents stay, with the name you had.',
      'The app includes no analytics SDK by default.',
      'Without an account, the name you type on the map stays in the browser’s localStorage. When you add, move, edit, or remove a mark, that name, or your account’s full name, is copied onto the event (actorLabel).',
      'Theme preference (system / light / dark) stays in localStorage if you change it from the default (system).',
      'If you choose a language, the choice stays for one year in a strictly technical cookie (aib-sitac-lang). Otherwise the browser’s language is used.',
      'Map tiles come from HOT OSM / openstreetmap.fr servers, which may see your IP and the coordinates of requested tiles.',
      'Guide, Privacy, and Terms from the app open on openaib.io/sitac (no in-app copies).',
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
        data: 'Name typed on the map by people without an account',
        where: 'Browser localStorage',
        why: 'Label on their marks',
      },
      {
        data: 'Key of older incidents created without an account (random; only its hash is in the database)',
        where: 'Browser localStorage',
        why: 'Let their creator save them to an account',
      },
      {
        data: 'Account: full name, email, password hash, Google account code if you use it, dates of creation, last sign-in, email confirmation and any block',
        where: 'Database',
        why: 'Sign in, manage your incidents and sign your marks',
      },
      {
        data: 'Session cookie (strictly technical, lasts 30 days; only its hash is in the database)',
        where: 'Browser, only after signing in',
        why: 'Stay signed in to the account',
      },
      {
        data: 'Google sign-in cookie (strictly technical, lasts 10 minutes) and page to return to',
        where: 'Browser, only if you use Google',
        why: 'Complete the sign-in safely',
      },
      {
        data: 'Link to choose a new password (only its hash, valid for 24 hours)',
        where: 'Database',
        why: 'Recover access to the account',
      },
      {
        data: 'Alerts to the operator: reason and internal code of the account or incident',
        where: 'Discord',
        why: 'Answer password requests and notice abuse',
      },
      {
        data: 'Database backups (every night, kept for 14 days)',
        where: 'Cloudflare R2',
        why: 'Restore the data after a failure',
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
        data: 'Chosen language (strictly technical cookie, lasts one year)',
        where: 'Browser, only if you change it',
        why: 'Show the app in the chosen language',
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
      'Open rooms (no password): anyone can find them in the home list, view and edit the map; only the account that created them can rename them or set a password; live updates via Server-Sent Events. If a password is added, open live connections are closed and you must unlock again.',
      'Protected rooms: the UI only checks whether the room is protected (same flag as the home list), then shows the map shell with a required password dialog and makes no other requests (detail, events, SSE) until you unlock; every read/write sends the password only as the HTTP X-Passphrase header (never in the URL). The API stores a salted scrypt hash and limits failed attempts. Changing or removing the password disconnects live listeners for that room.',
      'After unlock, the password stays in the browser’s sessionStorage for that room (cleared when the session ends); it is not put in the URL.',
      'The name typed by people without an account stays in localStorage; on events it appears as actorLabel. Theme preference stays in localStorage (key aib-sitac-theme) if set.',
    ],
    shareTitle: 'Sharing and export',
    shareBody:
      'GeoJSON / PNG / TXT exports and shared links leave the app under the rules of whatever tools you save or forward them to (chat, email, files). The mark history contains every change, including removed marks, with its time, position, notes and the name of whoever made it.',
    legalTitle: 'Controller and legal bases',
    legal: [
      'The data controller is Stefano Monolo, who runs AIB SITAC as an independent project. The address to write to is at the bottom of the page.',
      'Accounts, incidents, marks and requests for a new password: the data is needed to provide the service you ask for (performance of a contract, Art. 6(1)(b) GDPR). An account cannot be created without an email and a password, or a Google account; opening an incident and drawing does not need one.',
      'IP addresses, limits and abuse alerts: legitimate interest in keeping the service secure and available (Art. 6(1)(f) GDPR).',
      'Names on marks and in the history, including those of people without an account or who deleted it: legitimate interest in showing who made each change (Art. 6(1)(f) GDPR).',
      'Cookies and browser data are strictly technical, so consent is not needed. There is no advertising, profiling or automated decision with effects on you: a person reviews the alerts.',
    ],
    recipientsTitle: 'Who receives the data',
    recipients: [
      'Vercel hosts the web app and Oracle Cloud hosts the API server. Requests to the API, with the data they contain, pass through Cloudflare, which protects and forwards them. All three process technical data such as your IP address. Database backups are stored in Cloudflare R2.',
      'Google, only if you choose to sign in with it, learns that you are using AIB SITAC and handles the sign-in under its own privacy policy.',
      'Discord receives the alerts described above. The tile servers (HOT OSM / openstreetmap.fr) receive your IP address and the map area requested.',
      'Some of these providers may process data outside the European Union, including in the United States, under an adequacy decision or standard contractual clauses where the GDPR requires them.',
      'The title and creator of every incident are visible to anyone, even with a password; marks and the names of whoever made them are visible to anyone only if there is no password. Data is not sold.',
    ],
    retentionTitle: 'How long data is kept',
    retention: [
      'Account: until you delete it. Incidents and marks: until the incident or the account that owns it is deleted.',
      'Sessions: 30 days. Password links: 24 hours. IP addresses in the API’s memory: about a day.',
      'Database backups: one every night, each deleted after 14 days. Deleted data can therefore stay in the backups for up to 14 more days.',
      'Discord alerts: no expiry. Once the account or incident is deleted, from the backups too, the code they contain can no longer be connected to anyone.',
    ],
    rightsTitle: 'Your rights',
    rights:
      'You can ask to access, correct, delete, restrict or port your data, and object to processing based on legitimate interest, by writing to the address below. You can also change your name and password, and delete the account, from Settings; if your account is blocked, write to the address below instead. You can lodge a complaint with the Italian data protection authority (Garante) or the one in your country.',
    minorsTitle: 'Children',
    minors:
      'The app is not directed at children and does not knowingly collect their personal data.',
    contactTitle: 'Contact',
  },
  terms: {
    title: 'Terms of use: AIB SITAC',
    description:
      'AIB SITAC terms of use: an unofficial tool in testing, its license and responsible use.',
    heading: 'Terms of use',
    updated: 'Last updated: 1 January 2027',
    intro:
      'AIB SITAC is an unofficial volunteer tool for wildfire tactical mapping. It does not replace emergency numbers, official channels, or institutional systems.',
    items: [
      'This is a test version: do not use it to manage real emergencies. In an emergency, call 112.',
      'Marks may be estimated, incomplete, or out of date.',
      'Do not present it (or the maps) as an official product of public authorities.',
      `The <a href="${products.sitac.repo}" class="aib-link">code</a> is public for transparency, but <a href="${products.sitac.repo}/blob/main/LICENSE" class="aib-link">all rights are reserved</a>: the code, name, and brand assets may not be reused without written permission.`,
      'The service may change, stop, or be withdrawn without notice.',
      'Creating an incident requires an account; keep its password, or the Google account you sign in with, safe. If you forget it, requests are handled by hand, with no guaranteed time.',
      'The full name on the account is public. Without a password, anyone can open an incident and edit its map.',
      'Deleting your account also deletes its incidents, for everyone and permanently. Marks added to other people’s incidents stay, with the name you had.',
      'Incidents and accounts used for abuse may be deleted without notice, and accounts may be blocked: a blocked account can only sign in and out. Creation limits apply.',
      'Do not put other people’s personal data, such as names of those involved, phone numbers or health information, in titles, texts or notes.',
      'Do not abuse the API (automated scraping, room spam, password-guessing attempts).',
    ],
    contactTitle: 'Contact',
  },
}

export type SitacCopy = typeof it

export function aibSitacCopy(locale: AibLocale): SitacCopy {
  return locale === 'en' ? en : it
}

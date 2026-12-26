import type { AibLocale } from '@/lib/locale'
import { products } from '@/lib/site'

type Feature = { title: string; body: string }
type DataRow = { data: string; where: string; why: string }

export type AibCopy = {
  nav: {
    homeAria: string
    guide: string
    changelog: string
    privacy: string
    terms: string
    accessibility: string
    langIt: string
    langEn: string
    langSwitchAria: string
  }
  footer: {
    brand: string
  }
  home: {
    metaTitle: string
    description: string
    lead: string
    status: string
    appStoreCta: string
    appStoreUrl: string
    testerCta: string
    testerSubject: string
    testerBody: string
    intro1: string
    intro2: string
    stampTitle: string
    stampLead: string
    stampNotes: {
      dateTime: string
      coordinates: string
      readings: string
      place: string
    }
    aim: {
      title: string
      lead: string
      heading: string
      distance: string
      estimate: string
      hint: string
    }
    featuresLabel: string
    features: Feature[]
    guideTitle: string
    guideBodyHtml: string
    guideLink: string
    privacyTitle: string
    privacyBodyHtml: string
    contactsTitle: string
    contactsBodyHtml: string
  }
  guide: {
    title: string
    description: string
    heading: string
    leadHtml: string
    downloadPdf: string
    openPdf: string
    pdfHref: string
    pdfFilename: string
  }
  changelog: {
    title: string
    description: string
    heading: string
    leadHtml: string
  }
  privacy: {
    title: string
    description: string
    heading: string
    updated: string
    intro1Html: string
    intro2: string
    summaryTitle: string
    summary: string[]
    dataTitle: string
    colData: string
    colWhere: string
    colWhy: string
    dataRows: DataRow[]
    logTitle: string
    logBodyHtml: string
    exifTitle: string
    exifBodyHtml: string
    noBackendHtml: string
    permissionsTitle: string
    permissions: string[]
    shareTitle: string
    shareBody: string
    minorsTitle: string
    minorsBody: string
    changesTitle: string
    changesBody: string
    contactsTitle: string
    contactsBodyHtml: string
    contactsMailHtml: string
  }
  terms: {
    title: string
    description: string
    heading: string
    updated: string
    intro1Html: string
    intro2Html: string
    whoTitle: string
    whoBodyHtml: string
    purposeTitle: string
    purposeBodyHtml: string
    allowedTitle: string
    allowed: string[]
    aimTitle: string
    aimBodyHtml: string
    asIsTitle: string
    asIsBody1Html: string
    asIsBody2Html: string
    liabilityTitle: string
    liabilityBody: string
    privacyTitle: string
    privacyBodyHtml: string
    ipTitle: string
    ipBodyHtml: string
    updatesTitle: string
    updatesBody: string
    contactsTitle: string
    contactsBodyHtml: string
    contactsMailHtml: string
  }
  accessibility: {
    title: string
    description: string
    heading: string
    updated: string
    intro: string
    supportTitle: string
    support: Feature[]
    gesturesTitle: string
    gesturesLead: string
    gestures: Feature[]
    limitsTitle: string
    limitsLead: string
    limits: string[]
    contactTitle: string
    contactBody: string
    contactEmergency: string
  }
}

const it: AibCopy = {
  nav: {
    homeAria: 'AIB Camera: home',
    guide: 'Guida',
    changelog: 'Novità',
    privacy: 'Privacy',
    terms: 'Termini',
    accessibility: 'Accessibilità',
    langIt: 'IT',
    langEn: 'EN',
    langSwitchAria: 'Seleziona lingua',
  },
  footer: {
    brand: 'AIB Camera',
  },
  home: {
    metaTitle: 'AIB Camera: foto con data, ora e GPS per incendi boschivi',
    description:
      'App gratuita per iPhone che imprime data, ora e coordinate GPS sulle foto di un incendio boschivo. Funziona offline, senza account. Presto su Android.',
    lead: 'La fotocamera che scrive su ogni foto dove e quando è stata scattata.',
    status:
      'Disponibile per iPhone su App Store. Presto su Android. Non sostituisce la chiamata al 112.',
    appStoreCta: 'Scarica da App Store',
    appStoreUrl: 'https://apps.apple.com/it/app/aib-camera/id6824997033',
    testerCta: 'Prova la versione Android',
    testerSubject: 'Test di AIB Camera per Android',
    testerBody:
      'Ciao, vorrei provare AIB Camera su Android.\n\nModello del telefono e versione di Android:\nEmail dell’account Google del telefono:\n',
    intro1:
      'Serve a documentare un incendio boschivo: scatti, condividi la foto con chi deve vederla, oppure leggi le coordinate a chi risponde all’emergenza (ad es. 112).',
    intro2:
      'È pensata per chiunque: cittadini, volontari e operatori. È gratuita, non richiede un account ed è creata da un volontario.',
    stampTitle: 'Cosa dice il timbro',
    stampLead:
      'Quattro righe, impresse nella foto. Restano leggibili ovunque la invii.',
    stampNotes: {
      dateTime: 'Data e ora dello scatto, sempre nel fuso Europe/Rome.',
      coordinates:
        'Posizione GPS in formato N/E, decimale o gradi, minuti e secondi.',
      readings:
        'Precisione del GPS, altitudine, direzione della bussola e vento, quando disponibili.',
      place: 'Il nome del luogo, se è stato possibile ricavarlo.',
    },
    aim: {
      title: 'Il punto dove non sei',
      lead: 'Punta il telefono verso il fumo e indica quanto è lontano. L’app stima le coordinate di quel punto, non le tue.',
      heading: 'Direzione',
      distance: 'Distanza',
      estimate: 'Punto mirato (stimato)',
      hint: 'Trascina il mirino sulla mappa o usa i cursori.',
    },
    featuresLabel: 'Dallo scatto al registro',
    features: [
      {
        title: 'Punto mirato',
        body: 'Punta un focolaio lontano e indica la distanza: l’app ne stima le coordinate con GPS e bussola. Il timbro segnala che è una stima.',
      },
      {
        title: 'Scatto rapido',
        body: 'Scatta più foto di seguito, senza aspettare il timbro. Puoi scattare anche quando manca il segnale GPS.',
      },
      {
        title: 'Mappa',
        body: 'Controlla la tua posizione o il punto mirato, copia le coordinate, aprile in Mappe o salva la mappa come foto timbrata.',
      },
      {
        title: 'Galleria',
        body: 'Le foto restano nell’app, pronte da condividere. Se vuoi, vengono copiate anche nella galleria del telefono.',
      },
      {
        title: 'Registro scatti',
        body: 'Ogni scatto lascia una riga con ID, data e coordinate, anche se poi elimini la foto. Puoi esportare tutto in CSV.',
      },
      {
        title: 'Funziona offline',
        body: 'Scatto, timbro, galleria e registro non richiedono rete. Luogo, vento e sfondo della mappa si aggiungono quando c’è connessione.',
      },
    ],
    guideTitle: 'Guida operativa',
    guideBodyHtml:
      'Come usare l’app sul campo, dai permessi alla checklist. Si legge sul web o in PDF. <a data-aib="guide">Apri la guida</a>.',
    guideLink: 'Apri la guida',
    privacyTitle: 'Privacy e termini',
    privacyBodyHtml:
      'Foto, impostazioni e registro scatti restano sul dispositivo. Con la rete attiva, le coordinate servono a cercare luogo e vento. Leggi l’<a data-aib="privacy">informativa privacy</a> e i <a data-aib="terms">termini di utilizzo</a>.',
    contactsTitle: 'Contatti',
    contactsBodyHtml:
      'Domande sull’app: <a href="mailto:stefano@smnl.dev">stefano@smnl.dev</a>.',
  },
  guide: {
    title: 'Guida operativa: AIB Camera',
    description:
      'Come usare AIB Camera sul campo: permessi, scatto, timbro con coordinate, galleria, registro scatti e limiti. Da leggere online o scaricare in PDF.',
    heading: 'Guida operativa',
    leadHtml:
      'Come funziona AIB Camera sul campo: permessi, scatto, timbro, galleria e registro scatti. Versione di riferimento <strong>1.4.1</strong>.',
    downloadPdf: 'Scarica PDF',
    openPdf: 'Apri PDF',
    pdfHref: '/docs/aib-camera-guida-operativa.pdf',
    pdfFilename: 'aib-camera-guida-operativa.pdf',
  },
  changelog: {
    title: 'Novità: AIB Camera',
    description:
      'Registro delle versioni di AIB Camera: cosa è cambiato in ogni versione, dalla 1.0.0 alla versione corrente.',
    heading: 'Novità',
    leadHtml:
      'Cosa è cambiato in ogni versione. Quella corrente è la <strong>1.4.1</strong>, su App Store per iPhone e presto su Android.',
  },
  privacy: {
    title: 'Informativa privacy: AIB Camera',
    description:
      'Come AIB Camera tratta i dati: foto, impostazioni e registro scatti restano sul telefono. Cosa usa la rete e come disattivarlo.',
    heading: 'Informativa privacy: AIB Camera',
    updated: 'Ultimo aggiornamento: 24 dicembre 2026',
    intro1Html:
      'AIB Camera è un’app mobile per la fotografia di campo nell’antincendio boschivo (AIB) e situazioni simili. È aperta a chiunque: utile per scattare foto geolocalizzate timbrate, condividerle (WhatsApp, Telegram, …) o leggere coordinate a chi risponde all’emergenza (ad es. 112).',
    intro2:
      'Questa informativa descrive come l’app tratta i dati sul dispositivo.',
    summaryTitle: 'In sintesi',
    summary: [
      'L’app è <strong>offline-first</strong>. Foto, impostazioni, galleria in-app e registro scatti restano sul dispositivo.',
      'Non c’è <strong>account</strong>, <strong>SDK di analytics</strong> né <strong>sincronizzazione cloud</strong> gestita dallo sviluppatore.',
      'La <strong>fotocamera</strong> è necessaria per scattare foto.',
      'La <strong>posizione</strong> è opzionale e serve a stampare coordinate, altitudine, direzione, vento (se disponibile) e luogo sulla foto, a mostrarli nella scheda <strong>Mappa</strong>, e a scrivere i campi GPS corrispondenti nell’EXIF JPEG quando possibile. Puoi anche bloccare un <strong>punto mirato</strong> (GPS + bussola + distanza inserita): le coordinate stimate possono sostituire la tua posizione sul timbro e sulla mappa finché non le cancelli.',
      'L’accesso alla <strong>libreria Foto</strong> è opzionale (chiesto subito dopo la fotocamera, come la posizione) e serve a salvare le foto timbrate nell’album «AIB Camera» e a rimuovere quelle copie quando elimini gli elementi dall’app.',
      'La rete serve per la <strong>geocodifica inversa opzionale</strong> (da GPS a etichetta di luogo), per il <strong>vento attuale opzionale</strong> sul punto del timbro (Open-Meteo: velocità e direzione; in cache sul dispositivo; omesso offline; lo scatto non attende la richiesta) e per i <strong>tile della mappa</strong> (OpenTopoMap via Leaflet su iOS e Android, senza Google Maps) quando apri la scheda Mappa. Etichette di luogo e campioni di vento vicini possono restare in cache per riuso offline. Copiare le coordinate o aprire un link mappe non richiede i tile. Salvare la mappa come foto cattura la vista sullo schermo e applica il timbro sul dispositivo.',
      'La richiesta del vento invia a <strong>Open-Meteo</strong> le coordinate esatte del punto del timbro, senza nome, foto, ID di scatto o ID installazione. Open-Meteo dichiara che i log dei suoi server possono contenere indirizzi IP e coordinate e vengono eliminati dopo 90 giorni (<a href="https://open-meteo.com/en/terms">termini di Open-Meteo</a>). Per evitarlo, disattiva <strong>Vento</strong> nella configurazione del timbro.',
    ],
    dataTitle: 'Dati trattati dall’app',
    colData: 'Dato',
    colWhere: 'Dove resta',
    colWhy: 'Perché',
    dataRows: [
      {
        data: 'Immagine dalla fotocamera',
        where: 'Sul dispositivo (archivio app; opzionalmente Libreria Foto)',
        why: 'Scattare e condividere foto di campo timbrate',
      },
      {
        data: 'Data e ora',
        where: 'Stampate sul JPEG (Europe/Rome); anche EXIF DateTime',
        why: 'Contesto operativo sulla foto',
      },
      {
        data: 'Coordinate GPS, precisione, altitudine, direzione',
        where: 'Sul dispositivo; sul timbro / EXIF se disponibili',
        why: 'Contesto di posizione sulla foto',
      },
      {
        data: 'Stima punto mirato (distanza + direzione)',
        where:
          'Sul dispositivo (punto sticky di sessione); può comparire su timbro / registro / EXIF GPS',
        why: 'Coordinate di ciò a cui stai puntando, non solo della tua posizione',
      },
      {
        data: 'Vento attuale (velocità, direzione)',
        where:
          'Sul dispositivo; lookup Open-Meteo opzionale con lat/lon; cache locale; solo sul timbro',
        why: 'Contesto meteo sulla foto / mappa',
      },
      {
        data: 'Etichetta di luogo (geocodifica inversa)',
        where:
          'Sul dispositivo; lookup di rete opzionale; cache locale; può comparire in EXIF',
        why: 'Luogo leggibile sul timbro',
      },
      {
        data: 'ID scatto (UUID)',
        where:
          'Sul dispositivo (registro scatti); EXIF ImageUniqueID / UserComment JSON',
        why: 'Identificare le foto scattate con questa app',
      },
      {
        data: 'ID installazione (UUID)',
        where:
          'Sul dispositivo (archivio locale); Impostazioni (tocca per copiare); esportazione CSV',
        why: 'Collegare i CSV del registro scatti a una specifica installazione',
      },
      {
        data: 'Testo personalizzato del timbro',
        where:
          'Sul dispositivo (impostazioni); può comparire in EXIF description / comment',
        why: 'Note opzionali sulla foto',
      },
      {
        data: 'Impostazioni dell’app',
        where: 'Sul dispositivo (archivio locale)',
        why: 'Ricordare le preferenze del timbro, il tema e la lingua dell’interfaccia',
      },
      {
        data: 'Vista mappa (opzionale)',
        where:
          'Solo sul dispositivo; software mappa incluso nell’app; sfondo OpenTopoMap quando online',
        why: 'Mostrare il punto effettivo; copiare le coordinate; salvare la mappa come foto locale',
      },
    ],
    logTitle: 'Registro scatti',
    logBodyHtml:
      'Ogni scatto riuscito viene registrato in un <strong>registro scatti</strong> locale (ID, data/ora e coordinate se disponibili). Il registro resta sul dispositivo anche se elimini la foto dalla galleria in-app o dall’album di sistema. Non viene caricato online. Puoi aprirlo da Impostazioni, copiare un ID per confrontarlo con l’EXIF di un JPEG condiviso, oppure esportare tutto in CSV tramite il foglio di condivisione di sistema. Ogni installazione dell’app ha anche un <strong>ID installazione</strong> (UUID) locale, visibile in Impostazioni. Lì puoi toccare <strong>Versione</strong> o <strong>ID installazione</strong> per copiare il valore. L’ID installazione è scritto nella colonna <code data-aib="code">install_id</code> dei CSV, così i registri di più dispositivi restano distinguibili. Reinstallare l’app genera un nuovo ID. La stringa di versione è solo l’etichetta di build dell’app (non un identificativo di tracciamento).',
    exifTitle: 'Metadati EXIF',
    exifBodyHtml:
      'Dopo il timbro visivo sulle foto l’app prova a scrivere tag EXIF standard sul JPEG salvato (ad esempio <code data-aib="code">Software</code>, <code data-aib="code">Artist</code>, <code data-aib="code">ImageUniqueID</code>, campi GPS e un <code data-aib="code">UserComment</code> JSON). Se la build del dispositivo non può scrivere EXIF, la foto resta salvata con il timbro visivo e la voce nel registro scatti. Se anche il compositing del timbro fallisce, resta comunque il JPEG non timbrato nella galleria in-app.',
    noBackendHtml: `Lo sviluppatore <strong>non</strong> gestisce un backend che riceve foto, posizione, impostazioni, ID di scatto o ID installazione. Puoi controllare come l’app tratta i dati nel <a href="${products.camera.repo}" class="aib-link">codice sorgente</a>, che è pubblico.`,
    permissionsTitle: 'Permessi',
    permissions: [
      '<strong>Fotocamera</strong>: necessaria per scattare foto.',
      '<strong>Posizione (in uso)</strong>: opzionale. Se negata puoi comunque scattare; le righe geo sul timbro risultano non disponibili e i campi GPS EXIF sono omessi.',
      '<strong>Libreria Foto / media</strong>: opzionale (richiesta subito dopo la fotocamera, come la posizione): salvare le foto timbrate nell’album «AIB Camera» e rimuovere quelle copie quando le elimini dall’app. La galleria in-app resta la fonte di verità anche se questo permesso è negato.',
    ],
    shareTitle: 'Condivisione',
    shareBody:
      'Se usi il foglio di condivisione di sistema (WhatsApp, Mail, File, ecc.), la foto condivisa (compresi eventuali EXIF scritti nel file), un CSV del registro scatti o il testo/posizione dalla scheda Mappa lascia l’app secondo le regole dell’app o del servizio che scegli. Aprire un punto in Apple Maps o Google Maps segue le regole di quell’app. Ciò è fuori dal controllo di AIB Camera.',
    minorsTitle: 'Privacy dei minori',
    minorsBody:
      'L’app non è rivolta ai minori e non raccoglie consapevolmente dati personali di minori.',
    changesTitle: 'Modifiche',
    changesBody:
      'Se questa informativa cambia in modo sostanziale, la data di «Ultimo aggiornamento» sopra verrà aggiornata. Continuare a usare l’app dopo un aggiornamento implica l’accettazione dell’informativa rivista.',
    contactsTitle: 'Contatti',
    contactsBodyHtml:
      'Sito dello sviluppatore: <a href="https://smnl.dev/?ref=aib-camera-privacy">smnl.dev</a> · URL informativa: <a data-aib="privacy">aib.smnl.dev/camera/privacy</a> · Termini: <a data-aib="terms">aib.smnl.dev/camera/terms</a>',
    contactsMailHtml:
      'Per domande sulla privacy di AIB Camera: <a href="mailto:stefano@smnl.dev">stefano@smnl.dev</a>.',
  },
  terms: {
    title: 'Termini di utilizzo: AIB Camera',
    description:
      'Termini di utilizzo di AIB Camera: app indipendente e non ufficiale, aperta a chiunque, senza garanzia e senza affiliazione istituzionale.',
    heading: 'Termini di utilizzo: AIB Camera',
    updated: 'Ultimo aggiornamento: 24 dicembre 2026',
    intro1Html:
      'Questi termini regolano l’uso dell’app mobile <strong>AIB Camera</strong>. Scaricando, installando o usando l’app accetti questi termini. Se non li accetti, non usare l’app.',
    intro2Html:
      'AIB Camera è un progetto <strong>indipendente e non ufficiale</strong> realizzato da un volontario. <strong>Non</strong> è affiliata, approvata né realizzata da Protezione Civile, Vigili del Fuoco, Regione Lombardia o qualsiasi altra istituzione pubblica. Non usare loghi, sigilli o nomi istituzionali nell’app in modo che possano suggerire un’approvazione ufficiale.',
    whoTitle: 'Chi può usarla',
    whoBodyHtml:
      '<strong>Chiunque.</strong> L’app <strong>non</strong> è riservata a una specifica organizzazione, squadra o ruolo professionale (Protezione Civile, Vigili del Fuoco o altri). È pensata per chiunque. Usi tipici: documentare un incendio boschivo o una situazione simile, condividere la foto timbrata (WhatsApp, Telegram, Mail, …), oppure leggere coordinate e altri dettagli a chi risponde all’emergenza (ad es. 112). Anche volontari e organizzazioni possono usarla se lo desiderano: ciò non la rende esclusiva per loro.',
    purposeTitle: 'A cosa serve l’app',
    purposeBodyHtml:
      'AIB Camera aiuta a scattare foto di campo con data/ora, posizione (se disponibile) e testo personalizzato stampati sul JPEG, più un registro scatti locale. È uno <strong>strumento di supporto</strong> per la documentazione personale e la condivisione: <strong>non</strong> sostituisce procedure ufficiali, moduli, sistemi di comando o archivi istituzionali.',
    allowedTitle: 'Uso consentito',
    allowed: [
      'Usare l’app per fotografia di campo legata a incendi boschivi (AIB) o situazioni simili, nel rispetto della legge applicabile.',
      'Non presentare l’app, le foto o i metadati come documentazione ufficiale o certificata da un’istituzione pubblica.',
      'Non usare l’app per attività illegali, molestie, o per alterare in modo ingannevole coordinate, orari o contesto sulla foto.',
      'Sei responsabile di ciò che scatti, condividi o esporti (foto, EXIF, CSV del registro), comprese destinazione e destinatari.',
    ],
    aimTitle: 'Posizione e punto mirato',
    aimBodyHtml:
      'GPS, bussola, altitudine e luogo dipendono dal dispositivo, dai permessi e dalle condizioni di segnale. La modalità <strong>punto mirato</strong> (distanza + direzione) produce una <strong>stima</strong> a terra lungo la bussola: non è un fix GNSS sul bersaglio e non è certificata. Non basare decisioni di sicurezza o resoconti ufficiali solo su questi valori.',
    asIsTitle: 'Disponibilità e «così com’è»',
    asIsBody1Html:
      'L’app è fornita <strong>«così com’è»</strong> e <strong>«come disponibile»</strong>, senza garanzie di alcun tipo, espresse o implicite, inclusa l’idoneità a uno scopo particolare. In particolare non si garantiscono: continuità del servizio, precisione GPS/bussola/punto mirato, completezza EXIF, salvataggio nell’album Foto, o comportamento identico su tutti i dispositivi.',
    asIsBody2Html:
      'In emergenza l’app punta a restare utilizzabile anche senza rete o GPS, ma <strong>non</strong> sostituisce comunicazioni radio, procedure di sicurezza o giudizi operativi sul campo.',
    liabilityTitle: 'Limitazione di responsabilità',
    liabilityBody:
      'Nei limiti consentiti dalla legge applicabile, lo sviluppatore non è responsabile per danni diretti o indiretti, perdita di dati, decisioni operative errate, o conseguenze derivanti dall’uso o dall’impossibilità di usare AIB Camera: comprese stime di posizione inaccurate o foto condivise verso terzi.',
    privacyTitle: 'Privacy e dati',
    privacyBodyHtml:
      'Il trattamento dei dati sull’app è descritto nell’ <a data-aib="privacy">informativa privacy</a>. In sintesi: elaborazione prevalentemente sul dispositivo, senza account né sincronizzazione cloud gestita dallo sviluppatore.',
    ipTitle: 'Proprietà intellettuale',
    ipBodyHtml: `L’app, il nome «AIB Camera» come usato qui e i materiali del sito correlati appartengono allo sviluppatore, fatti salvi componenti di terzi (librerie open source, font, ecc.) con le rispettive licenze. Non è concessa alcuna licenza a marchi o segni di istituzioni pubbliche. Il <a href="${products.camera.repo}" class="aib-link">codice sorgente</a> è pubblico per trasparenza, ma <a href="${products.camera.repo}/blob/main/LICENSE" class="aib-link">tutti i diritti sono riservati</a>: non puoi copiarlo, modificarlo, ripubblicarlo o riutilizzarlo senza autorizzazione scritta. Lo stesso vale per il nome «AIB Camera», le icone e gli altri asset di brand.`,
    updatesTitle: 'Aggiornamenti',
    updatesBody:
      'L’app e questi termini possono cambiare. La data di «Ultimo aggiornamento» verrà rivista in caso di modifiche sostanziali. Continuare a usare l’app dopo un aggiornamento implica l’accettazione dei termini rivisti.',
    contactsTitle: 'Contatti',
    contactsBodyHtml:
      'Sito dello sviluppatore: <a href="https://smnl.dev/?ref=aib-camera-terms">smnl.dev</a> · URL termini: <a data-aib="terms">aib.smnl.dev/camera/terms</a> · Privacy: <a data-aib="privacy">aib.smnl.dev/camera/privacy</a>',
    contactsMailHtml:
      'Domande sui termini o sull’app: <a href="mailto:stefano@smnl.dev">stefano@smnl.dev</a>.',
  },
  accessibility: {
    title: 'Accessibilità: AIB Camera',
    description:
      'Come usare AIB Camera su iPhone con VoiceOver, testo più grande e tema scuro, le alternative ai gesti e i limiti noti.',
    heading: 'Accessibilità di AIB Camera',
    updated:
      'Ultimo aggiornamento: 26 dicembre 2026 · Versione 1.4.1 per iPhone',
    intro:
      'AIB Camera deve permettere a chiunque di scattare e condividere una foto con luogo e ora. Qui trovi cosa offre oggi l’app e dove deve ancora migliorare.',
    supportTitle: 'Cosa offre l’app',
    support: [
      {
        title: 'VoiceOver',
        body: 'Le schede e i comandi principali della fotocamera, della mappa e della foto aperta hanno un nome che VoiceOver può leggere, anche quando mostrano solo un’icona. Il nome del flash dice se è acceso o spento, quello dello zoom il fattore attuale.',
      },
      {
        title: 'Testo più grande',
        body: 'I testi dell’interfaccia seguono la dimensione scelta nelle impostazioni di iPhone. Il timbro ha una regolazione separata: piccolo, medio o grande.',
      },
      {
        title: 'Tema chiaro e scuro',
        body: 'L’app segue il tema di iPhone, oppure puoi sceglierne uno fisso nelle Impostazioni. La cartografia resta sempre chiara.',
      },
      {
        title: 'Timbro leggibile',
        body: 'Puoi rendere più opaco lo sfondo del timbro, fino al 100%, per staccare il testo dalla foto.',
      },
      {
        title: 'Non solo colore',
        body: 'Il punto mirato è indicato anche a parole sul timbro, il flash cambia icona e i messaggi di errore hanno sempre un testo.',
      },
      {
        title: 'Non solo suono',
        body: 'Nessuna informazione arriva solo tramite un suono.',
      },
    ],
    gesturesTitle: 'Alternative ai gesti',
    gesturesLead: 'Ogni gesto sul mirino e sulla mappa ha un’alternativa.',
    gestures: [
      {
        title: 'Pizzicare per lo zoom',
        body: 'Usa il pulsante dello zoom e scegli un fattore dal menu.',
      },
      {
        title: 'Tenere premuto il mirino',
        body: 'Usa il pulsante Punta, nella fotocamera o nella mappa.',
      },
      {
        title: 'Scorrere verso le foto',
        body: 'Usa la scheda Foto o l’anteprima dell’ultimo scatto.',
      },
      {
        title: 'Trascinare il punto mirato',
        body: 'Rivolgi il telefono verso il punto, apri Punta e scrivi la distanza in metri.',
      },
    ],
    limitsTitle: 'Limiti noti',
    limitsLead: 'Questi punti possono rendere l’app più difficile da usare:',
    limits: [
      'Nella galleria VoiceOver non distingue le foto per nome e non dice quali sono selezionate. Per aprire l’ultimo scatto usa l’anteprima nella fotocamera.',
      'Nella configurazione del timbro gli interruttori non leggono la voce a cui si riferiscono: il nome si trova subito prima.',
      'Nelle scelte affiancate, come tema, lingua e Qui/Mirato, VoiceOver non dice quale opzione è attiva.',
      'I messaggi di conferma e di errore scompaiono dopo circa 4 secondi e VoiceOver potrebbe non annunciarli.',
      'L’app non descrive a voce cosa inquadra la fotocamera, e la cartografia è solo visiva.',
      'Il testo stampato sulla foto fa parte dell’immagine. Per inviarlo in una forma leggibile dagli screen reader, copia le informazioni dalla scheda Mappa quando scatti: riguardano il punto attuale, non le foto precedenti.',
      'Con i caratteri molto grandi alcune etichette possono risultare tagliate.',
      'I suggerimenti nei campi di testo vuoti hanno un contrasto basso.',
    ],
    contactTitle: 'Segnala un problema',
    contactBody:
      'Se qualcosa ti impedisce di usare l’app, scrivi indicando il modello di iPhone, la versione dell’app e la funzione di accessibilità che usi:',
    contactEmergency:
      'Questo indirizzo non serve per le emergenze: in caso di incendio chiama il 112.',
  },
}

const en: AibCopy = {
  nav: {
    homeAria: 'AIB Camera: home',
    guide: 'Guide',
    changelog: 'Changelog',
    privacy: 'Privacy',
    terms: 'Terms',
    accessibility: 'Accessibility',
    langIt: 'IT',
    langEn: 'EN',
    langSwitchAria: 'Select language',
  },
  footer: {
    brand: 'AIB Camera',
  },
  home: {
    metaTitle: 'AIB Camera: photos with date, time and GPS for wildfires',
    description:
      'Free iPhone app that stamps date, time and GPS coordinates on wildfire photos. Works offline, no account needed. Coming soon to Android.',
    lead: 'The camera that writes where and when on every photo.',
    status:
      'Available for iPhone on the App Store. Coming soon to Android. It does not replace calling 112.',
    appStoreCta: 'Download on the App Store',
    appStoreUrl: 'https://apps.apple.com/app/id6824997033',
    testerCta: 'Try the Android version',
    testerSubject: 'AIB Camera testing on Android',
    testerBody:
      'Hi, I would like to try AIB Camera on Android.\n\nPhone model and Android version:\nEmail of the phone’s Google account:\n',
    intro1:
      'Use it to document a wildfire: take the photo, share it with whoever needs to see it, or read the coordinates to emergency responders (e.g. 112).',
    intro2:
      'It is made for anyone: citizens, volunteers and operators. It is free, needs no account and is built by a volunteer.',
    stampTitle: 'What the stamp says',
    stampLead:
      'Four lines, burned into the photo. They stay readable wherever you send it.',
    stampNotes: {
      dateTime:
        'When the photo was taken, always in the Europe/Rome time zone.',
      coordinates:
        'GPS position as N/E, decimal, or degrees, minutes and seconds.',
      readings:
        'GPS accuracy, altitude, compass heading and wind, when available.',
      place: 'The place name, if it could be resolved.',
    },
    aim: {
      title: 'The point you can’t reach',
      lead: 'Aim the phone at the smoke and enter how far it is. The app estimates the coordinates of that point, not yours.',
      heading: 'Heading',
      distance: 'Distance',
      estimate: 'Aimed target (estimated)',
      hint: 'Drag the target on the map or use the sliders.',
    },
    featuresLabel: 'From the shot to the log',
    features: [
      {
        title: 'Aimed target',
        body: 'Point at a distant hotspot and enter the distance: the app estimates its coordinates from GPS and compass. The stamp marks it as an estimate.',
      },
      {
        title: 'Fast shutter',
        body: 'Take several photos in a row without waiting for the stamp. You can shoot even without a GPS signal.',
      },
      {
        title: 'Map',
        body: 'Check your position or the aimed target, copy the coordinates, open them in Maps, or save the map as a stamped photo.',
      },
      {
        title: 'Gallery',
        body: 'Photos stay in the app, ready to share. If you like, they are also copied to your phone’s gallery.',
      },
      {
        title: 'Capture log',
        body: 'Every shot leaves a line with ID, date and coordinates, even if you later delete the photo. Export it all as CSV.',
      },
      {
        title: 'Works offline',
        body: 'Capture, stamp, gallery and log need no network. Place, wind and the map background are added when you are connected.',
      },
    ],
    guideTitle: 'Field guide',
    guideBodyHtml:
      'How to use the app in the field, from permissions to the checklist. Read it on the web or as a PDF. <a data-aib="guide">Open the guide</a>.',
    guideLink: 'Open the guide',
    privacyTitle: 'Privacy and terms',
    privacyBodyHtml:
      'Photos, settings and the capture log stay on the device. When online, coordinates are used to look up place and wind. Read the <a data-aib="privacy">privacy policy</a> and the <a data-aib="terms">terms of use</a>.',
    contactsTitle: 'Contact',
    contactsBodyHtml:
      'Questions about the app: <a href="mailto:stefano@smnl.dev">stefano@smnl.dev</a>.',
  },
  guide: {
    title: 'Field guide: AIB Camera',
    description:
      'How to use AIB Camera in the field: permissions, capture, coordinate stamp, gallery, capture log and limits. Read it online or download the PDF.',
    heading: 'Field guide',
    leadHtml:
      'How AIB Camera works in the field: permissions, capture, stamp, gallery, and capture log. Reference version <strong>1.4.1</strong>.',
    downloadPdf: 'Download PDF',
    openPdf: 'Open PDF',
    pdfHref: '/docs/aib-camera-field-guide.pdf',
    pdfFilename: 'aib-camera-field-guide.pdf',
  },
  changelog: {
    title: 'Changelog: AIB Camera',
    description:
      'AIB Camera release notes: what changed in each version, from 1.0.0 to the current release.',
    heading: 'Changelog',
    leadHtml:
      'What changed in each version. The current one is <strong>1.4.1</strong>, on the App Store for iPhone and coming soon to Android.',
  },
  privacy: {
    title: 'Privacy policy: AIB Camera',
    description:
      'How AIB Camera handles data: photos, settings and the capture log stay on the phone. What uses the network and how to turn it off.',
    heading: 'Privacy policy: AIB Camera',
    updated: 'Last updated: 24 December 2026',
    intro1Html:
      'AIB Camera is a mobile app for field photography in wildfire response (AIB) and similar situations. It is open to anyone: useful for stamped, geotagged photos, sharing them (WhatsApp, Telegram, …), or reading coordinates to emergency responders (e.g. 112).',
    intro2: 'This policy describes how the app handles data on the device.',
    summaryTitle: 'In short',
    summary: [
      'The app is <strong>offline-first</strong>. Photos, settings, in-app gallery, and capture log stay on the device.',
      'There is no <strong>account</strong>, <strong>analytics SDK</strong>, or developer-managed <strong>cloud sync</strong>.',
      'The <strong>camera</strong> is required to take photos.',
      '<strong>Location</strong> is optional and is used to print coordinates, altitude, heading, wind (when available), and place on photos, show them on the <strong>Map</strong> tab, and write matching GPS EXIF fields when possible. You can also lock an <strong>aimed target</strong> (GPS + compass + entered distance): estimated coordinates can replace your position on the stamp and map until you clear them.',
      '<strong>Photos library</strong> access is optional (requested early after Camera, like Location) and is used to save stamped photos into the “AIB Camera” album and remove those copies when you delete items in the app.',
      'Network is used for optional <strong>reverse geocoding</strong> (GPS → place label), optional <strong>current wind</strong> for the stamp point (Open-Meteo: speed and direction; cached on device; omitted offline; capture never waits on the request), and for <strong>map tiles</strong> (OpenTopoMap via Leaflet on iOS and Android: not Google Maps) when you open the Map tab. Nearby place labels and wind samples may stay cached for offline reuse. Copying coordinates or opening a maps link does not require map tiles. Saving the map as a photo captures the on-screen view and stamps it on device.',
      'The wind lookup sends the exact coordinates of the stamp point to <strong>Open-Meteo</strong>, without your name, photos, capture ID, or install ID. Open-Meteo states that its server logs may contain IP addresses and coordinates and are deleted after 90 days (<a href="https://open-meteo.com/en/terms">Open-Meteo terms</a>). To avoid this, turn off <strong>Wind</strong> in the stamp settings.',
    ],
    dataTitle: 'Data processed by the app',
    colData: 'Data',
    colWhere: 'Where it stays',
    colWhy: 'Why',
    dataRows: [
      {
        data: 'Camera image',
        where: 'On device (app storage; optionally Photos library)',
        why: 'Capture and share stamped field photos',
      },
      {
        data: 'Date and time',
        where: 'Printed on the JPEG (Europe/Rome); also EXIF DateTime',
        why: 'Operational context on the photo',
      },
      {
        data: 'GPS coordinates, accuracy, altitude, heading',
        where: 'On device; on stamp / EXIF when available',
        why: 'Location context on the photo',
      },
      {
        data: 'Aimed-target estimate (distance + heading)',
        where:
          'On device (session sticky point); may appear on stamp / log / EXIF GPS',
        why: 'Coordinates of what you are pointing at, not only your position',
      },
      {
        data: 'Current wind (speed, direction)',
        where:
          'On device; optional Open-Meteo lookup with lat/lon; local cache; stamp only',
        why: 'Weather context on the photo / map stamp',
      },
      {
        data: 'Place label (reverse geocode)',
        where:
          'On device; optional network lookup; local cache; may appear in EXIF',
        why: 'Human-readable place on the stamp',
      },
      {
        data: 'Capture ID (UUID)',
        where: 'On device (capture log); EXIF ImageUniqueID / UserComment JSON',
        why: 'Identify photos taken with this app',
      },
      {
        data: 'Install ID (UUID)',
        where: 'On device (local storage); Settings (tap to copy); CSV export',
        why: 'Tie capture-log CSVs to a specific installation',
      },
      {
        data: 'Custom stamp text',
        where: 'On device (settings); may appear in EXIF description / comment',
        why: 'Optional notes on the photo',
      },
      {
        data: 'App settings',
        where: 'On device (local storage)',
        why: 'Remember stamp preferences, theme, and UI language',
      },
      {
        data: 'Map view (optional)',
        where:
          'On device only; map software bundled in the app; OpenTopoMap background when online',
        why: 'Show the effective point; copy coordinates; save map as a local photo',
      },
    ],
    logTitle: 'Capture log',
    logBodyHtml:
      'Each successful shot is recorded in a local <strong>capture log</strong> (ID, date/time, and coordinates when available). The log stays on the device even if you delete the photo from the in-app gallery or system album. It is not uploaded. You can open it from Settings, copy an ID to compare with EXIF on a shared JPEG, or export everything as CSV via the system share sheet. Each app install also has a local <strong>install ID</strong> (UUID), shown in Settings. There you can tap <strong>Version</strong> or <strong>Install ID</strong> to copy the value. The install ID is written in the <code data-aib="code">install_id</code> CSV column so logs from multiple devices stay distinguishable. Reinstalling the app creates a new ID. The version string is only the app build label (not a tracking identifier).',
    exifTitle: 'EXIF metadata',
    exifBodyHtml:
      'After the visual stamp on photos, the app tries to write standard EXIF tags on the saved JPEG (for example <code data-aib="code">Software</code>, <code data-aib="code">Artist</code>, <code data-aib="code">ImageUniqueID</code>, GPS fields, and a JSON <code data-aib="code">UserComment</code>). If the device build cannot write EXIF, the photo remains saved with the visual stamp and the capture-log entry. If stamp compositing also fails, the unstamped JPEG still remains in the in-app gallery.',
    noBackendHtml: `The developer does <strong>not</strong> run a backend that receives photos, location, settings, capture IDs, or install IDs. You can check how the app handles data in the <a href="${products.camera.repo}" class="aib-link">source code</a>, which is public.`,
    permissionsTitle: 'Permissions',
    permissions: [
      '<strong>Camera</strong>: required to take photos.',
      '<strong>Location (while using)</strong>: optional. If denied you can still shoot; geo lines on the stamp show unavailable and GPS EXIF fields are omitted.',
      '<strong>Photos / media library</strong>: optional (prompted early after Camera, like Location): save stamped photos to the “AIB Camera” album and remove those copies when you delete them in the app. The in-app gallery remains the source of truth even if this permission is denied.',
    ],
    shareTitle: 'Sharing',
    shareBody:
      'If you use the system share sheet (WhatsApp, Mail, Files, etc.), the shared photo (including any EXIF written into the file), a capture-log CSV, or location text from the Map tab leaves the app under the rules of the app or service you choose. Opening a point in Apple Maps or Google Maps follows that app’s rules. That is outside AIB Camera’s control.',
    minorsTitle: 'Children’s privacy',
    minorsBody:
      'The app is not directed at children and does not knowingly collect personal data from minors.',
    changesTitle: 'Changes',
    changesBody:
      'If this policy changes in a material way, the “Last updated” date above will be revised. Continuing to use the app after an update means you accept the revised policy.',
    contactsTitle: 'Contact',
    contactsBodyHtml:
      'Developer site: <a href="https://smnl.dev/?ref=aib-camera-privacy">smnl.dev</a> · Policy URL: <a data-aib="privacy">aib.smnl.dev/en/camera/privacy</a> · Terms: <a data-aib="terms">aib.smnl.dev/en/camera/terms</a>',
    contactsMailHtml:
      'Privacy questions about AIB Camera: <a href="mailto:stefano@smnl.dev">stefano@smnl.dev</a>.',
  },
  terms: {
    title: 'Terms of use: AIB Camera',
    description:
      'AIB Camera terms of use: an independent, unofficial app, open to anyone, provided as is and with no institutional affiliation.',
    heading: 'Terms of use: AIB Camera',
    updated: 'Last updated: 24 December 2026',
    intro1Html:
      'These terms govern use of the <strong>AIB Camera</strong> mobile app. By downloading, installing, or using the app you accept these terms. If you do not accept them, do not use the app.',
    intro2Html:
      'AIB Camera is an <strong>independent, unofficial</strong> project made by a volunteer. It is <strong>not</strong> affiliated with, endorsed by, or built by Civil Protection, the Fire Service, Regione Lombardia, or any other public institution. Do not use institutional logos, seals, or names in the app in a way that could suggest official endorsement.',
    whoTitle: 'Who may use it',
    whoBodyHtml:
      '<strong>Anyone.</strong> The app is <strong>not</strong> limited to a specific organization, crew, or professional role (Civil Protection, Fire Service, or others). It is made for anyone. Typical uses: document a wildfire or similar situation, share the stamped photo (WhatsApp, Telegram, Mail, …), or read coordinates and other details to emergency responders (e.g. 112). Volunteers and organizations may also use it if they wish: that does not make it exclusive to them.',
    purposeTitle: 'What the app is for',
    purposeBodyHtml:
      'AIB Camera helps you take field photos with date/time, location (when available), and custom text printed on the JPEG, plus a local capture log. It is a <strong>support tool</strong> for personal documentation and sharing: it does <strong>not</strong> replace official procedures, forms, command systems, or institutional archives.',
    allowedTitle: 'Allowed use',
    allowed: [
      'Use the app for field photography related to wildfires (AIB) or similar situations, in compliance with applicable law.',
      'Do not present the app, photos, or metadata as official or institutionally certified documentation.',
      'Do not use the app for illegal activity, harassment, or to deceptively alter coordinates, times, or context on the photo.',
      'You are responsible for what you capture, share, or export (photos, EXIF, log CSV), including destination and recipients.',
    ],
    aimTitle: 'Location and aimed target',
    aimBodyHtml:
      'GPS, compass, altitude, and place depend on the device, permissions, and signal conditions. <strong>Aimed target</strong> mode (distance + heading) produces a ground <strong>estimate</strong> along the compass: it is not a GNSS fix on the target and is not certified. Do not base safety decisions or official reports solely on these values.',
    asIsTitle: 'Availability and “as is”',
    asIsBody1Html:
      'The app is provided <strong>“as is”</strong> and <strong>“as available”</strong>, without warranties of any kind, express or implied, including fitness for a particular purpose. In particular there is no guarantee of: continuity of service, GPS/compass/aimed-target accuracy, EXIF completeness, Photos album save, or identical behavior on all devices.',
    asIsBody2Html:
      'In emergencies the app aims to remain usable without network or GPS, but it does <strong>not</strong> replace radio communications, safety procedures, or operational judgment in the field.',
    liabilityTitle: 'Limitation of liability',
    liabilityBody:
      'To the extent permitted by applicable law, the developer is not liable for direct or indirect damages, data loss, wrong operational decisions, or consequences arising from use of or inability to use AIB Camera: including inaccurate position estimates or photos shared with third parties.',
    privacyTitle: 'Privacy and data',
    privacyBodyHtml:
      'How the app handles data is described in the <a data-aib="privacy">privacy policy</a>. In short: mostly on-device processing, with no account or developer-managed cloud sync.',
    ipTitle: 'Intellectual property',
    ipBodyHtml: `The app, the name “AIB Camera” as used here, and related site materials belong to the developer, subject to third-party components (open-source libraries, fonts, etc.) under their licenses. No license is granted to trademarks or marks of public institutions. The <a href="${products.camera.repo}" class="aib-link">source code</a> is public for transparency, but <a href="${products.camera.repo}/blob/main/LICENSE" class="aib-link">all rights are reserved</a>: you may not copy, modify, republish, or reuse it without written permission. The same applies to the “AIB Camera” name, icons, and other brand assets.`,
    updatesTitle: 'Updates',
    updatesBody:
      'The app and these terms may change. The “Last updated” date will be revised for material changes. Continuing to use the app after an update means you accept the revised terms.',
    contactsTitle: 'Contact',
    contactsBodyHtml:
      'Developer site: <a href="https://smnl.dev/?ref=aib-camera-terms">smnl.dev</a> · Terms URL: <a data-aib="terms">aib.smnl.dev/en/camera/terms</a> · Privacy: <a data-aib="privacy">aib.smnl.dev/en/camera/privacy</a>',
    contactsMailHtml:
      'Questions about the terms or the app: <a href="mailto:stefano@smnl.dev">stefano@smnl.dev</a>.',
  },
  accessibility: {
    title: 'Accessibility: AIB Camera',
    description:
      'Using AIB Camera on iPhone with VoiceOver, larger text and the dark theme, plus alternatives to gestures and known limits.',
    heading: 'AIB Camera accessibility',
    updated: 'Last updated: 26 December 2026 · Version 1.4.1 for iPhone',
    intro:
      'AIB Camera should let anyone take and share a photo with its place and time. This page explains what the app offers today and where it still needs to improve.',
    supportTitle: 'What the app offers',
    support: [
      {
        title: 'VoiceOver',
        body: 'The tabs and the main controls for the camera, the map and an open photo have names VoiceOver can read, even when they only show an icon. The flash name says whether it is on or off, and the zoom name gives the current level.',
      },
      {
        title: 'Larger text',
        body: 'Interface text follows the size set in your iPhone settings. The stamp has its own setting: small, medium or large.',
      },
      {
        title: 'Light and dark themes',
        body: 'The app follows your iPhone’s theme, or you can pick a fixed one in Settings. The map itself always stays light.',
      },
      {
        title: 'Readable stamp',
        body: 'You can make the stamp background more opaque, up to 100%, so the text stands out from the photo.',
      },
      {
        title: 'Not colour alone',
        body: 'The aimed target is also named in words on the stamp, the flash changes icon, and error messages always include text.',
      },
      {
        title: 'Not sound alone',
        body: 'No information is given only through sound.',
      },
    ],
    gesturesTitle: 'Alternatives to gestures',
    gesturesLead:
      'Every gesture on the viewfinder and the map has an alternative.',
    gestures: [
      {
        title: 'Pinch to zoom',
        body: 'Use the zoom button and pick a level from the menu.',
      },
      {
        title: 'Press and hold the viewfinder',
        body: 'Use the Aim button, on the camera or the map.',
      },
      {
        title: 'Swipe to photos',
        body: 'Use the Photos tab or the preview of your latest shot.',
      },
      {
        title: 'Drag the aimed target',
        body: 'Point the phone at the target, open Aim and enter the distance in metres.',
      },
    ],
    limitsTitle: 'Known limits',
    limitsLead: 'These can make the app harder to use:',
    limits: [
      'In the gallery, VoiceOver does not tell photos apart by name or say which ones are selected. To open your latest shot, use the preview on the camera screen.',
      'In the stamp settings, switches do not read out the item they control: its name comes just before.',
      'In side-by-side choices, such as theme, language and Me/Target, VoiceOver does not say which option is active.',
      'Confirmation and error messages disappear after about 4 seconds, and VoiceOver may not announce them.',
      'The app does not describe aloud what the camera is pointing at, and the map itself is visual only.',
      'Text stamped on a photo is part of the image. To send it in a form screen readers can read, copy the details from the Map tab when you take it: they describe the current point, not earlier photos.',
      'At very large text sizes some labels may be cut off.',
      'Hints in empty text fields have low contrast.',
    ],
    contactTitle: 'Report a problem',
    contactBody:
      'If something stops you from using the app, write to us with your iPhone model, the app version and the accessibility feature you use:',
    contactEmergency:
      'This address is not for emergencies: if there is a fire, call 112.',
  },
}

const catalogs: Record<AibLocale, AibCopy> = { it, en }

export function aibCopy(locale: AibLocale): AibCopy {
  return catalogs[locale] ?? catalogs.it
}

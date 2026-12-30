<!-- Regenera body HTML: npm run docs:aib-camera-changelog (da apps/site) → assets/changelog.body.html -->

# Novità: AIB Camera

## 1.4.2 (28 dicembre 2026)

- **Nuovo indirizzo:** guida operativa, privacy, termini e link a OpenAIB nelle Impostazioni si aprono ora su [openaib.io](https://openaib.io). I vecchi link continuano a funzionare.

## 1.4.1 (25 dicembre 2026)

- **Nuova icona:** AIB Camera ora fa parte di **OpenAIB**, insieme ad AIB SITAC. Cambiano l’icona dell’app e la schermata di avvio; foto, impostazioni e album «AIB Camera» restano come prima.
- **Impostazioni:** nuovo link al sito di OpenAIB.

## 1.4.0 (23 dicembre 2026)

- **Permessi al primo avvio:** richieste **in sequenza** (Fotocamera → Posizione → Foto) anziché sovrapposte, così la finestra di sistema per l’accesso a Foto compare in modo affidabile senza bloccare il mirino.
- **Libreria Foto coerente:** richiesta unica in lettura/scrittura allineata alle **Impostazioni**, così il salvataggio nell’album «AIB Camera», l’eliminazione e lo stato mostrato in Impostazioni corrispondono sempre.
- **Avviso non bloccante:** se il permesso Foto è negato, lo scatto mostra una sola volta per sessione un avviso discreto che ricorda che la foto resta salvata nell’app e può essere sincronizzata abilitando Foto nelle Impostazioni.
- **Mappa, risolto il crash su Android:** l’app poteva chiudersi aprendo la scheda Mappa con la posizione già disponibile, perché il timbro veniva disegnato a dimensione zero al primo frame.
- **Risolta un’altra chiusura su Android:** dopo aver cambiato dimensione del testo o lingua del telefono con l’app aperta, aprire Punta o la configurazione del timbro poteva chiudere l’app.
- **Eliminazione completa:** eliminando una foto dall’app si elimina anche la copia in galleria, senza più doppioni della prima foto. Se la conferma del telefono viene rifiutata, la foto resta in entrambe.
- **Mappa offline:** la mappa è ora inclusa nell’app. Posizione e pin compaiono anche senza rete, con un avviso se manca lo sfondo; se la mappa non si avvia compare **Ricarica la mappa**.
- **Mappa più leggibile:** timbro su fondo chiaro, crediti sempre visibili e pulsante per ricentrare dopo aver spostato la mappa.
- **Posizione:** l’app usa il GPS ad alta precisione, riparte da sola quando concedi il permesso in un secondo momento e non riusa posizioni più vecchie di 5 minuti.
- **Punto mirato:** il blocco è immediato anche senza rete, il pulsante **Blocca punto** spiega se mancano GPS o bussola, e un trascinamento non valido riporta il pin al suo posto.
- **Scatto più rapido:** la foto viene scattata subito, senza attendere la posizione. Se la fotocamera è occupata compare un avviso con **Riprova**; se il timbro non riesce, l’app lo segnala.
- **Galleria e registro scatti:** salvataggio più sicuro in caso di chiusura improvvisa o di scatti ravvicinati; su iOS le foto restano visibili dopo un aggiornamento dell’app.
- **Barra di stato (iPhone):** ora e batteria restano leggibili anche quando il tema dell’app è diverso da quello del telefono.
- **Crediti meteo:** in Impostazioni c’è il link a Open-Meteo, che fornisce i dati del vento.
- **Batteria e memoria:** fotocamera e mappa vengono rilasciate quando si usa un’altra scheda.

## 1.3.1 (16 dicembre 2026)

- **Barra di navigazione:** su **iOS** passa a `NativeTabs` con **Liquid Glass** nativo e icone Solar (solo icone); su **Android** barra inferiore standard non flottante ancorata al fondo con indicatore a pillola attivo e icone Solar; spaziatura tra mirino, pulsante di scatto e barra allineata su entrambe le piattaforme.
- **Mappa:** layout flessibile senza scorrimento della pagina, così trascinare la mappa o il pin mirato non fa mai scorrere lo schermo; i tile **OpenTopoMap** restano sempre in tema chiaro (con timbro ad alto contrasto) anche quando il tema dell’app è scuro.
- **Fotocamera (Android):** disattivato il flash bianco a tutto schermo nativo di `expo-camera` allo scatto, mantenendo solo il feedback pulito sul mirino.
- **Stabilità su dispositivi datati o con poca memoria:** ridimensionamento sicuro delle foto ad altissima risoluzione sotto i limiti GPU durante il timbro Skia con fallback CPU raster; ripristino automatico della WebView mappa se il sistema termina il renderer; pulizia automatica dei file JPEG temporanei in cache; nessun nuovo prompt di permesso Foto se negato definitivamente; salvataggio di galleria e registro scatti in file JSON locali (oltre il limite di 2 MB per riga di SQLite su Android); scrittura base64 nativa per lo snapshot mappa.

## 1.3.0 (9 dicembre 2026)

- **Tema in-app:** selettore **Tema** in Impostazioni (**Sistema**, **Chiaro** o **Scuro**), salvato sul dispositivo e sincronizzato con il tema del sistema operativo quando impostato su Sistema.
- **Fotocamera / zoom:** menu zoom compatto accanto allo scatto (mostra il fattore live oltre 2×); su **Android** i chip 1× / 2× / 4× usano il mapping lineare di `expo-camera` (`zoom` 0–1 × rapporto massimo assunto ~8×) così 2× e 4× non risultano più quasi identici a 1× / 2×; su **iOS** mapping allineato alla curva esponenziale di `expo-camera` e logica zoom estratta in `useCameraZoom`.
- **Mappa:** tile **OpenTopoMap** con supporto Retina/HiDPI (`detectRetina`), over-zoom sicuro oltre il livello nativo 17, implementazione Leaflet/WebView semplificata con buffer più ampio, caricamento a fine zoom, retry e fallback offline sicuro; meno inject GPS durante il pan; pulsante **Mappe** (prima «Apri nelle mappe»); «Salva come foto» sulla mappa stampa l’ora del salvataggio anziché un tick GPS vecchio.
- **Tab bar:** capsula a vetro semitrasparente adattata a tema chiaro e scuro; su Android sotto API 31 solo wash opaco (niente blur nativo instabile).
- **Galleria Foto:** dentro ogni giorno gli scatti sono ordinati dal più recente al più vecchio (ultimo scatto in alto a sinistra), allineato al visualizzatore.
- **Stabilità / memoria:** rilascio esplicito degli oggetti nativi Skia dopo ogni timbro su foto e ripristino pulito della WebView mappa su dispositivi con poca memoria.

## 1.2.2 (8 novembre 2026)

- **Vento attuale** sul timbro (Fotocamera e Mappa): velocità e direzione da Open-Meteo per il punto effettivo (Qui o Mirato).
- Interruttore **Vento** in Configurazione del timbro; cache locale; omesso offline; lo scatto non attende la richiesta di rete.
- Altitudine sul timbro senza suffisso «s.l.m.» (solo metri).
- Luogo sul timbro: wrapping più largo (tipicamente al massimo **2 righe**).
- Etichetta foglio Punta: **Distanza** (senza «(m)»; il suffisso `m` resta sul campo).
- Punto mirato: rimosso il limite di **50 km** su distanza (digitazione e trascinamento mappa).

## 1.2.1 (7 novembre 2026)

- **Mappa** unificata: Leaflet + OpenStreetMap HOT su **iOS e Android** (niente Apple Maps / Google Maps SDK; nessuna API key). Dark mode senza CARTO (i tile CARTO richiedono una chiave dal 2026).
- Mappa più alta con **timbro live** sopra (come in Fotocamera), al posto della scheda testo separata.
- Azioni mappa: **Copia**, **Apri nelle mappe**, **Salva come foto** (mappa + pin + timbro nella galleria in-app, come uno scatto).
- Galleria: **3 colonne** in verticale, **5** in orizzontale.
- Permesso **Foto** chiesto subito dopo la fotocamera (come la posizione), per sincronizzare l’album «AIB Camera».
- Tema chiaro: chrome fotocamera e selezione tab bar più leggibili; chip zoom nero (chiaro) / bianco (scuro).
- **Zoom** Android: mapping corretto sul massimo dello zoom del dispositivo; chip 1× / 2× / 4× e pinch più affidabili.
- **Punto mirato**: preset distanza **1 / 2 / 5 / 10 km**; campo metri libero con suffisso **m**; area di tocco del pin più ampia per trascinarlo.
- **Formato coordinate** in Configurazione del timbro (N/E, decimali, GMS), come per il formato data.

## 1.2.0 (5 novembre 2026)

- **Scheda Mappa**: mappa del punto effettivo (Qui o Mirato), con linee di posizione allineate al timbro, copia/condivisione e apertura nell’app Mappe di sistema.
- Pin rosso del punto mirato **trascinabile** sulla mappa: al rilascio aggiorna metri e direzione dal GPS live.
- Stesso foglio **Punta** da Fotocamera e da Mappa.
- **Visualizzatore foto** con scorrimento tra gli scatti e filmstrip in basso (condivisione ed eliminazione dello scatto corrente).

## 1.1.0 (3 novembre 2026)

- Supporto **rotazione** del dispositivo (portrait e landscape).
- Mirino con bande nere adattive: in orizzontale i controlli passano alle **rail laterali**.
- Direzione bussola sul timbro **corretta** in base all’orientamento dello schermo, così segue la fotocamera anche in landscape.
- Fix della dipendenza `expo-screen-orientation` per le build native.

## 1.0.2 (3 novembre 2026)

- Tab bar flottante **condivisa** su iOS e Android (vetro con `expo-blur`), al posto del liquid glass nativo solo iOS.
- Icone **Solar Linear** unificate su entrambe le piattaforme.
- Icona adaptive Android aggiornata.

## 1.0.1 (29 ottobre 2026)

- **Punto mirato**: distanza (preset o metri liberi) + GPS + bussola per stimare le coordinate di ciò a cui punti; etichetta «Punto mirato (stimato)» sul timbro.
- Interfaccia in **inglese** selezionabile da Impostazioni (default italiano).
- **Termini di utilizzo** pubblicati sul sito.
- Condivisione di **più immagini** dalla galleria.
- Migliorie a GPS/bussola/luogo: filtro accuratezza heading, smoothing circolare, etichetta di luogo più stabile.
- Licenza PolyForm Noncommercial, URL privacy/store e flusso di build/submit locali.

## 1.0.0 (23 ottobre 2026)

Prima versione pubblica.

- Fotocamera di campo con mirino letterbox e **timbro live** (data/ora Europe/Rome, GPS, altitudine, direzione, luogo, testo personalizzato).
- Timbro **bruciato** sul JPEG (Skia) e scrittura EXIF best-effort (ID scatto, GPS, UserComment JSON).
- **Galleria in-app** come fonte di verità; album Foto «AIB Camera» opzionale.
- **Registro scatti** locale (UUID) con esportazione CSV; ID installazione in Impostazioni.
- Impostazioni per i campi del timbro; pinch-to-zoom sul mirino.
- Offline-first, senza account né sync cloud; scatto utilizzabile anche senza GPS.
- Expo SDK 58, icona e splash di brand.

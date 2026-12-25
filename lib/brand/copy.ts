import type { DrawingId } from '@/lib/brand/drawings'
import type { MarkVariant } from '@/lib/brand/mark'
import type { neutralPalette, terrainPalette } from '@/lib/brand/palette'
import type { AibLocale } from '@/lib/locale'

type Item = { title: string; body: string }

type BrandCopy = {
  title: string
  metaTitle: string
  description: string
  lead: string
  logoTitle: string
  logoLead: string
  backgrounds: Record<'light' | 'dark' | 'red', string>
  marks: Record<MarkVariant, Item>
  spaceTitle: string
  spaceAlt: string
  logoRules: string[]
  colorTitle: string
  colorLead: string
  red: Item
  lightAndDark: string
  neutralsTitle: string
  neutrals: Record<keyof typeof neutralPalette, Item>
  terrainColorsTitle: string
  terrainColors: Record<keyof typeof terrainPalette, Item>
  tacticalTitle: string
  tacticalBody: string
  typeTitle: string
  typeLead: string
  typeRoles: { role: string; sample: string; spec: string }[]
  drawingsTitle: string
  drawingsLead: string
  drawings: Record<DrawingId, Item>
  drawingRulesTitle: string
  drawingRules: string[]
  groundTitle: string
  groundLead: string
  ground: Record<'contours' | 'relief' | 'profile', Item>
  layoutTitle: string
  layoutLead: string
  measures: { value: string; body: string }[]
  styleTitle: string
  style: Item[]
  pressTitle: string
  pressBody: string
  pressContents: string[]
  pressDownload: string
  usageTitle: string
  usage: string[]
  files: string
}

const it: BrandCopy = {
  title: 'Il marchio',
  metaTitle: 'Il marchio: logo, colori e disegni',
  description:
    'Le specifiche del marchio: logo, colori, caratteri, disegni, terreno e regole d’uso per il sito e le app Camera e SITAC.',
  lead: 'Un pezzo di terreno e gli strumenti per misurarlo. Ogni segno viene da lì: se potrebbe stare sul sito di chiunque altro, non lo usiamo.',
  logoTitle: 'Una cima e il suo punto',
  logoLead:
    'Il logo è il segno cartografico del punto trigonometrico, un triangolo con un punto. La base è aperta, così si legge anche come una A.',
  backgrounds: {
    light: 'Su chiaro: tutto nero',
    dark: 'Su scuro e sulle foto: tutto bianco',
    red: 'Su rosso, solo nelle icone: tutto bianco',
  },
  marks: {
    brand: { title: 'Marchio', body: 'Il punto misurato.' },
    camera: { title: 'Camera', body: 'Il punto diventa un obiettivo.' },
    sitac: { title: 'SITAC', body: 'Il punto diventa un segno sulla mappa.' },
  },
  spaceTitle: 'Spazio e misure',
  spaceAlt:
    'Il simbolo con un margine libero su ogni lato, largo quanto il suo punto.',
  logoRules: [
    'Lascia libero intorno al logo almeno un margine largo quanto il punto.',
    'Il simbolo non scende sotto i 16 px di altezza. Con la scritta, sotto i 24 px.',
    'Nella scritta “Open” è regolare e “AIB” è in grassetto.',
    'La cima non cambia mai. Cambia solo il punto, e solo per indicare un’app.',
    'Il logo è sempre di un solo colore: nero o bianco.',
    'Niente contorni, ombre, sfumature o rotazioni.',
  ],
  colorTitle: 'Neutri, e un solo rosso',
  colorLead:
    'L’interfaccia è in bianco, nero e grigi. Il rosso indica il punto che si sta misurando o leggendo.',
  red: {
    title: 'Rosso',
    body: 'Un solo accento per disegno: un bersaglio, un ago, una posizione. Nell’interfaccia segnala anche le azioni distruttive. Mai per testi, pulsanti principali o grandi superfici.',
  },
  lightAndDark: 'Chiaro e scuro',
  neutralsTitle: 'Neutri',
  neutrals: {
    canvas: { title: 'Fondo', body: 'La pagina' },
    surface: { title: 'Superficie', body: 'Sezioni e pannelli' },
    text: { title: 'Testo', body: 'Titoli e pulsanti principali' },
    muted: { title: 'Testo secondario', body: 'Paragrafi e note' },
    line: { title: 'Linee', body: 'Bordi e divisori' },
  },
  terrainColorsTitle: 'Terreno, solo sulle mappe',
  terrainColors: {
    land: { title: 'Suolo', body: 'Terreno aperto' },
    wood: { title: 'Bosco', body: 'Aree boscate' },
    contour: { title: 'Curve di livello', body: 'Quote' },
  },
  tacticalTitle: 'Colori tattici',
  tacticalBody:
    'Ogni colore appartiene al suo simbolo in SITAC. Non si usa mai come decorazione.',
  typeTitle: 'Geist, in tre ruoli',
  typeLead:
    'Un’unica famiglia per tutto. La versione a spaziatura fissa è riservata ai valori.',
  typeRoles: [
    {
      role: 'Titoli',
      sample: 'Fotografa il punto',
      spec: 'Geist 700, spaziatura stretta, iniziale maiuscola solo alla prima parola',
    },
    {
      role: 'Testo',
      sample: 'Ogni segno ha un orario, così puoi ripercorrere l’intervento.',
      spec: 'Geist da 400 a 600, per paragrafi, comandi ed elenchi',
    },
    {
      role: 'Dati',
      sample: '312° NW · 486 m',
      spec: 'Geist Mono 500, solo per ore, coordinate, letture e codici',
    },
  ],
  drawingsTitle: 'Strumenti, non illustrazioni',
  drawingsLead:
    'Ogni disegno è un vero strumento o segno topografico, e spiega la funzione che ha accanto.',
  drawings: {
    bearing: { title: 'Rilevamento', body: 'La direzione di un punto lontano' },
    viewfinder: { title: 'Mirino', body: 'Inquadrature in successione' },
    position: { title: 'Posizione', body: 'Un punto letto su due assi' },
    contactSheet: { title: 'Provino', body: 'Una foto tra le altre' },
    traverse: { title: 'Poligonale', body: 'Punti rilevati uno dopo l’altro' },
    compass: { title: 'Bussola', body: 'La direzione rispetto al nord' },
    triangulation: {
      title: 'Triangolazione',
      body: 'Un punto visto da tre stazioni',
    },
    callouts: { title: 'Richiami', body: 'Note legate a un punto' },
    perimeters: {
      title: 'Perimetri',
      body: 'Un incendio in momenti successivi',
    },
    mapSheet: { title: 'Foglio di mappa', body: 'Cornice, scala e nord' },
    clinometer: { title: 'Clinometro', body: 'L’inclinazione' },
    benchmark: { title: 'Caposaldo', body: 'Un riferimento fisso sul terreno' },
    scaleBar: { title: 'Scala grafica', body: 'Le distanze sulla mappa' },
  },
  drawingRulesTitle: 'Come si disegna',
  drawingRules: [
    'Linee da 1,5 px e un solo tipo di tratteggio.',
    'Un solo accento rosso, sulla cosa misurata.',
    'Niente persone, documenti, dispositivi o nuvole.',
    'Si deve capire anche senza didascalia.',
  ],
  groundTitle: 'Sempre lo stesso terreno',
  groundLead:
    'C’è un solo terreno, generato una volta e mostrato in tre modi. Non se ne disegna mai un secondo.',
  ground: {
    contours: {
      title: 'Curve di livello',
      body: 'Dall’alto. Linee sottili e neutre, con una più spessa ogni quattro. Dietro al testo restano appena visibili.',
    },
    relief: {
      title: 'Rilievo',
      body: 'Di scorcio, sempre su fondo scuro.',
    },
    profile: {
      title: 'Profilo',
      body: 'In sezione. Chiude ogni pagina sopra il piè di pagina, con il punto trigonometrico in cima.',
    },
  },
  layoutTitle: 'Una pagina come un foglio di mappa',
  layoutLead:
    'Bordi tratteggiati, croci rosse agli angoli e un righello sotto l’intestazione. Gli elenchi usano linee sottili, non schede.',
  measures: [
    { value: '12 px', body: 'Raggio degli angoli di pulsanti e comandi' },
    { value: '16 px', body: 'Raggio degli angoli di foto, mappe e pannelli' },
    { value: '1024 px', body: 'Larghezza massima della colonna' },
    { value: '44 px', body: 'Lato minimo di ciò che si tocca' },
    {
      value: '320 px',
      body: 'Lo schermo più stretto, senza scorrimento laterale',
    },
  ],
  styleTitle: 'Immagini, movimento e parole',
  style: [
    {
      title: 'Foto',
      body: 'Incendi veri, con autore e licenza indicati. Mai immagini generate con l’IA, persone riconoscibili o simboli istituzionali.',
    },
    {
      title: 'Movimento',
      body: 'Segue sempre un gesto di chi guarda e si riduce se il dispositivo lo chiede.',
    },
    {
      title: 'Parole',
      body: 'Frasi brevi che dicono a cosa serve una funzione sul terreno. I termini tecnici restano nelle guide.',
    },
  ],
  pressTitle: 'Press kit',
  pressBody:
    'Un unico file ZIP per chi vuole parlare del progetto. Puoi usarne il contenuto, senza modificarlo, in articoli, video e presentazioni che ne parlano.',
  pressContents: [
    'Logo completo e simboli di Camera e SITAC, in nero e in bianco, SVG e PNG',
    'Sei immagini di copertina, in italiano e in inglese',
    'Descrizione del progetto, link, contatti e regole d’uso',
  ],
  pressDownload: 'Scarica il press kit',
  usageTitle: 'Usare il marchio',
  usage: [
    'Nomi, loghi, icone e disegni sono protetti: per ogni uso diverso da quello del press kit serve un permesso scritto.',
    'Il progetto è indipendente e non ufficiale. Il marchio non va mai accostato a quelli di enti pubblici in modo da suggerire un’approvazione.',
  ],
  files: 'File del marchio su GitHub',
}

const en: BrandCopy = {
  title: 'The brand',
  metaTitle: 'The brand: logo, colours and drawings',
  description:
    'The brand specifications: logo, colours, type, drawings, terrain and rules of use for the site and the Camera and SITAC apps.',
  lead: 'One piece of ground, and the instruments that measure it. Every sign comes from there: if it could sit on anyone else’s site, we leave it out.',
  logoTitle: 'A summit and its point',
  logoLead:
    'The logo is the map sign for a trig point, a triangle with a dot. Its base is open, so it also reads as an A.',
  backgrounds: {
    light: 'On light: all black',
    dark: 'On dark and on photos: all white',
    red: 'On red, in icons only: all white',
  },
  marks: {
    brand: { title: 'Brand', body: 'The point being measured.' },
    camera: { title: 'Camera', body: 'The point becomes a lens.' },
    sitac: { title: 'SITAC', body: 'The point becomes a mark on the map.' },
  },
  spaceTitle: 'Space and size',
  spaceAlt: 'The mark with a clear margin on each side, as wide as its point.',
  logoRules: [
    'Keep a clear margin around the logo, at least as wide as the point.',
    'The mark is never less than 16 px high. With the wordmark, never less than 24 px.',
    'In the wordmark, “Open” is regular and “AIB” is bold.',
    'The summit never changes. Only the point does, and only to name an app.',
    'The logo is always one colour: black or white.',
    'No outlines, shadows, gradients or rotation.',
  ],
  colorTitle: 'Neutrals, and a single red',
  colorLead:
    'The interface is white, black and grey. Red marks the point being measured or read.',
  red: {
    title: 'Red',
    body: 'One accent per drawing: a target, a needle, a position. In the interface it also marks destructive actions. Never for text, main buttons or large areas.',
  },
  lightAndDark: 'Light and dark',
  neutralsTitle: 'Neutrals',
  neutrals: {
    canvas: { title: 'Canvas', body: 'The page' },
    surface: { title: 'Surface', body: 'Sections and panels' },
    text: { title: 'Text', body: 'Headings and main buttons' },
    muted: { title: 'Secondary text', body: 'Paragraphs and notes' },
    line: { title: 'Lines', body: 'Borders and dividers' },
  },
  terrainColorsTitle: 'Terrain, on maps only',
  terrainColors: {
    land: { title: 'Land', body: 'Open ground' },
    wood: { title: 'Wood', body: 'Wooded areas' },
    contour: { title: 'Contour lines', body: 'Elevation' },
  },
  tacticalTitle: 'Tactical colours',
  tacticalBody:
    'Each colour belongs to its symbol in SITAC. It is never used as decoration.',
  typeTitle: 'Geist, in three roles',
  typeLead: 'One family for everything. The monospaced cut is kept for values.',
  typeRoles: [
    {
      role: 'Headings',
      sample: 'Capture the point',
      spec: 'Geist 700, tight spacing, sentence case',
    },
    {
      role: 'Text',
      sample: 'Every mark has a time, so you can replay the incident.',
      spec: 'Geist 400 to 600, for paragraphs, controls and lists',
    },
    {
      role: 'Data',
      sample: '312° NW · 486 m',
      spec: 'Geist Mono 500, only for times, coordinates, readings and codes',
    },
  ],
  drawingsTitle: 'Instruments, not illustrations',
  drawingsLead:
    'Every drawing is a real instrument or survey sign, and explains the feature next to it.',
  drawings: {
    bearing: { title: 'Bearing', body: 'The direction of a distant point' },
    viewfinder: { title: 'Viewfinder', body: 'Frames taken in sequence' },
    position: { title: 'Position', body: 'A point read on two axes' },
    contactSheet: { title: 'Contact sheet', body: 'One photo among others' },
    traverse: { title: 'Traverse', body: 'Points surveyed one after another' },
    compass: { title: 'Compass', body: 'Direction relative to north' },
    triangulation: {
      title: 'Triangulation',
      body: 'One point seen from three stations',
    },
    callouts: { title: 'Callouts', body: 'Notes tied to a point' },
    perimeters: { title: 'Perimeters', body: 'A fire at successive moments' },
    mapSheet: { title: 'Map sheet', body: 'Frame, scale and north' },
    clinometer: { title: 'Clinometer', body: 'Inclination' },
    benchmark: { title: 'Benchmark', body: 'A fixed reference on the ground' },
    scaleBar: { title: 'Scale bar', body: 'Distances on the map' },
  },
  drawingRulesTitle: 'How they are drawn',
  drawingRules: [
    '1.5 px lines and a single dash pattern.',
    'One red accent, on the thing being measured.',
    'No people, documents, devices or clouds.',
    'It must make sense without its caption.',
  ],
  groundTitle: 'Always the same ground',
  groundLead:
    'There is one terrain, generated once and shown in three ways. A second one is never drawn.',
  ground: {
    contours: {
      title: 'Contour lines',
      body: 'From above. Thin and neutral, with every fourth line thicker. Behind text they stay barely visible.',
    },
    relief: { title: 'Relief', body: 'At an angle, always on dark.' },
    profile: {
      title: 'Profile',
      body: 'In section. It closes every page above the footer, with the trig point on its summit.',
    },
  },
  layoutTitle: 'A page like a map sheet',
  layoutLead:
    'Dashed edges, red crosses at the corners and a ruler under the header. Lists use thin lines, not cards.',
  measures: [
    { value: '12 px', body: 'Corner radius of buttons and controls' },
    { value: '16 px', body: 'Corner radius of photos, maps and panels' },
    { value: '1024 px', body: 'Maximum column width' },
    { value: '44 px', body: 'Smallest side of anything you tap' },
    {
      value: '320 px',
      body: 'The narrowest screen, with no sideways scrolling',
    },
  ],
  styleTitle: 'Images, motion and words',
  style: [
    {
      title: 'Photos',
      body: 'Real fires, with author and licence shown. Never AI-generated images, identifiable people or institutional symbols.',
    },
    {
      title: 'Motion',
      body: 'It always follows something the viewer does, and is reduced when their device asks for it.',
    },
    {
      title: 'Words',
      body: 'Short sentences that say what a feature does in the field. Technical terms stay in the guides.',
    },
  ],
  pressTitle: 'Press kit',
  pressBody:
    'One ZIP file for anyone who wants to cover the project. You may use its contents, unmodified, in articles, videos and talks about it.',
  pressContents: [
    'Full logo and the Camera and SITAC marks, in black and white, SVG and PNG',
    'Six cover images, in Italian and English',
    'Project description, links, contact and rules of use',
  ],
  pressDownload: 'Download the press kit',
  usageTitle: 'Using the brand',
  usage: [
    'Names, logos, icons and drawings are protected: any use beyond the press kit needs written permission.',
    'The project is independent and unofficial. The brand must never appear next to those of public bodies in a way that suggests endorsement.',
  ],
  files: 'Brand files on GitHub',
}

export const brandCopy = (locale: AibLocale) => (locale === 'en' ? en : it)

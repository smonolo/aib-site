const CC_BY_SA_3 = {
  name: 'CC BY-SA 3.0',
  href: 'https://creativecommons.org/licenses/by-sa/3.0/',
}

export const photos = {
  tuscolo: {
    src: '/photos/tuscolo-2007.jpg',
    place: { it: 'Monte Tuscolo, 2007', en: 'Monte Tuscolo, Italy, 2007' },
    author: 'Stef Mec',
    source: 'https://commons.wikimedia.org/wiki/File:Incendio_castelli.jpg',
    license: CC_BY_SA_3,
  },
  genoa: {
    src: '/photos/genoa-2009.jpg',
    place: { it: 'Genova, 2009', en: 'Genoa, Italy, 2009' },
    author: 'Janurah',
    source: 'https://commons.wikimedia.org/wiki/File:Bush_fire-_Genoa_2009.JPG',
    license: CC_BY_SA_3,
  },
  lasConchas: {
    src: '/photos/las-conchas-2011.jpg',
    place: { it: 'Las Conchas, USA, 2011', en: 'Las Conchas, USA, 2011' },
    author: 'Craig D. Allen, USGS',
    source:
      'https://commons.wikimedia.org/wiki/File:ConchasFire_Apache_Mesa_BAND_IMG_0325_cda.jpg',
    license: {
      name: 'CC BY 2.0',
      href: 'https://creativecommons.org/licenses/by/2.0/',
    },
  },
  smokeColumn: {
    src: '/photos/smoke-column-2013.jpg',
    place: { it: 'USA, 2013', en: 'USA, 2013' },
    author: 'USDA Forest Service',
    source: 'https://commons.wikimedia.org/wiki/File:A_(17995895644).jpg',
    license: null,
  },
} as const

export type PhotoId = keyof typeof photos

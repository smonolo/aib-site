const CC_BY_2 = {
  name: 'CC BY 2.0',
  href: 'https://creativecommons.org/licenses/by/2.0/',
}

export const photos = {
  smokeCloud: {
    src: '/photos/smoke-cloud-2012.jpg',
    place: { it: 'Wyoming, USA, 2012', en: 'Wyoming, USA, 2012' },
    author: 'Tony Hisgett',
    source:
      'https://commons.wikimedia.org/wiki/File:Forest_Fire_(8045036104).jpg',
    license: CC_BY_2,
  },
  simiValley: {
    src: '/photos/simi-valley-2003.jpg',
    place: { it: 'Simi Valley, USA, 2003', en: 'Simi Valley, USA, 2003' },
    author: 'Dennis W. Goff, U.S. Air Force',
    source:
      'https://commons.wikimedia.org/wiki/File:Simi_Valley_fire_California_USA.jpg',
    license: null,
  },
  lasConchas: {
    src: '/photos/las-conchas-2011.jpg',
    place: { it: 'Las Conchas, USA, 2011', en: 'Las Conchas, USA, 2011' },
    author: 'Craig D. Allen, USGS',
    source:
      'https://commons.wikimedia.org/wiki/File:ConchasFire_Apache_Mesa_BAND_IMG_0325_cda.jpg',
    license: CC_BY_2,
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

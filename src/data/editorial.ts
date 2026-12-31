import type {
  Article,
  Contributor,
  DepartmentSummary,
  PhilosophyItem,
} from '../types/editorial';

export const ASSETS = {
  heroUndergroundFashion:
    '/src/assets/images/hero_underground_fashion_1798697467397.jpg',
  featuredAtelierSilhouette:
    '/src/assets/images/featured_atelier_silhouette_1798697468363.jpg',
  articleDetailCover:
    '/src/assets/images/article_detail_cover_1798697468150.jpg',
  storyTokyoSilver:
    '/src/assets/images/story_tokyo_silver_1798697468560.jpg',
  storyConcreteSilk:
    '/src/assets/images/story_concrete_silk_1798697470131.jpg',
  storyNightShift:
    '/src/assets/images/story_night_shift_1798697469931.jpg',
} as const;

export const CONTRIBUTORS: Contributor[] = [
  {
    id: 'klara-lindqvist',
    name: 'Klara Lindqvist',
    city: 'Paris',
    role: 'Editor-in-Chief',
    bio: 'Editor-in-Chief of NOIR. Former architecture critic writing on textile materiality, brutalist spatial design, and independent European fashion houses from Paris.',
    shortBio:
      'Editor-in-Chief. Directs long-form fashion criticism and archival print monographs.',
    initials: 'KL',
    indexCode: 'ED. 01 / PAR',
    plate: 'contributor-klara',
  },
  {
    id: 'sora-takahashi',
    name: 'Sora Takahashi',
    city: 'Tokyo',
    role: 'Director of Photography',
    bio: 'Director of Photography at NOIR. Working exclusively on medium-format silver gelatin stock and tungsten film to document nocturnal subcultures between Tokyo and Paris.',
    shortBio:
      'Director of Photography. Specializes in medium-format nocturnal portraiture and silver gelatin printing.',
    initials: 'ST',
    indexCode: 'ED. 02 / TYO',
    plate: 'contributor-sora',
  },
  {
    id: 'mateo-ruiz',
    name: 'Mateo Ruiz',
    city: 'Berlin',
    role: 'Senior Art Critic',
    bio: 'Senior Art Critic based in Berlin-Mitte. Focuses on spatial sound installations, charred timber sculpture, and independent artist-run press collectives.',
    shortBio:
      'Senior Art Critic. Covers spatial installations, sound art, and subterranean performance spaces.',
    initials: 'MR',
    indexCode: 'ED. 03 / BER',
    plate: 'contributor-mateo',
  },
];

export const ARTICLES: Article[] = [
  {
    id: 'monolith-draped-wool',
    slug: 'the-monolith-in-draped-wool',
    title: 'The Monolith in Draped Wool',
    subtitle:
      'How a new wave of independent pattern-makers is dismantling seasonal runway calendars in favor of architectural permanence.',
    category: 'fashion',
    categoryLabel: 'Fashion / Cover Essay',
    date: '19.11.2026',
    publishedLabel: 'PUBLISHED 19.11.2026',
    readTime: '8 MIN READ',
    location: 'PARIS',
    authorId: 'klara-lindqvist',
    authorName: 'Klara Lindqvist',
    photographerName: 'Sora Takahashi',
    issueNote:
      'Shot exclusively on 35mm Tri-X and medium-format tungsten stock without artificial fill lighting.',
    coverMedia: {
      src: ASSETS.articleDetailCover,
      alt: 'Two models in deconstructed black tailored suiting on a wet concrete rooftop in mist',
      caption:
        'FIG. 01 — UNDYED MERINO FELT AND DECONSTRUCTED LAPELS, PARIS XVIII, AUTUMN 2026.',
    },
    diptychLeft: {
      plate: 'selvedge-oxidation',
      alt: 'Macro study of raw stitched charcoal wool and oxidized brass closure geometry',
      caption:
        'FIG. 02 — HAND-WAXED LINEN THREAD AND OXIDIZED BRASS CLOSURES.',
    },
    diptychRight: {
      src: ASSETS.featuredAtelierSilhouette,
      alt: 'Sculptural dark couture silhouette in raw draped charcoal linen',
      caption: 'FIG. 03 — EDITION 04 SILHOUETTE STUDY, BELLEVILLE STUDIO.',
    },
    paragraphs: [
      'At four in the afternoon on the fourth floor of a converted printing press in Belleville, there are no moodboards pinned to the concrete walls—only bolts of heavyweight boiled wool, chalk-marked kraft patterns, and a silence broken by the shears. For the past decade, independent garment makers have quietly staged a retreat from the spectacle of commercial fashion weeks.',
      'What emerges in these rooms is closer to brutalist sculpture than seasonal apparel. Seams are left raw to fray along predetermined grain lines; shoulders are cantilevered without foam padding; linings are omitted entirely so the wearer feels the architectural weight of the textile against skin.',
      'Across Tokyo, Berlin, and Paris, a shared vocabulary is crystallizing. Rather than chasing viral silhouettes, these studios release numbered editions twice a year, photographed in overcast courtyards and subterranean corridors where shadow defines volume more honestly than studio strobes.',
    ],
    pullQuote: {
      text: '“Garments are not worn to be seen; they are built to hold space in the dark.”',
      attribution: '— Hélène Vasseur, Atelier Director',
    },
    keywords: [
      'fashion',
      'wool',
      'monolith',
      'paris',
      'klara lindqvist',
      'draped',
      'tailoring',
      'atelier',
      'issue 14',
    ],
    featured: true,
  },
  {
    id: 'architectures-draped-silence',
    slug: 'architectures-of-draped-silence',
    title: 'Architectures of Draped Silence',
    subtitle:
      'Inside the subterranean ateliers of Paris and Tokyo where raw selvedge, unbleached linen, and oxidized hardware reject seasonal nostalgia in favor of permanence.',
    category: 'fashion',
    categoryLabel: 'Fashion',
    date: '19.10.2026',
    publishedLabel: 'PUBLISHED 19.10.2026',
    readTime: '7 MIN READ',
    location: 'PARIS / TOKYO',
    authorId: 'klara-lindqvist',
    authorName: 'Klara Lindqvist',
    photographerName: 'Sora Takahashi',
    issueNote:
      'Documented across three subterranean pattern rooms between Rue de Turenne and Aoyama during autumn rain.',
    coverMedia: {
      src: ASSETS.featuredAtelierSilhouette,
      alt: 'Sculptural dark couture silhouette in raw draped charcoal linen inside a dimly lit atelier',
      caption:
        'FIG. 01 — RAW BOILED WOOL HOODED SILHOUETTE UNDER SIDE-LIGHT, BELLEVILLE, 2026.',
    },
    diptychLeft: {
      plate: 'selvedge-oxidation',
      alt: 'Architectural construction study of hand-waxed linen stitching',
      caption: 'FIG. 02 — DOUBLE-TACKED RAW SELVEDGE REINFORCEMENT PLATE.',
    },
    diptychRight: {
      src: ASSETS.articleDetailCover,
      alt: 'Two figures in deconstructed black tailored suiting in mist',
      caption: 'FIG. 03 — OVERCAST ROOFTOP FITTING, AUTUMN / WINTER EDITION.',
    },
    paragraphs: [
      'When daylight enters a basement atelier through a single frosted transom, every fold in unbleached linen becomes an elevation drawing. Designers working outside wholesale distribution cycles speak of textiles the way stone masons speak of granite: as material with memory, tension, and gravity.',
      'In both Paris and Tokyo, small teams of four or five pattern cutters spend eleven months perfecting a single asymmetric coat block. The garment is unlined so that interior basting stitches remain visible—an honest record of the hands that closed each panel.',
      'Rather than releasing fifty looks into a floodlit tent, these houses distribute garments by quiet appointment. Clients arrive in rain, try on cold iron-dyed wool against bare concrete, and leave carrying clothing designed to darken and mold over decades.',
    ],
    pullQuote: {
      text: '“Silence in clothing begins the moment decoration yields to structure.”',
      attribution: '— Kenji Morita, Pattern Architect',
    },
    keywords: [
      'fashion',
      'draped',
      'silence',
      'paris',
      'tokyo',
      'linen',
      'atelier',
      'klara lindqvist',
      'monograph',
    ],
  },
  {
    id: 'nocturnal-silver-gelatin',
    slug: 'nocturnal-studies-in-silver-gelatin',
    title: 'Nocturnal Studies in Silver Gelatin',
    subtitle:
      'In a basement darkroom beneath Shibuya, Sora Takahashi exposes fiber-base paper to sodium vapor light and twenty-minute trays of developer.',
    category: 'photography',
    categoryLabel: 'Photography',
    date: '14.11.2026',
    publishedLabel: 'PUBLISHED 14.11.2026',
    readTime: '6 MIN READ',
    location: 'TOKYO',
    authorId: 'sora-takahashi',
    authorName: 'Sora Takahashi',
    photographerName: 'Sora Takahashi',
    issueNote:
      'Printed by hand on warm-tone baryta fiber paper and selenium-toned for archival depth.',
    coverMedia: {
      src: ASSETS.storyTokyoSilver,
      alt: 'Black and white silver gelatin portrait of an androgynous model in a dark turtleneck',
      caption:
        'FIG. 01 — PORTRAIT STUDY VII, SELENIUM-TONED SILVER GELATIN, TOKYO, 2026.',
    },
    diptychLeft: {
      plate: 'darkroom-sheet',
      alt: 'Contact sheet proof strip from nocturnal Tokyo roll 14',
      caption: 'FIG. 02 — PROOF SHEET NO. 14, PUSH-PROCESSED TO ISO 3200.',
    },
    diptychRight: {
      src: ASSETS.heroUndergroundFashion,
      alt: 'Figure in black wool trench coat in rain-slicked concrete alley at night',
      caption: 'FIG. 03 — ALLEYWAY EXPOSURE, 1/8 SEC HANDHELD, SHIBUYA.',
    },
    paragraphs: [
      'Digital sensors forgive darkness by lifting shadows into clinical gray. Silver gelatin refuses that compromise. On fiber-base paper, black is not the absence of detail—it is a dense, velvety surface that absorbs light until the viewer leans closer.',
      'For the past two winters, Sora Takahashi walked the back alleys of eastern Tokyo between midnight and four in the morning, carrying a mechanical 6×7 camera and three rolls of pushed monochrome film. Subjects were lit solely by vending machines, stairwell fluorescents, and damp sodium streetlamps.',
      'Each print in this portfolio required four hours in chemical baths. Tiny dust marks and edge flares remain intentionally unretouched, preserving the friction between glass lens, rain, and hand-mixed emulsion.',
    ],
    pullQuote: {
      text: '“If a shadow loses its weight, the portrait ceases to breathe.”',
      attribution: '— Sora Takahashi, Tokyo Darkroom Notes',
    },
    keywords: [
      'photography',
      'silver',
      'gelatin',
      'tokyo',
      'sora takahashi',
      'nocturnal',
      'portrait',
      'darkroom',
      'film',
    ],
  },
  {
    id: 'concrete-and-silk',
    slug: 'concrete-and-silk-brutalism-in-motion',
    title: 'Concrete & Silk: Brutalism in Motion',
    subtitle:
      'Choreographers reclaiming abandoned transit halls across Berlin to pit raw poured concrete against weightless silk.',
    category: 'culture',
    categoryLabel: 'Culture',
    date: '08.11.2026',
    publishedLabel: 'PUBLISHED 08.11.2026',
    readTime: '5 MIN READ',
    location: 'BERLIN',
    authorId: 'mateo-ruiz',
    authorName: 'Mateo Ruiz',
    photographerName: 'Sora Takahashi',
    issueNote:
      'Recorded on location during a single unannounced dawn rehearsal inside a decommissioned transit vault.',
    coverMedia: {
      src: ASSETS.storyConcreteSilk,
      alt: 'Performance artist in billowing dark silk inside a brutalist concrete hall',
      caption:
        'FIG. 01 — REHEARSAL STUDY III, ABANDONED TRANSIT HALL, BERLIN, 2026.',
    },
    diptychLeft: {
      src: ASSETS.storyNightShift,
      alt: 'Solitary figure crossing damp concrete plaza at night beneath streetlamp',
      caption: 'FIG. 02 — EXTERIOR APPROACH, 03:40 CET, MITTE.',
    },
    diptychRight: {
      src: ASSETS.featuredAtelierSilhouette,
      alt: 'Draped charcoal couture silhouette inside rough concrete room',
      caption: 'FIG. 03 — COSTUME TEST IN RAW SILK ORGANZA AND BOILED WOOL.',
    },
    paragraphs: [
      'Postwar transit halls were engineered to move thousands of commuters in straight, unforgiving lines. When an independent dance ensemble enters one at dawn with thirty meters of charcoal silk, the acoustic geometry shifts instantly.',
      'Elena Vance and her six collaborators stage performances without seating, stage rigging, or printed programs. Audiences stand along the perimeter columns while low sub-bass reverberates through four-meter concrete ribs.',
      'Every piece lasts exactly thirty-eight minutes—the time required for the skylight shaft to travel across the center seam of the concrete floor and vanish back into shadow.',
    ],
    pullQuote: {
      text: '“Brutalist rooms ask for speed; silk teaches them how to linger.”',
      attribution: '— Elena Vance, Choreographer',
    },
    keywords: [
      'culture',
      'berlin',
      'concrete',
      'silk',
      'brutalism',
      'elena vance',
      'motion',
      'dance',
      'mateo ruiz',
    ],
  },
  {
    id: 'berlin-underground-outerwear',
    slug: '3am-outerwear-berlin-underground',
    title: '3:00 AM Outerwear: Berlin Underground',
    subtitle:
      'How utilitarian weather shells and matte black waxed cotton became the uniform of Berlin’s nocturnal architecture.',
    category: 'fashion',
    categoryLabel: 'Fashion',
    date: '02.11.2026',
    publishedLabel: 'PUBLISHED 02.11.2026',
    readTime: '6 MIN READ',
    location: 'BERLIN',
    authorId: 'klara-lindqvist',
    authorName: 'Klara Lindqvist',
    photographerName: 'Sora Takahashi',
    issueNote:
      'Photographed entirely between 02:30 and 04:15 CET across Alexanderplatz and Kreuzberg concrete plazas.',
    coverMedia: {
      src: ASSETS.storyNightShift,
      alt: 'Underground street culture fashion editorial shot at night in Berlin',
      caption:
        'FIG. 01 — MATTE TECHNICAL SHELL STUDY, BERLIN MITTE, 03:12 CET.',
    },
    diptychLeft: {
      src: ASSETS.heroUndergroundFashion,
      alt: 'Figure in oversized structured wool coat in rain-slicked alley',
      caption: 'FIG. 02 — DOUBLE-BREASTED STORM COAT IN RAIN.',
    },
    diptychRight: {
      src: ASSETS.storyTokyoSilver,
      alt: 'Close black and white silver gelatin portrait',
      caption: 'FIG. 03 — PORTRAIT OF SUBJECT BEFORE SOUNDCHECK.',
    },
    paragraphs: [
      'After midnight, outerwear ceases to be ornament and becomes shelter. Along the wet concrete plazas separating former warehouses from river embankments, a quiet technical discipline defines how people dress for long winter queues.',
      'Matte-finished membranes, taped internal seams, and articulated storm hoods replace glossy branding. Lukas Weber’s field notes track small workshops in Neukölln that upcycle industrial tarpaulin and deadstock military canvas into weatherproof shells.',
      'The result is a silhouette engineered to disappear into sodium mist—protective, quiet, and impervious to passing seasons.',
    ],
    pullQuote: {
      text: '“Night strips away trend; only silhouette and fabric remain.”',
      attribution: '— Lukas Weber, Guest Correspondent',
    },
    keywords: [
      'fashion',
      'berlin',
      'underground',
      'night shift',
      'outerwear',
      'lukas weber',
      'streetwear',
      'nocturnal',
    ],
  },
  {
    id: 'charred-monoliths',
    slug: 'charred-monoliths',
    title: 'Charred Monoliths',
    subtitle:
      'Fire-blackened cedar and unglazed stoneware arranged as silent acoustic chambers inside a darkened Kreuzberg gallery.',
    category: 'art',
    categoryLabel: 'Art',
    date: '27.10.2026',
    publishedLabel: 'PUBLISHED 27.10.2026',
    readTime: '5 MIN READ',
    location: 'BERLIN',
    authorId: 'mateo-ruiz',
    authorName: 'Mateo Ruiz',
    photographerName: 'Sora Takahashi',
    issueNote:
      'Exhibition notes from the winter installation at Halle Nord, accompanied by architectural elevation plates.',
    coverMedia: {
      plate: 'charred-monoliths',
      alt: 'Charred wood and ceramic monolith installation in a dark gallery',
      caption:
        'FIG. 01 — ELEVATION STUDY OF SEVEN SHOU SUGI BAN TIMBER MONOLITHS.',
    },
    diptychLeft: {
      plate: 'selvedge-oxidation',
      alt: 'Close tactile diagram of surface scoring and mineral oxidation',
      caption: 'FIG. 02 — CARBONIZED CEDAR GRAIN AND IRON OXIDE WASH.',
    },
    diptychRight: {
      src: ASSETS.storyConcreteSilk,
      alt: 'Cavernous brutalist concrete hall illuminated by single skylight',
      caption: 'FIG. 03 — SPATIAL CONTEXT STUDY, HALLE NORD, BERLIN.',
    },
    paragraphs: [
      'Seven upright columns of kiln-charred cedar stand in absolute darkness, separated by narrow corridors barely wide enough for a single shoulder. Entering the installation requires abandoning peripheral sight and navigating by warmth and dry smoke.',
      'Each beam was split by hand wedges, brushed with steel wire, and sealed with cold linseed oil until its surface resembled cracked obsidian. Adjacent vessels thrown from iron-rich clay absorb stray footsteps, lowering the ambient noise floor of the room.',
      'As your eyes adjust over ten minutes, subtle hairline edges emerge along the gallery perimeter—proving that monochrome depth carries its own spectrum of light.',
    ],
    pullQuote: {
      text: '“Fire does not destroy timber here; it writes its final surface.”',
      attribution: '— Mateo Ruiz, Exhibition Essay',
    },
    keywords: [
      'art',
      'ceramic',
      'monoliths',
      'charred',
      'wood',
      'mateo ruiz',
      'berlin',
      'sculpture',
      'installation',
    ],
  },
  {
    id: 'selvedge-oxidation-macro',
    slug: 'selvedge-and-oxidation-macro-studies',
    title: 'Selvedge & Oxidation: Macro Studies',
    subtitle:
      'Extreme close-up documentation of hand-waxed linen seams, raw selvage edges, and chemically aged brass clasps.',
    category: 'photography',
    categoryLabel: 'Photography',
    date: '09.10.2026',
    publishedLabel: 'PUBLISHED 09.10.2026',
    readTime: '4 MIN READ',
    location: 'TOKYO',
    authorId: 'sora-takahashi',
    authorName: 'Sora Takahashi',
    photographerName: 'Sora Takahashi',
    issueNote:
      'Macro bellows plates captured at 1:1 reproduction ratio under raking tungsten illumination.',
    coverMedia: {
      plate: 'selvedge-oxidation',
      alt: 'Raw stitched charcoal wool and oxidized metal hardware diagram',
      caption:
        'FIG. 01 — 1:1 MACRO PLATE OF WAXED LINEN STITCH AND OXIDIZED BRASS.',
    },
    diptychLeft: {
      src: ASSETS.featuredAtelierSilhouette,
      alt: 'Raw draped charcoal linen couture garment',
      caption: 'FIG. 02 — FINISHED GARMENT DRAPE REFERENCE.',
    },
    diptychRight: {
      plate: 'darkroom-sheet',
      alt: 'Darkroom contact sheet proof strip',
      caption: 'FIG. 03 — FILM TEST STRIP, TUNGSTEN 3200K.',
    },
    paragraphs: [
      'Viewed from across a gallery, dark garments read as quiet silhouettes. Viewed at a magnification of one to one, every seam becomes a miniature landscape of tension, wax, and microscopic oxidation.',
      'These plates isolate the unglamorous fasteners that hold avant-garde tailoring together: river-washed horn buttons, blackened copper rivets, and linen thread pulled through beeswax until it sings.',
      'By removing the human figure from the frame, the archive redirects attention to permanence—reminding readers that aging is not a flaw, but the intended finish.',
    ],
    pullQuote: {
      text: '“Patina is the only luxury that cannot be accelerated.”',
      attribution: '— Sora Takahashi',
    },
    keywords: [
      'photography',
      'selvedge',
      'oxidation',
      'macro',
      'wool',
      'hardware',
      'sora takahashi',
      'tokyo',
    ],
    isExtra: true,
  },
  {
    id: 'independent-print-zines',
    slug: 'the-return-of-independent-print-zines',
    title: 'The Return of Independent Print Zines',
    subtitle:
      'Why young photographers and writers are abandoning algorithmic feeds in favor of risograph runs of 250 numbered copies.',
    category: 'culture',
    categoryLabel: 'Culture',
    date: '01.10.2026',
    publishedLabel: 'PUBLISHED 01.10.2026',
    readTime: '6 MIN READ',
    location: 'PARIS / BERLIN',
    authorId: 'mateo-ruiz',
    authorName: 'Mateo Ruiz',
    photographerName: 'Sora Takahashi',
    issueNote:
      'Compiled from conversations with six independent bookbinders and micro-publishers across Europe.',
    coverMedia: {
      plate: 'darkroom-sheet',
      alt: 'Darkroom studio contact sheets and independent print edition layout',
      caption:
        'FIG. 01 — CONTACT SHEET AND EDITION LAYOUT TABLE, PARIS, AUTUMN 2026.',
    },
    diptychLeft: {
      plate: 'print-zines',
      alt: 'Monochrome typographic cover grid of small-run print monographs',
      caption: 'FIG. 02 — NUMBERED RISOGRAPH FOLIO ARCHITECTURE.',
    },
    diptychRight: {
      src: ASSETS.articleDetailCover,
      alt: 'Deconstructed tailoring editorial photograph',
      caption: 'FIG. 03 — INSERT SPREAD, ISSUE 14 COLLECTOR EDITION.',
    },
    paragraphs: [
      'When images scroll past at sixty frames per second, nothing stays long enough to leave an impression. Across basements in Belleville and industrial lofts in Leipzig, small presses are responding with slow, physical permanence.',
      'Bound with exposed linen thread on uncoated 120gsm stock, these micro-editions rarely exceed three hundred numbered copies. They are sold at night inside bookshops, darkrooms, and quiet listening bars.',
      'To hold a magazine printed in matte soy black ink is to reclaim attention—turning reading back into an unhurried, deliberate ritual.',
    ],
    pullQuote: {
      text: '“Paper forces both editor and reader to commit to what endures.”',
      attribution: '— Mateo Ruiz',
    },
    keywords: [
      'culture',
      'print',
      'zines',
      'independent',
      'magazine',
      'mateo ruiz',
      'paris',
      'berlin',
      'darkroom',
    ],
    isExtra: true,
  },
];

export const DEPARTMENTS: DepartmentSummary[] = [
  { category: 'fashion', label: 'Fashion', countText: '42 ESSAYS' },
  { category: 'culture', label: 'Culture', countText: '31 ESSAYS' },
  { category: 'art', label: 'Art', countText: '28 ESSAYS' },
  { category: 'photography', label: 'Photography', countText: '54 PORTFOLIOS' },
];

export const PHILOSOPHY_ITEMS: PhilosophyItem[] = [
  {
    title: 'Independence',
    description:
      'No sponsored lookbooks, no algorithmic trend reports. Every subject enters our pages because of artistic conviction and material craft.',
  },
  {
    title: 'Analog Rigor',
    description:
      'Our photographic commissions favor silver gelatin darkrooms, large-format film, and natural nocturnal light over synthetic retouching.',
  },
  {
    title: 'Cultural Memory',
    description:
      'Each issue is archived in both linen-bound print and permanent digital editions for designers, curators, and students.',
  },
];

export const SUGGESTED_SEARCHES = [
  { label: 'Fashion', query: 'Fashion' },
  { label: 'Silver Gelatin', query: 'Silver' },
  { label: 'Berlin', query: 'Berlin' },
  { label: 'Culture', query: 'Culture' },
  { label: 'Art', query: 'Art' },
];

export function getArticleBySlug(slug?: string): Article {
  if (!slug) return ARTICLES[0];
  return ARTICLES.find((a) => a.slug === slug) ?? ARTICLES[0];
}

export function getContributorById(id: string): Contributor {
  return CONTRIBUTORS.find((c) => c.id === id) ?? CONTRIBUTORS[0];
}

import type { ZinePosterProps } from '../components/ZineImage';

export type StoryCategory =
  | 'Fashion'
  | 'Culture'
  | 'Trends'
  | 'Designers'
  | 'Beauty'
  | 'Street Style'
  | 'Interviews'
  | 'Styling Guides';

export type ZineAccent = 'volt' | 'vermilion' | 'cobalt' | 'lilac' | 'offwhite' | 'pitch';

export interface Story {
  id: string;
  issueCode: string;
  section: 'trending' | 'editors' | 'trends-grid';
  category: StoryCategory;
  tagLabel: string;
  title: string;
  excerpt: string;
  author: string;
  photographer: string;
  date: string;
  readTime: string;
  image?: string;
  imageAlt?: string;
  posterVariant?: ZinePosterProps['variant'];
  accent: ZineAccent;
  pullQuote: string;
  body: string[];
  credits: string;
  notes?: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface PersonProfile {
  id: string;
  name: string;
  roleLabel: string;
  city: string;
  discipline: string;
  quote: string;
  image?: string;
  imageAlt: string;
  posterVariant?: ZinePosterProps['variant'];
  accent: 'vermilion' | 'cobalt' | 'volt';
  bio: string;
  signaturePieces: string[];
  interview: { question: string; answer: string }[];
  relatedStoryId: string;
  seoTitle: string;
  seoDescription: string;
}

export const HERO_MEDIA = {
  primary: {
    src: '/src/assets/images/hero_streetwear_portrait_1797833079024.jpg',
    alt: 'Gen-Z streetwear editorial portrait',
    label: 'FRAME 01 // STREETWEAR',
  },
  secondary: {
    src: '/src/assets/images/hero_youth_collage_1797833078896.jpg',
    alt: 'Experimental youth culture portrait',
    label: 'FRAME 02 // YOUTH CULTURE',
  },
  streetCollage: {
    src: '/src/assets/images/fashion_street_collage_1797833080861.jpg',
    alt: 'Experimental street style collage',
    label: 'STREET COLLAGE // 014',
  },
};

export const TRENDING_STORIES: Story[] = [
  {
    id: 'new-rules-personal-style',
    issueCode: '[ 01 // ZINE ]',
    section: 'trending',
    category: 'Fashion',
    tagLabel: 'Fashion',
    title: 'The New Rules of Personal Style',
    excerpt: 'Thrifting archival tailoring and clashing textures—instinct over algorithms.',
    author: 'Maya Okafor',
    photographer: 'Camille Laurent',
    date: 'Issue 014 · 2026',
    readTime: '6 min read',
    image: '/src/assets/images/trending_personal_style_1797833080967.jpg',
    imageAlt: 'The New Rules of Personal Style',
    accent: 'volt',
    pullQuote:
      'If a feed can predict your jacket before you buy it, it is a uniform—not personal style.',
    body: [
      'Across East London basements, Shimokitazawa thrift racks, and late-night Brooklyn studio sales, a quiet rebellion has replaced the hyper-curated capsule wardrobe. Instead of chasing three-week micro-aesthetics, young dressers are digging backward—pairing sharp 1990s charcoal wool trousers with battered mesh runners, safety-pinned graphics, and deadstock nylon shells.',
      'The shift feels urgent because recommendation feeds flattened risk. When millions of closets pull from the same viral carousel, weirdness becomes the last honest luxury. Building a silhouette by instinct means tolerating friction: an oversized blazer whose shoulder hits too low, a knit that clashes against cobalt cargo pockets, a silver chain layered over raw cotton.',
      'Start with one piece you cannot easily explain—something found in a cardboard bin or handed down from an older cousin—and dress around its oddity instead of sanding it smooth.',
    ],
    credits: 'Shot on 35mm flash stock, East London.',
    notes: [
      'Mix one rigid archival garment with one kinetic sport textile.',
      'Ignore seasonal color charts; test high-contrast pairings under daylight.',
      'Tailor seams selectively—leave one hem raw to keep the tension.',
    ],
    seoTitle: 'The New Rules of Personal Style | CTRL+STYLE Fashion',
    seoDescription:
      'Thrifting archival tailoring and clashing textures over viral trends. Read how instinct-led styling is reshaping personal fashion in Issue 014.',
  },
  {
    id: 'love-with-individuality',
    issueCode: '[ 02 // ZINE ]',
    section: 'trending',
    category: 'Culture',
    tagLabel: 'Culture',
    title: 'Why Fashion Is Falling in Love With Individuality',
    excerpt: 'Rejecting micro-trend uniformity for unrepeatable DIY identity.',
    author: 'Jules Kowalski',
    photographer: 'Zuri Mensah',
    date: 'Issue 014 · 2026',
    readTime: '5 min read',
    image: '/src/assets/images/trending_individuality_1797833263448.jpg',
    imageAlt: 'Why Fashion Is Falling in Love With Individuality',
    accent: 'vermilion',
    pullQuote:
      'Every hand-stitched patch and bleached seam is proof a human lived inside the garment.',
    body: [
      'For the last half-decade, internet taste moved like weather: arrive on Monday, peak by Friday, get mocked by Sunday. That velocity burned out both makers and wearers. In response, zine clubs, swap meets, and fabric-mending workshops are filling up with people who want garments nobody else can reverse-image search.',
      'DIY customization is no longer just a punk footnote—it is how Gen-Z archives memory. Stenciled slogans, hand-dyed hems, mismatched buttons, and iron-on graphics turn mass-produced blanks into one-of-one artifacts that carry fingerprints.',
      'Even legacy houses are scrambling to imitate the texture of real youth culture, staging distressed casting calls and messy backstage films. But genuine individuality rarely comes from a mood board; it happens when you dress for your neighborhood, your friends, and the music echoing down your block.',
    ],
    credits: 'Archival collage & print study, Peckham.',
    seoTitle: 'Why Fashion Loves Individuality Again | CTRL+STYLE Zine',
    seoDescription:
      'From DIY patches to mending workshops, discover why young creatives are ditching micro-trend uniformity for unrepeatable personal style today.',
  },
  {
    id: 'return-of-statement-dressing',
    issueCode: '[ 03 // ZINE ]',
    section: 'trending',
    category: 'Trends',
    tagLabel: 'Trends',
    title: 'The Return of Statement Dressing',
    excerpt: 'Oversized outerwear, loud proportions, and fearless flash-lit color.',
    author: 'Kenji Watanabe',
    photographer: 'Camille Laurent',
    date: 'Issue 014 · 2026',
    readTime: '4 min read',
    image: '/src/assets/images/trending_statement_dressing_1797833263081.jpg',
    imageAlt: 'The Return of Statement Dressing',
    accent: 'cobalt',
    pullQuote:
      'Quiet luxury had its moment. Now the sidewalk wants volume, cobalt, and direct flash.',
    body: [
      'Quiet minimalism promised effortless polish, yet on crowded midnight subways it often felt like camouflage. Statement dressing flips the lens back onto silhouette and nerve: sculptural puffers, sweeping wool trench coats over cropped layers, electric cobalt boots, and vermilion gloves built to punch straight through rainy streetscapes.',
      'The secret behind the strongest statement outfits this season is discipline in the frame. Rather than piling on five loud motifs at once, underground stylists pick one exaggerated volume—a billowing collar or stacked sole—and anchor everything around pitch black or crisp off-white.',
      'Photographed under harsh point-and-shoot flash, these clothes refuse to apologize for taking up room.',
    ],
    credits: 'Night flash editorial poster, Shoreditch & République.',
    seoTitle: 'The Return of Statement Dressing | CTRL+STYLE Trends',
    seoDescription:
      'Oversized outerwear, electric cobalt, and loud proportions replace quiet minimalism. Explore this season’s bold flash-lit street silhouettes.',
  },
  {
    id: 'next-generation-designers',
    issueCode: '[ 04 // ZINE ]',
    section: 'trending',
    category: 'Designers',
    tagLabel: 'Designers',
    title: 'Inside the Next Generation of Designers',
    excerpt: 'Bedroom studios and warehouse collectives rewriting the fashion calendar.',
    author: 'Nadia Benali',
    photographer: 'Zuri Mensah',
    date: 'Issue 014 · 2026',
    readTime: '7 min read',
    image: '/src/assets/images/trending_next_gen_designers_1797833265252.jpg',
    imageAlt: 'Inside the Next Generation of Designers',
    accent: 'lilac',
    pullQuote:
      'No wholesale buyers, no six-month wait—just twelve patterns dropped straight from a living room.',
    body: [
      'A new class of independent designers has skipped the traditional apprenticeship pipeline entirely. Equipped with industrial sergers wedged beside loft beds, deadstock bolts sourced from garment-district basements, and direct Discord drops, they release twelve-piece editions on their own clock.',
      'What binds collectives across Tokyo, Paris, Seoul, and London is radical collaboration. One designer cuts patterns while a friend shoots the lookbook on a borrowed medium-format camera, another mixes the club soundtrack, and a third hand-binds the zine included in every parcel.',
      'The result feels alive—garments built around real bodies in motion, unbothered by legacy retail markups.',
    ],
    credits: 'Studio documentary poster, Autumn/Winter 2026.',
    seoTitle: 'Inside the Next Generation of Designers | CTRL+STYLE',
    seoDescription:
      'Step inside bedroom studios and warehouse collectives rewriting the fashion calendar with twelve-piece drops and independent creative energy.',
  },
];

export const EDITORS_PICKS: Story[] = [
  {
    id: 'afterlight-warehouse-runway',
    issueCode: '[ STORIES FROM THE UNDERGROUND ]',
    section: 'editors',
    category: 'Culture',
    tagLabel: "Editor's Pick",
    title: 'Afterlight: 48 Hours Inside the Warehouse Runway Underground',
    excerpt:
      'No velvet ropes, no seating charts—just strobe lights, concrete floors, and kinetic silhouettes.',
    author: 'Tomasz Novak',
    photographer: 'Camille Laurent',
    date: 'Lead Feature · Issue 014',
    readTime: '9 min read',
    image: '/src/assets/images/editors_warehouse_runway_1797833080313.jpg',
    imageAlt: 'Kinetic monochrome runway motion blur',
    accent: 'volt',
    pullQuote:
      'When the models stopped walking straight lines and started sprinting through fog, the whole warehouse leaned in.',
    body: [
      'Coordinates dropped over encrypted group chats four hours before doors opened. By 11:30 PM, three hundred stylists, sound artists, knitters, and night owls packed a disused printing plant lit solely by flickering fluorescent tubes and one handheld strobe rig.',
      'There were no front-row celebrity seats—everyone stood eye-level with the concrete slab as twenty-two looks cut past at club tempo. Pleated nylon trenches flared like kites; raw-edge leather harnesses echoed industrial strapping; bleached denim swung wide around heavy treaded boots.',
      'By sunrise on Sunday, the garment racks were packed back into two cargo vans, leaving behind only chalk lane marks, zine flyers, and the unmistakable sense that fashion’s sharpest energy has moved permanently underground.',
    ],
    credits: 'Motion-blur 120 film & flash rig, Industrial Sector East.',
    seoTitle: 'Afterlight: Warehouse Runway Underground | CTRL+STYLE',
    seoDescription:
      '48 hours inside a concrete printing plant with strobe lights, no velvet ropes, and kinetic silhouettes. Read our raw underground runway feature.',
  },
  {
    id: 'raw-skin-chrome-liner',
    issueCode: 'SYSTEM ERROR // BEAUTY',
    section: 'editors',
    category: 'Beauty',
    tagLabel: 'System Error // Beauty',
    title: 'Raw Skin & Chrome Liner',
    excerpt:
      'How Gen-Z makeup artists are turning imperfection into high-voltage editorial art.',
    author: 'Ines Delgado',
    photographer: 'Zuri Mensah',
    date: 'Beauty Feature · Issue 014',
    readTime: '5 min read',
    image: '/src/assets/images/editors_beauty_chrome_1797833080421.jpg',
    imageAlt: 'Editorial beauty close-up',
    accent: 'vermilion',
    pullQuote:
      'Blurring out pores erases the story. Chrome liner works best when the skin underneath breathes.',
    body: [
      'Forget cake-thick matte foundation and hyper-airbrushed symmetry. The new editorial face starts with balm, real freckles, slight under-eye shadow, and zero retouching. Then comes the shock of metal: liquid chrome traced off-axis beneath the lower lash, jagged vermilion smudges pressed in with thumbs, and translucent gloss across brow bones.',
      'Makeup artists working backstage at independent showcases treat the face like a photocopy machine colliding with sculpture—celebrating slight asymmetry, sweat under strobe heat, and raw human texture.',
      'Try pairing a clean moisturized base with one deliberate metallic flick drawn past the outer crease. Keep the rest bare so the line reads like graphic typography.',
    ],
    credits: 'Close-up flash study, Paris Studio 4.',
    seoTitle: 'Raw Skin & Chrome Liner: Beauty Feature | CTRL+STYLE',
    seoDescription:
      'See how Gen-Z makeup artists celebrate unretouched skin, freckles, and sharp liquid chrome liner as high-voltage editorial beauty art in Paris.',
  },
];

export const FASHION_TRENDS_CARDS: Story[] = [
  {
    id: 'acid-volt-vermilion-clash',
    issueCode: '[ 01 // TRENDS ]',
    section: 'trends-grid',
    category: 'Trends',
    tagLabel: 'Seasonal Trends',
    title: 'Acid Volt & Vermilion Clash',
    excerpt: 'Hyper-saturated color blocking replaces quiet beige.',
    author: 'Maya Okafor',
    photographer: 'Camille Laurent',
    date: 'Trend Report · 2026',
    readTime: '3 min read',
    accent: 'offwhite',
    image: HERO_MEDIA.streetCollage.src,
    imageAlt: 'Experimental street style collage',
    pullQuote: 'If two colors make your eyes buzz for a split second, you are probably getting close.',
    body: [
      'Beige fatigue has reached critical mass. Street-cast lookbooks from London to Tokyo are spiking neutral pitch-black bases with jarring hits of acid volt lime, signal vermilion, and electric cobalt.',
      'The easiest way to pull the clash off without looking costume-heavy is the 70/20/10 split: anchor 70% in pitch black or raw off-white, carry 20% in a bold outer shell or wide trouser, and punch the final 10% through socks, sunglasses, or a tilted shoulder bag.',
    ],
    credits: 'Color-study collage, CTRL+STYLE Desk.',
    seoTitle: 'Acid Volt & Vermilion Color Blocking | CTRL+STYLE Trends',
    seoDescription:
      'Trade quiet beige for hyper-saturated lime, vermilion, and cobalt. Learn the 70/20/10 outfit split for fearless seasonal color blocking.',
  },
  {
    id: 'seoul-london-nightwear',
    issueCode: '[ 02 // STREET ]',
    section: 'trends-grid',
    category: 'Street Style',
    tagLabel: 'Street Style',
    title: 'Seoul & London Nightwear',
    excerpt: 'Track jackets, metallic cargos, and DIY patches.',
    author: 'Kenji Watanabe',
    photographer: 'Zuri Mensah',
    date: 'Dispatch · 2026',
    readTime: '4 min read',
    accent: 'lilac',
    image: HERO_MEDIA.primary.src,
    imageAlt: 'Gen-Z streetwear editorial portrait',
    pullQuote: 'Nightwear now doubles as armor built for rain, transit, and basement sound systems.',
    body: [
      'Photographed outside late-night vinyl bars in Euljiro and Hackney Wick, silhouettes blur sportswear and industrial utility. Cropped vintage track jackets zip over pleated maxi skirts; reflective nylon cargos catch passing headlights; embroidered zine patches cover torn cuffs.',
      'Functionality is central—zippered gusset pockets, packable hoods, and wipe-clean shells make high-concept style survive a 3 AM walk home.',
    ],
    credits: 'Street dispatch: Seoul / London.',
    seoTitle: 'Seoul & London Nightwear Street Style | CTRL+STYLE',
    seoDescription:
      'Track jackets, reflective metallic cargos, and DIY patches collide after dark. Browse late-night street style notes from Seoul and London.',
  },
  {
    id: 'studio-kinto-zero-rules',
    issueCode: '[ 03 // TALK ]',
    section: 'trends-grid',
    category: 'Interviews',
    tagLabel: 'Designer Interviews',
    title: 'Studio Kinto: Zero Rules',
    excerpt: '"We cut patterns to move with basslines, not mannequins."',
    author: 'Nadia Benali',
    photographer: 'Camille Laurent',
    date: 'Q&A · Issue 014',
    readTime: '5 min read',
    accent: 'offwhite',
    image: HERO_MEDIA.secondary.src,
    imageAlt: 'Experimental youth culture portrait',
    pullQuote: 'Static dress forms lie to you. People twist, lean, jump, and crouch on subway stairs.',
    body: [
      'Founded by three architecture dropouts in Osaka, Studio Kinto develops every jacket inside a rehearsal room wired with dual subwoofers. If a sleeve restricts shoulder swing or a collar catches awkwardly during movement, the pattern gets ripped apart and re-draped on the spot.',
      'Their latest capsule pairs heavyweight raw canvas with electric lilac gussets—built strictly in numbered runs of fifty pieces.',
    ],
    credits: 'Studio Kinto conversation, Osaka / Tokyo.',
    seoTitle: 'Studio Kinto: Zero Rules Interview | CTRL+STYLE Zine',
    seoDescription:
      'Meet the Osaka trio cutting patterns around basslines instead of mannequins. Read our Q&A on kinetic silhouettes and fifty-piece studio drops.',
  },
  {
    id: 'layer-like-a-collage',
    issueCode: '[ 04 // GUIDE ]',
    section: 'trends-grid',
    category: 'Styling Guides',
    tagLabel: 'Styling Guides',
    title: 'How to Layer Like a Collage',
    excerpt: 'Mixing mesh, leather, and oversized graphic knits.',
    author: 'Ines Delgado',
    photographer: 'Zuri Mensah',
    date: 'How-To · Issue 014',
    readTime: '4 min read',
    accent: 'cobalt',
    image: TRENDING_STORIES[0].image,
    imageAlt: 'Layered personal style look',
    pullQuote: 'Treat every layer like a torn magazine scrap—let the edges overlap unevenly.',
    body: [
      'Collage layering breaks the rule that everything has to tuck cleanly. Start with a breathable graphic mesh long-sleeve so prints peek past the cuff. Throw a boxy thrifted tee on top, frame it with a cracked leather vest or oversized knit vest, and finish with a cropped utility shell.',
      'Contrast textures ruthlessly: sheer against heavy, shiny against chalky, crisp tailoring against frayed cotton.',
    ],
    credits: 'Styling workbook, CTRL+STYLE Studio.',
    seoTitle: 'How to Layer Like a Collage: Style Guide | CTRL+STYLE',
    seoDescription:
      'Mix sheer mesh, cracked leather, and oversized graphic knits with uneven edges. Follow our practical guide to tactile collage outfit layering.',
  },
];

export const ALL_STORIES: Story[] = [
  ...TRENDING_STORIES,
  ...EDITORS_PICKS,
  ...FASHION_TRENDS_CARDS,
];

export const PEOPLE_PROFILES: PersonProfile[] = [
  {
    id: 'sora-takahashi',
    name: 'Sora Takahashi',
    roleLabel: 'Designer // Tokyo',
    city: 'Tokyo',
    discipline: 'Experimental Tailoring & Pattern Architecture',
    quote: '"Clothes should feel like an extension of your posture."',
    image: '/src/assets/images/people_sora_takahashi_1797833264715.jpg',
    imageAlt: 'Sora Takahashi',
    accent: 'vermilion',
    bio: 'Working out of a fourth-floor Koenji walk-up, Sora deconstructs deadstock office suiting into sharp, asymmetric outerwear engineered for late-night city movement.',
    signaturePieces: [
      'Inverted-lapel charcoal wool trench',
      'Raw-edge pleated nylon wrap skirt',
      'Detachable vermilion storm harness',
    ],
    interview: [
      {
        question: 'Where do you start when cutting a new silhouette?',
        answer:
          'Never on paper first. I pin fabric directly onto a friend walking across the studio and mark where tension wants to break open.',
      },
      {
        question: 'What trend are you permanently done with?',
        answer:
          'Clothes designed exclusively for a two-second vertical mirror flip. Garments should look better when you actually move through a crowded crosswalk.',
      },
    ],
    relatedStoryId: 'next-generation-designers',
    seoTitle: 'Sora Takahashi — Tokyo Fashion Designer | CTRL+STYLE',
    seoDescription:
      'Meet Tokyo designer Sora Takahashi, deconstructing deadstock suiting in Koenji. Read our Q&A on asymmetric tailoring and movement-first style.',
  },
  {
    id: 'camille-laurent',
    name: 'Camille Laurent',
    roleLabel: 'Photographer // Paris',
    city: 'Paris',
    discipline: 'Medium-Format Film & Raw Flash Documentary',
    quote: '"Medium-format film forces everyone on set to slow down."',
    image: '/src/assets/images/people_camille_laurent_1797833264572.jpg',
    imageAlt: 'Camille Laurent',
    accent: 'cobalt',
    bio: 'Paris-born visual storyteller capturing underground runways and neighborhood portraiture with battered 120mm cameras and direct handheld strobe.',
    signaturePieces: [
      'Hard-flash backstage portraits',
      'High-grain monochrome motion studies',
      'Cut-and-paste contact sheet zines',
    ],
    interview: [
      {
        question: 'Why shoot film when digital clients want instant turnarounds?',
        answer:
          'Twelve frames per roll changes the temperature of the room. Nobody stares at a monitor judging themselves—everybody actually stays present.',
      },
      {
        question: 'What makes a portrait unforgettable?',
        answer:
          'The half-second right after someone stops posing and forgets the camera exists.',
      },
    ],
    relatedStoryId: 'afterlight-warehouse-runway',
    seoTitle: 'Camille Laurent — Paris Photographer | CTRL+STYLE',
    seoDescription:
      'Discover Paris photographer Camille Laurent’s 120mm film work and direct flash portraits. Read her Q&A on slowing down underground runway sets.',
  },
  {
    id: 'zuri-mensah',
    name: 'Zuri Mensah',
    roleLabel: 'Creative Dir. // London',
    city: 'London',
    discipline: 'Street Casting, Set Architecture & Zine Direction',
    quote: '"We want texture, real casting, and images that feel lived-in."',
    image: '/src/assets/images/people_zuri_mensah_1797833266222.jpg',
    imageAlt: 'Zuri Mensah',
    accent: 'volt',
    bio: 'Raised between South London record shops and print studios, Zuri casts non-professional models and directs tactile, collage-driven campaigns for independent labels.',
    signaturePieces: [
      'Photocopied wheatpaste lookbooks',
      'Zero-retouch beauty casting',
      'Basement sound-and-runway takeovers',
    ],
    interview: [
      {
        question: 'How do you spot people for a shoot?',
        answer:
          'At bus stops, book fairs, and skate plazas. Look for somebody wearing an unexpected jacket like they built their own world around it.',
      },
      {
        question: 'What does anti-corporate fashion media look like to you?',
        answer:
          'Printing honestly, crediting every assistant on set, and letting weird ideas breathe before they get committee-tested to death.',
      },
    ],
    relatedStoryId: 'raw-skin-chrome-liner',
    seoTitle: 'Zuri Mensah — London Creative Director | CTRL+STYLE',
    seoDescription:
      'Explore London creative director Zuri Mensah’s street casting and zine art direction. Read our Q&A on real texture and independent fashion media.',
  },
];

export const TRENDING_FILTERS: Array<
  'All' | 'Fashion' | 'Culture' | 'Trends' | 'Designers' | 'Saved'
> = ['All', 'Fashion', 'Culture', 'Trends', 'Designers', 'Saved'];

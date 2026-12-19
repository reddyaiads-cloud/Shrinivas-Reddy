/**
 * ============================================================================
 *  BHADRA EVENTS AND DECORATION — CENTRAL SITE CONFIGURATION
 * ============================================================================
 *  Edit ALL website content, images, prompts, prices, discounts, quotes,
 *  business details, and Firebase credentials right here in one file.
 *
 *  Every image entry uses { src, alt, imagePrompt }.
 *  Replace `src` with your generated or real venue photography anytime.
 * ============================================================================
 */

import type {
  FirebasePlaceholderConfig,
  HeroSlide,
  ImageAsset,
  PerkItem,
  ProjectItem,
  ReviewItem,
  ServiceItem,
  StatItem,
  WorkCategory,
} from '../types';

export const SITE_CONFIG = {
  /** ----------------------------------------------------------------------
   *  1. BUSINESS INFORMATION (sourced from Google Business listing)
   *  ---------------------------------------------------------------------- */
  business: {
    name: 'Bhadra Events and Decoration',
    shortName: 'Bhadra Events',
    tagline: 'Where Every Celebration Becomes a Memory',
    city: 'Vijayapura',
    state: 'Karnataka',
    pincode: '586101',
    addressLine: 'Bableshwar Naka, Shahu Nagar, Vijayapura, Karnataka 586101',
    hours: 'Open daily · Closes 11 PM',
    phoneDisplay: '096321 43449',
    phoneTel: '+919632143449',
    whatsappNumber: '919632143449',
    googleMapsUrl: 'https://share.google/j3hwvvk9uHVgMsRiW',
    rating: 5.0,
    reviewCount: 20,
    ownershipBadge: 'Women-owned local studio',
    ownerBioNote:
      'Wedding Event Planner, Wedding Decoration, Birthday Decoration, Engagement, Maternity & all types of celebrations available.',
    copyrightHolder: 'Bhadra Events and Decoration',
  },

  /** ----------------------------------------------------------------------
   *  2. PRICING, DISCOUNT & COMPETITOR COMPARISON
   *     Our final total = subtotal * (1 - discountPercent / 100)
   *     Competitor total = subtotal * (1 + competitorMarkupPercent / 100)
   *  ---------------------------------------------------------------------- */
  pricing: {
    currencySymbol: '₹',
    discountPercent: 15, // 15% savings applied automatically on estimate
    competitorMarkupPercent: 28, // Typical competitor markup above our base rate
  },

  /** ----------------------------------------------------------------------
   *  3. DEFAULT ADMIN SEED & FIREBASE CONFIG PLACEHOLDER
   *     If Firebase values still contain "YOUR_", the app automatically
   *     runs in localStorage fallback mode with live cross-tab sync.
   *  ---------------------------------------------------------------------- */
  adminSeed: {
    username: 'Reddy',
    // Password is hashed with SHA-256 via Web Crypto before saving to Firestore/localStorage.
    initialPasscode: '3786',
  },

  firebase: {
    apiKey: 'YOUR_FIREBASE_API_KEY',
    authDomain: 'YOUR_PROJECT_ID.firebaseapp.com',
    projectId: 'YOUR_PROJECT_ID',
    storageBucket: 'YOUR_PROJECT_ID.appspot.com',
    messagingSenderId: 'YOUR_SENDER_ID',
    appId: 'YOUR_APP_ID',
    firestoreDatabaseId: '(default)',
  } satisfies FirebasePlaceholderConfig,

  /** ----------------------------------------------------------------------
   *  4. EVENT TYPES FOR BOOKING DROPDOWN
   *  ---------------------------------------------------------------------- */
  eventTypes: [
    'Wedding',
    'Wedding Reception',
    'Haldi & Mehendi',
    'Engagement Ceremony',
    'Birthday Celebration',
    'Maternity / Baby Shower',
    'Naming Ceremony',
    'Anniversary',
    'Corporate / Cultural Event',
    'Other Celebration',
  ],

  /** ----------------------------------------------------------------------
   *  5. HERO SLIDESHOW (7 images, 5s interval, 7 distinct transitions)
   *  ---------------------------------------------------------------------- */
  heroIntervalMs: 5000,
  heroSlides: [
    {
      id: 'h1',
      label: 'Grand Wedding Stage',
      transition: 'soft-fade',
      src: 'https://images.unsplash.com/photo-1745573673583-a51f665ae48e?auto=format&fit=crop&w=1800&q=85',
      alt: 'Luxury Indian wedding stage decorated with ivory drapes, warm fairy lights, and floral arches',
      imagePrompt:
        'Ultra-realistic luxury Indian wedding stage, towering floral backdrop of white roses and orchids, warm golden fairy lights, grand mandap, ivory and olive drapes, cinematic wide shot, shallow depth of field, 4K, professional event photography',
    },
    {
      id: 'h2',
      label: 'Entrance Gate Grandeur',
      transition: 'zoom-dissolve',
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=85',
      alt: 'Grand wedding entrance decorated with cascading florals, crystal lights, and warm evening glow',
      imagePrompt:
        'Grand wedding entrance gate decoration with cascading white and champagne flowers, hanging crystal lights, red carpet, evening glow, Indian wedding, ultra-detailed, photorealistic',
    },
    {
      id: 'h3',
      label: 'Bespoke Birthday Styling',
      transition: 'blur-dissolve',
      src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1800&q=85',
      alt: 'Elegant birthday party setup with layered balloons, soft warm lighting, and celebration table',
      imagePrompt:
        'Elegant birthday party decoration, balloon arch in bone, gold and olive green, neon sign, dessert table, soft warm lighting, premium, photorealistic',
    },
    {
      id: 'h4',
      label: 'Engagement Ring Stage',
      transition: 'diagonal-wipe',
      src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1800&q=85',
      alt: 'Romantic engagement ceremony setup with pastel roses, glowing candles, and sheer drapery',
      imagePrompt:
        'Engagement ceremony stage with a round floral ring backdrop, pastel roses, candles, sheer curtains, romantic soft light, photorealistic',
    },
    {
      id: 'h5',
      label: 'Maternity & Baby Shower',
      transition: 'circular-reveal',
      src: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1800&q=85',
      alt: 'Warm maternity baby shower floral backdrop with cozy seating and soft daylight',
      imagePrompt:
        'Maternity baby-shower decoration, pastel flowers, balloon garland, cozy seating, soft daylight, photorealistic',
    },
    {
      id: 'h6',
      label: 'Function Hall Transformation',
      transition: 'slide-mask',
      src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1800&q=85',
      alt: 'Full indoor function hall setup with glowing ceiling drapes, chandeliers, and flower-lined aisle',
      imagePrompt:
        'Indoor function hall full setup, decorated chairs in rows, glowing ceiling drapes and chandeliers, flower-lined aisle, wide cinematic shot, photorealistic',
    },
    {
      id: 'h7',
      label: 'Haldi & Mehendi Canopies',
      transition: 'ripple-dissolve',
      src: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=1800&q=85',
      alt: 'Traditional Haldi and Mehendi ceremony decorated with marigold canopies and warm sunlight',
      imagePrompt:
        'Haldi and mehendi ceremony decoration with marigold canopies, yellow and orange flowers, swings, warm sunlight, photorealistic',
    },
  ] satisfies HeroSlide[],

  /** ----------------------------------------------------------------------
   *  6. HERO QUOTES (8 poetic quotes rotating with slides)
   *  ---------------------------------------------------------------------- */
  heroQuotes: [
    'Two hearts, one promise, framed in light and blooms that linger forever.',
    'Every flower placed with care turns a fleeting evening into a family heirloom.',
    'Celebrations are the quiet music that binds generations together.',
    'In the warmth of shared laughter, every hall becomes a sanctuary of joy.',
    'We design the backdrop; your love writes the story everyone remembers.',
    'From the first garland to the final toast, every detail deserves grace.',
    'Memories are woven from soft candlelight, fresh petals, and familiar smiles.',
    'Here is to beginnings worth honoring and milestones dressed in beauty.',
  ],

  /** ----------------------------------------------------------------------
   *  7. ABOUT / OUR CLIENT SECTION
   *  ---------------------------------------------------------------------- */
  about: {
    heading: 'Crafted with Heart in Vijayapura',
    story:
      'Based at Bableshwar Naka, Shahu Nagar in Vijayapura, Bhadra Events and Decoration designs thoughtful weddings, birthdays, engagements, maternity functions, and family celebrations. From fresh floral mandaps to warm lighting and sound, our team manages every setup personally so you can enjoy every moment.',
    secondaryNote: '',
    clientPhoto: {
      src: '/assets/aistudio/Screenshot_2026_1219_094134_ff431c35.png',
      alt: 'Owner and event planner at Bhadra Events and Decoration',
      imagePrompt:
        'Professional portrait of a confident Indian event planner, smart casual, standing in front of a beautifully decorated venue, warm light, shallow depth of field, photorealistic',
    } satisfies ImageAsset,
    stats: [
      { id: 'events', label: 'Events Completed', value: 320, suffix: '+' },
      { id: 'families', label: 'Happy Families', value: 290, suffix: '+' },
      { id: 'years', label: 'Years of Experience', value: 8, suffix: '+' },
      { id: 'team', label: 'Team Members', value: 18, suffix: '+' },
    ] satisfies StatItem[],
    perksHeading: 'Complimentary with every booking',
    perks: [
      {
        id: 'consultation',
        title: 'Free Consultation',
        subtitle: 'One-on-one concept & budget planning',
        icon: 'message',
      },
      {
        id: 'venue-visit',
        title: 'Free Venue Visit',
        subtitle: 'On-site hall & lighting assessment',
        icon: 'mapPin',
      },
      {
        id: 'design-preview',
        title: 'Free Design Preview',
        subtitle: 'Color palette & stage layout mockup',
        icon: 'palette',
      },
      {
        id: 'on-time',
        title: 'On-Time Setup Guarantee',
        subtitle: 'Ready well before your first guest arrives',
        icon: 'clock',
      },
    ] satisfies PerkItem[],
    reviews: [] satisfies ReviewItem[],
  },

  /** ----------------------------------------------------------------------
   *  8. OUR WORK PORTFOLIO (Exact filter order: Wedding, Birthday, Others)
   *     6 projects per category (18 total)
   *  ---------------------------------------------------------------------- */
  workCategories: ['Wedding', 'Birthday', 'Others'] satisfies WorkCategory[],
  workAutoSlideMs: 7000,
  projects: [
    // --- WEDDING (6) ---
    {
      id: 'w1',
      title: 'Ivory Rose Grand Stage',
      category: 'Wedding',
      location: 'Shahu Nagar, Vijayapura',
      description: 'Layered white rose and orchid arch framed by champagne drapes and warm uplighting.',
      src: 'https://images.unsplash.com/photo-1747041807213-197ed4037279?auto=format&fit=crop&w=1200&q=85',
      alt: 'Luxury Indian wedding stage with floral arch and ornate seating',
      imagePrompt: 'Luxury Indian wedding stage with floral arch, cinematic, photorealistic',
    },
    {
      id: 'w2',
      title: 'Heritage Floral Mandap',
      category: 'Wedding',
      location: 'Jamkhandi Road, Vijayapura',
      description: 'Traditional four-pillar mandap crowned with hanging jasmine and fresh marigold garlands.',
      src: 'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1200&q=85',
      alt: 'Traditional wedding mandap with floral pillars and hanging garlands',
      imagePrompt: 'Traditional mandap with floral pillars and hanging garlands, photorealistic',
    },
    {
      id: 'w3',
      title: 'Candlelit Reception Suite',
      category: 'Wedding',
      location: 'Solapur Road, Vijayapura',
      description: 'Evening reception backdrop with soft amber washes, floral cascades, and velvet lounge seating.',
      src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85',
      alt: 'Wedding reception stage with warm lights and white flowers',
      imagePrompt: 'Wedding reception stage with warm lights and white flowers, photorealistic',
    },
    {
      id: 'w4',
      title: 'Royal Canopy Vows',
      category: 'Wedding',
      location: 'Bableshwar Naka, Vijayapura',
      description: 'Full ceremony transformation under a draped floral canopy with brass accents.',
      src: 'https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=1200&q=85',
      alt: 'Couple ceremony beneath a lush floral canopy mandap',
      imagePrompt: 'Traditional Indian wedding ritual mandap with warm marigold and white roses, photorealistic',
    },
    {
      id: 'w5',
      title: 'Crystal Aisle & Banquet',
      category: 'Wedding',
      location: 'Athani Road, Vijayapura',
      description: 'Symmetrical hall styling with flower-lined aisles, draped ceilings, and chandelier glow.',
      src: 'https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&w=1200&q=85',
      alt: 'Decorated wedding banquet hall with illuminated tables and florals',
      imagePrompt: 'Grand wedding banquet hall aisle decorated with fresh white flowers and chandeliers, photorealistic',
    },
    {
      id: 'w6',
      title: 'Draped Ivory Courtyard',
      category: 'Wedding',
      location: 'Station Road, Vijayapura',
      description: 'Bespoke layered drapery, symmetrical plinths, and soft amber spotlights for twilight vows.',
      src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=85',
      alt: 'Warm twilight wedding celebration with soft lights and flowers',
      imagePrompt: 'Twilight Indian wedding courtyard with fairy lights and ivory drapes, photorealistic',
    },

    // --- BIRTHDAY (6) ---
    {
      id: 'b1',
      title: 'Golden Arch Celebration',
      category: 'Birthday',
      location: 'Shahu Nagar, Vijayapura',
      description: 'Curated bone, champagne, and olive balloon arch with styled cake pedestal.',
      src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85',
      alt: 'Elegant birthday party setup with balloons and warm lighting',
      imagePrompt: 'Elegant adult birthday setup with balloon wall and neon sign, photorealistic',
    },
    {
      id: 'b2',
      title: 'Kids Wonder Theme',
      category: 'Birthday',
      location: 'BLDE Road, Vijayapura',
      description: 'Playful layered balloon framing, custom welcome board, and themed dessert table.',
      src: 'https://images.unsplash.com/photo-1562214738-9bb01a3ba6c9?auto=format&fit=crop&w=1200&q=85',
      alt: 'Vibrant kids birthday theme decoration with balloons',
      imagePrompt: 'Kids birthday theme decoration with balloons and cake table, photorealistic',
    },
    {
      id: 'b3',
      title: 'Milestone 50th Soirée',
      category: 'Birthday',
      location: 'Jorapur Peth, Vijayapura',
      description: 'Intimate candlelit table runner, floral backdrop, and warm ambient uplights.',
      src: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=85',
      alt: 'Warm adult birthday evening celebration table with candles',
      imagePrompt: 'Sophisticated 50th birthday dinner backdrop with warm lights and florals, photorealistic',
    },
    {
      id: 'b4',
      title: 'Pastel Cake Corner',
      category: 'Birthday',
      location: 'Adarsh Nagar, Vijayapura',
      description: 'Photogenic cake display with metallic streamers, balloon clusters, and soft wash lighting.',
      src: 'https://images.unsplash.com/photo-1643175816971-a463dee6ae61?auto=format&fit=crop&w=1200&q=85',
      alt: 'Birthday banner with balloons and streamers setup',
      imagePrompt: 'Birthday cake table decorated with balloon clusters and warm fairy lights, photorealistic',
    },
    {
      id: 'b5',
      title: 'Starlight Terrace Bash',
      category: 'Birthday',
      location: 'Indi Road, Vijayapura',
      description: 'Open-air birthday lounge framed by fairy-light curtains and celebratory table decor.',
      src: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=1200&q=85',
      alt: 'Festive birthday lighting and confetti celebration scene',
      imagePrompt: 'Rooftop evening birthday celebration with golden fairy lights and balloons, photorealistic',
    },
    {
      id: 'b6',
      title: 'Garden Brunch First Birthday',
      category: 'Birthday',
      location: 'Shahu Nagar, Vijayapura',
      description: 'Airy daytime floral rings paired with neutral linen draping for family photographs.',
      src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85',
      alt: 'Daytime garden birthday party dining and decor setup',
      imagePrompt: 'Daytime first birthday garden setup with ivory balloons and wooden accents, photorealistic',
    },

    // --- OTHERS (6) ---
    {
      id: 'o1',
      title: 'Pastel Engagement Ring Stage',
      category: 'Others',
      location: 'Bableshwar Naka, Vijayapura',
      description: 'Circular floral ring frame dressed in blush roses, eucalyptus, and sheer silk curtains.',
      src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=85',
      alt: 'Engagement ring ceremony stage with pastel floral arrangements',
      imagePrompt: 'Engagement ring ceremony stage, pastel flowers, photorealistic',
    },
    {
      id: 'o2',
      title: 'Maternity Floral Sanctuary',
      category: 'Others',
      location: 'Shahu Nagar, Vijayapura',
      description: 'Warm baby shower lounge featuring fresh florals, delicate drapery, and photo seating.',
      src: 'https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=1200&q=85',
      alt: 'Baby shower decoration with floral backdrop and warm seating',
      imagePrompt: 'Baby shower decoration with floral backdrop, photorealistic',
    },
    {
      id: 'o3',
      title: 'Corporate Gala Stage',
      category: 'Others',
      location: 'Vijayapura City Center',
      description: 'Clean architectural stage design with precision LED washes, podium, and line-array audio.',
      src: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=85',
      alt: 'Corporate event stage with premium lighting and seating',
      imagePrompt: 'Corporate event stage with premium lighting, photorealistic',
    },
    {
      id: 'o4',
      title: 'Naming Ceremony Swing',
      category: 'Others',
      location: 'Jamkhandi Road, Vijayapura',
      description: 'Floral cradle backdrop styled with soft jasmine strings and heirloom brass lamps.',
      src: 'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1200&q=85',
      alt: 'Festive naming ceremony floral backdrop and warm lighting',
      imagePrompt: 'Traditional South Indian naming ceremony cradle decorated with white jasmine flowers, photorealistic',
    },
    {
      id: 'o5',
      title: 'Silver Anniversary Dinner',
      category: 'Others',
      location: 'Bagalkot Road, Vijayapura',
      description: 'Refined candlelight dining layout with ivory linen, floral clusters, and warm uplights.',
      src: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1200&q=85',
      alt: 'Elegant anniversary reception dinner with ambient lights',
      imagePrompt: '25th anniversary reception stage with warm fairy lights and white roses, photorealistic',
    },
    {
      id: 'o6',
      title: 'Cultural Evening Showcase',
      category: 'Others',
      location: 'Solapur Road, Vijayapura',
      description: 'Wide concert-grade stage with dynamic beam lighting and balanced sound coverage.',
      src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85',
      alt: 'Live cultural stage event with warm atmospheric lighting',
      imagePrompt: 'Cultural celebration stage with dramatic warm spotlights and crowd, photorealistic',
    },
  ] satisfies ProjectItem[],

  /** ----------------------------------------------------------------------
   *  9. SERVICES (2-column grid on mobile & desktop — 12 balanced cards)
   *     Prices are in INR (₹)
   *  ---------------------------------------------------------------------- */
  services: [
    {
      id: 'flower-decoration',
      name: 'Flower Decoration',
      shortDescription: 'Fresh jasmine, marigold, roses & orchids styled to perfection.',
      fullDescription:
        'Handpicked fresh florals arranged daily by our in-house artisans for stages, pillars, doorways, garlands, and sacred ceremony zones.',
      price: 18000,
      priceUnit: 'starting',
      included: [
        'Fresh jasmine, rose & marigold floral runners',
        'Custom color-palette matching to outfits & drapes',
        'Pillar wraps, table centerpieces & backdrop framing',
        'Same-day morning delivery & fresh water misting',
      ],
      src: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85',
      alt: 'Fresh flower decoration arrangement with roses and garlands',
      imagePrompt:
        'Close-up of a fresh flower decoration arrangement, jasmine, marigold and roses on a stage, rich colour, sharp detail, photorealistic',
    },
    {
      id: 'stage-decoration',
      name: 'Stage Decoration',
      shortDescription: 'Signature luxury backdrops, draped arches & royal seating.',
      fullDescription:
        'Our centerpiece bridal, reception, and milestone stages combine architectural frames, layered fabric drapes, florals, and curated sofa seating.',
      price: 35000,
      priceUnit: 'starting',
      included: [
        'Custom 24ft–40ft backdrop structure & framing',
        'Designer floral wall or circular arch installation',
        'Premium velvet couple sofa & side accent chairs',
        'Carpeting, floral edge trims & dedicated spot lighting',
      ],
      src: 'https://images.unsplash.com/photo-1745573673583-a51f665ae48e?auto=format&fit=crop&w=1000&q=85',
      alt: 'Luxury wedding stage with floral backdrop and drapes',
      imagePrompt:
        'Luxury wedding stage with floral backdrop and drapes, photorealistic',
    },
    {
      id: 'entry-gate',
      name: 'Entry / Gate Decoration',
      shortDescription: 'Cascading floral entrance arches & welcoming red carpets.',
      fullDescription:
        'Set an unforgettable first impression from the street to the stage with grand welcome gates, crystal drops, warm lanterns, and lined walkways.',
      price: 14000,
      priceUnit: 'starting',
      included: [
        'Grand welcome arch with cascading florals & drapes',
        'Hanging crystal strands or brass bell detailing',
        'Carpeted aisle with side floral stands & warm uplights',
        'Personalized welcome board with couple or event name',
      ],
      src: 'https://images.unsplash.com/photo-1522413452208-996ff3f3e740?auto=format&fit=crop&w=1000&q=85',
      alt: 'Wedding entrance gate with cascading flowers and warm lights',
      imagePrompt:
        'Wedding entrance gate with cascading flowers and lights, photorealistic',
    },
    {
      id: 'lighting',
      name: 'Lighting',
      shortDescription: 'Warm fairy-light canopies, chandeliers & LED architectural washes.',
      fullDescription:
        'Transform any hall or lawn with cinema-grade lighting design—combining golden ceiling canopies, chandeliers, stage washes, and pathway glow.',
      price: 12000,
      priceUnit: 'starting',
      included: [
        'Ceiling fairy-light curtain or canopy rigging',
        'Warm amber LED uplights along pillars & stage drapes',
        'Focused spot beams for couple & cake moments',
        'Dedicated lighting operator & backup power routing',
      ],
      src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=85',
      alt: 'Event lighting with warm fairy-light canopy and stage uplights',
      imagePrompt:
        'Event lighting, warm fairy-light canopy and LED uplights on stage drapes, evening, photorealistic',
    },
    {
      id: 'orchestra',
      name: 'Orchestra',
      shortDescription: 'Live vocalists & musicians performing timeless classics.',
      fullDescription:
        'Experienced live orchestra ensemble covering Kannada, Hindi, and evergreen melodies tailored for receptions, engagements, and sangeet nights.',
      price: 28000,
      priceUnit: 'per event',
      included: [
        'Full 5–7 piece live band & lead vocalists',
        'Curated setlist from devotional to celebratory hits',
        'Stage monitor setup & soundcheck prior to guests',
        'Up to 4 hours of live performance',
      ],
      src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=85',
      alt: 'Live orchestra band performing on a warmly lit stage',
      imagePrompt:
        'Live orchestra band performing on a decorated stage, warm stage lights, photorealistic',
    },
    {
      id: 'dj-sound',
      name: 'DJ and Sound System',
      shortDescription: 'Dynamic DJ booth, dance-floor lighting & crowd favorites.',
      fullDescription:
        'Keep the dance floor alive with a professional DJ console, atmospheric haze, beam lighting, and seamless mixing for sangeet and birthday nights.',
      price: 18000,
      priceUnit: 'per event',
      included: [
        'Experienced event DJ with custom music brief',
        'Illuminated DJ booth, controller & dual wireless mics',
        'High-output subwoofer & moving-head beam lights',
        'Up to 4 hours of uninterrupted evening energy',
      ],
      src: 'https://images.unsplash.com/photo-1755428045181-0f1a25d80f93?auto=format&fit=crop&w=1000&q=85',
      alt: 'Professional DJ console performing with colorful stage lighting',
      imagePrompt:
        'Professional DJ console with speakers, colourful beams and haze, party atmosphere, photorealistic',
    },
    {
      id: 'sound-system',
      name: 'Sound System',
      shortDescription: 'Line-array speakers, wireless mics & crystal-clear audio.',
      fullDescription:
        'Dedicated venue-wide audio engineering for wedding vows, announcements, cultural shows, and large indoor or outdoor function halls.',
      price: 11000,
      priceUnit: 'starting',
      included: [
        'Full line-array tops, dual bass bins & amplifier rack',
        '4 handheld & lapel wireless microphones',
        'Digital mixer operated by a sound technician',
        'Full hall coverage check with zero feedback',
      ],
      src: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=85',
      alt: 'Concert audio console and sound system rigging for events',
      imagePrompt:
        'Large line-array speakers and sound system rigging at a wedding hall, photorealistic',
    },
    {
      id: 'catering',
      name: 'Catering',
      shortDescription: 'Traditional banana-leaf feasts, buffets & live food counters.',
      fullDescription:
        'Hygienic, authentic North Karnataka & pan-Indian wedding catering with elegant brass serving counters, attentive staff, and customizable menus.',
      price: 45000,
      priceUnit: 'starting (100 guests)',
      included: [
        'Custom veg menu tasting & course planning',
        'Banana-leaf sit-down or decorated buffet counters',
        'Live chaat, dosa, or dessert counters available',
        'Uniformed service crew & complete clean-up',
      ],
      src: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1000&q=85',
      alt: 'Indian wedding catering buffet spread with warm ambient lights',
      imagePrompt:
        'Indian wedding catering buffet, banana-leaf and gold-plated dishes, live counters, warm lighting, photorealistic',
    },
    {
      id: 'chairs-seating',
      name: 'Chairs and Seating',
      shortDescription: 'Dressed ivory covers, gold sashes & family lounge rows.',
      fullDescription:
        'Uniform, guest-ready banquet seating arranged with crisp ivory linens, coordinated ribbon sashes, VIP sofa clusters, and neat aisle spacing.',
      price: 9000,
      priceUnit: 'per 200 chairs',
      included: [
        'Cushioned banquet or Chiavari-style seating',
        'Steamed ivory chair covers & bone/gold sashes',
        'VIP front-row family sofa seating layout',
        'Exact row spacing aligned with aisle & stage',
      ],
      src: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1000&q=85',
      alt: 'Rows of decorated event chairs and table seating in a hall',
      imagePrompt:
        'Rows of decorated chairs with ivory covers and gold sashes in a function hall, photorealistic',
    },
    {
      id: 'mandap',
      name: 'Mandap',
      shortDescription: 'Sacred four-pillar mandaps with hanging florals & drapes.',
      fullDescription:
        'Timeless carved or modern minimalist mandap structures honoring North Karnataka wedding rituals with sacred comfort and photographic depth.',
      price: 32000,
      priceUnit: 'starting',
      included: [
        'Four-pillar carved or floral draped mandap frame',
        'Overhead canopy with fresh jasmine & marigold strings',
        'Ritual platform carpeting & brass lamp holders',
        'Low wooden chowkis & padded guest seating ring',
      ],
      src: 'https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1200&q=85',
      alt: 'Traditional mandap with floral pillars and hanging garlands',
      imagePrompt:
        'Traditional mandap with floral pillars and hanging garlands, photorealistic',
    },
    {
      id: 'photo-video',
      name: 'Photography and Videography',
      shortDescription: 'Candid stills, cinematic films & drone venue coverage.',
      fullDescription:
        'Experienced visual storytellers capturing every unscripted smile, ritual detail, and dance-floor highlight with crisp editorial color grading.',
      price: 38000,
      priceUnit: 'per event',
      included: [
        'Candid + traditional photographer & cinema videographer',
        'Full event highlight film (4–6 mins) & teaser reel',
        'Curated high-resolution digital gallery delivery',
        'Optional hardcover album & drone aerial shots',
      ],
      src: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=85',
      alt: 'Wedding couple captured by photographer in warm light',
      imagePrompt:
        'Wedding photographer and videographer capturing a couple on a decorated stage, photorealistic',
    },
    {
      id: 'balloon-theme',
      name: 'Balloon and Theme Decoration',
      shortDescription: 'Organic bone & gold garlands, neon signs & custom props.',
      fullDescription:
        'Modern birthday, naming, anniversary, and baby shower setups using double-stuffed matte balloons, custom backdrops, cake plinths, and warm neon lettering.',
      price: 8500,
      priceUnit: 'starting',
      included: [
        'Double-stuffed organic balloon arch or garland',
        'Themed backdrop board & custom name/neon signage',
        'Cylinder cake pedestals & ambient floor lanterns',
        'Clean teardown after your celebration concludes',
      ],
      src: 'https://images.unsplash.com/photo-1562214738-9bb01a3ba6c9?auto=format&fit=crop&w=1000&q=85',
      alt: 'Balloon arch and themed celebration decoration setup',
      imagePrompt:
        'Balloon arch and theme decoration, bone and gold, photorealistic',
    },
  ] satisfies ServiceItem[],

  /** ----------------------------------------------------------------------
   *  10. ESTIMATE COMPARISON VISUAL
   *  ---------------------------------------------------------------------- */
  comparisonImage: {
    src: '/assets/aistudio/947730916_1797654405265963_bca1670b.png',
    alt: 'Side-by-side price comparison sheet: Bhadra Events and Decoration total ₹4,42,000 saving ₹2,05,000 compared to Others total ₹6,47,000',
    imagePrompt:
      'Handwritten side-by-side price comparison paper sheet between Bhadra Events and Decoration and Others',
  } satisfies ImageAsset,
};

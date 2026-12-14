export type CreativeAngle = 'Product-Focused' | 'Benefit-Focused' | 'Offer-Focused';

export type SocialFormat = 'Instagram Feed' | 'Instagram Story' | 'Square Promo';

export interface SocialCreative {
  id: string;
  title: string;
  format: SocialFormat;
  dimensions: string;
  aspectClass: string;
  angle: CreativeAngle;
  kicker: string;
  headline: string;
  supportingCopy: string;
  offerLine: string;
  ctaLabel: string;
  primaryCaption: string;
  image: string;
  imageAlt: string;
  objectPosition?: string;
  tone: 'ivory-overlay' | 'dark-scrim' | 'split-peach';
}

export interface WebBanner {
  id: string;
  name: string;
  dimensions: string;
  aspectRatioStyle: string;
  placement: string;
  angle: CreativeAngle;
  kicker: string;
  headline: string;
  supportingText: string;
  offerText: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  layout: 'hero-left' | 'promo-split' | 'category-strip';
}

export interface ProductGraphic {
  id: string;
  category: string;
  title: string;
  dimensions: string;
  image: string;
  imageAlt: string;
  highlights: { label: string; detail: string }[];
  callout: string;
}

export const CAMPAIGN_IMAGES = {
  heroGiftSet: '/src/assets/images/aurelia_hero_gift_set_1797228406112.jpg',
  serumMacro: '/src/assets/images/aurelia_serum_macro_1797228408453.jpg',
  editorialPortrait: '/src/assets/images/aurelia_editorial_portrait_1797228409186.jpg',
  textureSwatch: '/src/assets/images/aurelia_texture_swatch_1797228407680.jpg',
  ritualStory: '/src/assets/images/aurelia_ritual_story_1797228409881.jpg',
  bundleFlatlay: '/src/assets/images/aurelia_bundle_flatlay_1797228410746.jpg',
} as const;

export const CAMPAIGN_COPY = {
  brand: 'Aurelia Beauty',
  campaignName: 'The Glow Collection',
  mainMessage: 'Your Everyday Glow Starts Here.',
  supportingMessage: 'Discover a skincare ritual designed for your everyday moments.',
  cta: 'Shop the Collection',
  promotionalOffer: 'Limited-Time Launch Offer: 20% Off',
  promoCode: 'GLOW20',
  regularPrice: 148.0,
  launchPrice: 118.4,
  savings: 29.6,
  markets: 'United States · United Kingdom · Australia',
  audienceAge: 'Women Aged 22–40',
  conceptLabel: 'Concept Advertising Campaign Case Study',
};

export const GIFT_SET_ITEMS = [
  {
    step: '01',
    name: 'Éclat Cream Cleanser',
    volume: '120 ml / 4.0 fl oz',
    benefit: 'Removes impurities without stripping natural lipid balance.',
    actives: 'Sweet Almond Milk, Chamomile Hydrosol',
  },
  {
    step: '02',
    name: 'Réveil Rose Mist',
    volume: '100 ml / 3.4 fl oz',
    benefit: 'Preps skin barrier and delivers weightless botanical hydration.',
    actives: 'Damask Rose Water, Panthenol B5',
  },
  {
    step: '03',
    name: 'Luminosité Ampoule Serum',
    volume: '30 ml / 1.0 fl oz',
    benefit: 'Visibly brightens dull tone and imparts lasting glass-skin radiance.',
    actives: '10% Stabilized Vitamin C, Sea Buckthorn',
  },
  {
    step: '04',
    name: 'Crème Hydratante',
    volume: '50 ml / 1.7 fl oz',
    benefit: 'Seals moisture for 24 hours with a breathable velvet-silk finish.',
    actives: 'Plant Squalane, Ceramide NP, Neroli',
  },
];

export const COLOR_PALETTE = [
  { name: 'Warm Ivory', hex: '#FAF7F2', role: 'Primary Canvas · 60%' },
  { name: 'Champagne Sand', hex: '#F3ECE2', role: 'Editorial Surface · 20%' },
  { name: 'Soft Peach', hex: '#F2D2BE', role: 'Atmospheric Warmth · 10%' },
  { name: 'Burnished Bronze', hex: '#9A6642', role: 'Accent & Highlight · 5%' },
  { name: 'Deep Espresso', hex: '#231B16', role: 'Editorial Ink & CTA · 5%' },
];

export const CREATIVE_ANGLES: {
  angle: CreativeAngle;
  index: string;
  objective: string;
  visualFocus: string;
  copyHook: string;
  kpiFocus: string;
}[] = [
  {
    angle: 'Product-Focused',
    index: '01',
    objective: 'Establish luxury desirability and immediate unboxing appeal for the 4-piece linen gift set.',
    visualFocus: 'Hero travertine pedestal staging, frosted amber glass vessels, and rigid ivory presentation box.',
    copyHook: 'Four full-size essentials in one collector-grade linen keepsake box.',
    kpiFocus: 'Upper-funnel awareness & PDP click-through rate',
  },
  {
    angle: 'Benefit-Focused',
    index: '02',
    objective: 'Connect the skincare ritual to real daily skin confidence and effortless luminous skin.',
    visualFocus: 'Sunlit skin luminosity portraits paired with whipped cream & golden serum macro textures.',
    copyHook: '24-hour moisture lock and visibly brighter tone in 14 days—made for everyday moments.',
    kpiFocus: 'Mid-funnel consideration & add-to-cart rate',
  },
  {
    angle: 'Offer-Focused',
    index: '03',
    objective: 'Convert high-intent shoppers in US, UK, and AU with a clear, high-contrast launch incentive.',
    visualFocus: 'Clean bundle flat-lay paired with clear strikethrough pricing ($148 → $118.40) and code GLOW20.',
    copyHook: 'Limited-Time Launch Offer: 20% Off The Glow Collection Gift Set.',
    kpiFocus: 'Lower-funnel ROAS & direct conversion rate',
  },
];

export const SOCIAL_CREATIVES: SocialCreative[] = [
  // 3 Instagram Feed Ads
  {
    id: 'ig-feed-1',
    title: 'Feed Ad 01 — Collector Gift Set Reveal',
    format: 'Instagram Feed',
    dimensions: '1080 × 1350 px (4:5)',
    aspectClass: 'aspect-[4/5]',
    angle: 'Product-Focused',
    kicker: 'Aurelia Beauty · The Glow Collection',
    headline: 'Your Everyday Glow Starts Here.',
    supportingCopy: 'Four full-size radiance essentials housed in our signature ivory linen keepsake box.',
    offerLine: 'Limited-Time Launch Offer: 20% Off',
    ctaLabel: 'Shop the Collection',
    primaryCaption:
      'Meet The Glow Collection—four thoughtfully formulated skincare steps designed for calm mornings and luminous skin. Enjoy 20% off our launch release for a limited time.',
    image: CAMPAIGN_IMAGES.heroGiftSet,
    imageAlt: 'Aurelia Beauty 4-piece Glow Collection gift set on warm travertine stone',
    tone: 'dark-scrim',
  },
  {
    id: 'ig-feed-2',
    title: 'Feed Ad 02 — Morning Radiance Editorial',
    format: 'Instagram Feed',
    dimensions: '1080 × 1350 px (4:5)',
    aspectClass: 'aspect-[4/5]',
    angle: 'Benefit-Focused',
    kicker: 'Botanical Luminosity · 4-Step Ritual',
    headline: 'Skincare Designed for Everyday Moments.',
    supportingCopy: 'Cold-pressed sea buckthorn, stabilized Vitamin C, and plant squalane for 24-hour dewy hydration.',
    offerLine: 'Launch Privilege: Save 20% Today',
    ctaLabel: 'Shop the Collection',
    primaryCaption:
      'Discover a skincare ritual designed for your everyday moments. 94% of women saw visibly brighter, calmer skin within two weeks of daily use.',
    image: CAMPAIGN_IMAGES.editorialPortrait,
    imageAlt: 'Radiant woman with luminous dewy skin in soft golden sunlight',
    objectPosition: 'object-top',
    tone: 'dark-scrim',
  },
  {
    id: 'ig-feed-3',
    title: 'Feed Ad 03 — Launch Offer Bundle Frame',
    format: 'Instagram Feed',
    dimensions: '1080 × 1350 px (4:5)',
    aspectClass: 'aspect-[4/5]',
    angle: 'Offer-Focused',
    kicker: 'Limited-Time Launch Offer',
    headline: '20% Off The Complete 4-Piece Set.',
    supportingCopy: 'Now $118.40 (Reg. $148.00). Complimentary express shipping across US, UK & Australia.',
    offerLine: 'Code: GLOW20 · Ends Sunday',
    ctaLabel: 'Shop the Collection',
    primaryCaption:
      'Your Everyday Glow Starts Here. Unlock 20% off The Glow Collection Gift Set ($118.40 vs. $148 value) while our first launch batch lasts.',
    image: CAMPAIGN_IMAGES.bundleFlatlay,
    imageAlt: 'Overhead flatlay of Aurelia Beauty 4-piece skincare bundle with brass spatula and satin ribbon',
    tone: 'split-peach',
  },

  // 2 Instagram Story Ads
  {
    id: 'ig-story-1',
    title: 'Story Ad 01 — Sunlit Morning Ritual',
    format: 'Instagram Story',
    dimensions: '1080 × 1920 px (9:16)',
    aspectClass: 'aspect-[9/16]',
    angle: 'Benefit-Focused',
    kicker: 'Aurelia Beauty · Daily Ritual',
    headline: 'Your Everyday Glow Starts Here.',
    supportingCopy: 'Discover a skincare ritual designed for your everyday moments.',
    offerLine: 'Limited-Time Launch Offer: 20% Off',
    ctaLabel: 'Shop the Collection',
    primaryCaption:
      'Full-bleed vertical story creative placing the serum and cream centerpiece between clean top editorial copy and a thumb-friendly bottom swipe CTA.',
    image: CAMPAIGN_IMAGES.ritualStory,
    imageAlt: 'Vertical sunlit travertine bathroom vanity with Aurelia serum and cream jar',
    tone: 'ivory-overlay',
  },
  {
    id: 'ig-story-2',
    title: 'Story Ad 02 — Macro Vitamin C Dropper',
    format: 'Instagram Story',
    dimensions: '1080 × 1920 px (9:16)',
    aspectClass: 'aspect-[9/16]',
    angle: 'Offer-Focused',
    kicker: 'The Glow Collection · Gift Set',
    headline: 'Four Steps to Luminous Skin.',
    supportingCopy: 'Cleanser, Rose Mist, Vitamin C Ampoule & Velvet Cream—crafted for effortless radiance.',
    offerLine: '20% Off Launch Release · $118.40',
    ctaLabel: 'Shop the Collection',
    primaryCaption:
      'High-contrast vertical product focus drawing the eye directly to the glistening Vitamin C serum droplet and crisp 20% launch savings callout.',
    image: CAMPAIGN_IMAGES.serumMacro,
    imageAlt: 'Macro shot of frosted champagne glass serum bottle with golden droplet on limestone',
    tone: 'dark-scrim',
  },

  // 2 Square Promotional Creatives
  {
    id: 'sq-promo-1',
    title: 'Square Promo 01 — Whipped Botanical Texture',
    format: 'Square Promo',
    dimensions: '1080 × 1080 px (1:1)',
    aspectClass: 'aspect-square',
    angle: 'Benefit-Focused',
    kicker: 'Sensory Skincare · Zero Parabens',
    headline: 'Weightless Hydration. Instant Luminosity.',
    supportingCopy: 'Whipped neroli cream meets cold-pressed golden elixir for barrier comfort all day.',
    offerLine: '20% Off Launch Offer · Code GLOW20',
    ctaLabel: 'Shop the Collection',
    primaryCaption:
      'Designed for carousel retargeting and square social placements, spotlighting tactile formulation purity and immediate skin comfort.',
    image: CAMPAIGN_IMAGES.textureSwatch,
    imageAlt: 'Macro flatlay of silky ivory-peach cream swirl and golden facial oil droplets with chamomile',
    tone: 'dark-scrim',
  },
  {
    id: 'sq-promo-2',
    title: 'Square Promo 02 — Gift Set Launch Offer',
    format: 'Square Promo',
    dimensions: '1080 × 1080 px (1:1)',
    aspectClass: 'aspect-square',
    angle: 'Offer-Focused',
    kicker: 'Limited-Time Launch Offer',
    headline: '20% Off The Glow Collection.',
    supportingCopy: 'Complete 4-piece luxury ritual in an ivory linen gift box. $118.40 (Reg. $148).',
    offerLine: 'Save $29.60 · US, UK & AU Shipping',
    ctaLabel: 'Shop the Collection',
    primaryCaption:
      'Direct-response square creative built for dynamic retargeting, pairing unmistakable product visibility with clear launch savings.',
    image: CAMPAIGN_IMAGES.bundleFlatlay,
    imageAlt: 'Aurelia Beauty Glow Collection 4-piece gift box flatlay',
    tone: 'ivory-overlay',
  },
];

export const WEB_BANNERS: WebBanner[] = [
  {
    id: 'banner-hero',
    name: 'Homepage Hero Banner',
    dimensions: '1920 × 800 px',
    aspectRatioStyle: '1920 / 800',
    placement: 'Primary Storefront Above-the-Fold',
    angle: 'Product-Focused',
    kicker: 'Aurelia Beauty · The Glow Collection',
    headline: 'Your Everyday Glow Starts Here.',
    supportingText: 'Discover a skincare ritual designed for your everyday moments—four full-size botanical formulas in one keepsake gift box.',
    offerText: 'Limited-Time Launch Offer: 20% Off ($118.40)',
    ctaLabel: 'Shop the Collection',
    image: CAMPAIGN_IMAGES.heroGiftSet,
    imageAlt: 'Wide studio view of The Glow Collection 4-piece gift set on travertine stone',
    layout: 'hero-left',
  },
  {
    id: 'banner-promo',
    name: 'Promotional Launch Banner',
    dimensions: '1200 × 500 px',
    aspectRatioStyle: '1200 / 500',
    placement: 'Mid-Page Conversion Strip & Email Header',
    angle: 'Offer-Focused',
    kicker: 'Limited-Time Launch Offer · Code GLOW20',
    headline: '20% Off The Glow Collection Gift Set',
    supportingText: 'Save $29.60 on the complete 4-step ritual, plus complimentary linen gift wrapping and tracked delivery across the US, UK & Australia.',
    offerText: 'Now $118.40 · Regular Value $148.00',
    ctaLabel: 'Shop the Collection',
    image: CAMPAIGN_IMAGES.bundleFlatlay,
    imageAlt: 'Complete Aurelia Beauty skincare bundle beside champagne presentation box',
    layout: 'promo-split',
  },
  {
    id: 'banner-category',
    name: 'Product Category Banner',
    dimensions: '1200 × 400 px',
    aspectRatioStyle: '1200 / 400',
    placement: 'Skincare Gift Sets & Daily Rituals Category Page',
    angle: 'Benefit-Focused',
    kicker: 'Curated Rituals · Dermatologist Tested',
    headline: 'Skincare Gift Sets for Luminous Daily Calm',
    supportingText: 'Cleanse, mist, illuminate, and seal moisture with cold-pressed botanical actives.',
    offerText: '20% Off Launch Collection',
    ctaLabel: 'Shop the Collection',
    image: CAMPAIGN_IMAGES.serumMacro,
    imageAlt: 'Frosted champagne glass glow serum bottle with golden droplet on limestone',
    layout: 'category-strip',
  },
];

export const PRODUCT_GRAPHICS: ProductGraphic[] = [
  {
    id: 'pg-benefits',
    category: 'Product Benefits',
    title: 'Clinical Botanical Efficacy',
    dimensions: '1200 × 1200 px',
    image: CAMPAIGN_IMAGES.textureSwatch,
    imageAlt: 'Whipped ivory-peach skincare cream and golden facial oil texture',
    callout: '94% noticed visibly brighter skin in 14 days*',
    highlights: [
      { label: '24-Hour Moisture Lock', detail: 'Plant squalane and ceramides reinforce the skin barrier without heaviness.' },
      { label: 'Vitamin C Luminosity', detail: '10% stabilized ascorbate brightens uneven tone gently every morning.' },
      { label: 'Clean Formulation', detail: 'Vegan, cruelty-free, and free from synthetic fragrance or parabens.' },
    ],
  },
  {
    id: 'pg-bundle',
    category: 'Product Bundle Presentation',
    title: 'Inside the 4-Piece Keepsake Box',
    dimensions: '1200 × 900 px',
    image: CAMPAIGN_IMAGES.bundleFlatlay,
    imageAlt: 'Flatlay of all 4 Aurelia Beauty products and linen keepsake box',
    callout: '4 Full-Size Formulas · Valued at $148',
    highlights: [
      { label: '01 · Éclat Cream Cleanser (120 ml)', detail: 'Silky almond milk wash that melts away daily impurities.' },
      { label: '02 · Réveil Rose Mist (100 ml)', detail: 'Refreshing Damask rose essence to hydrate and rebalance pH.' },
      { label: '03 · Luminosité Ampoule (30 ml) + 04 · Crème (50 ml)', detail: 'Concentrated glow serum paired with our velvet daily moisturizer.' },
    ],
  },
  {
    id: 'pg-detail',
    category: 'Product Detail Visual',
    title: 'Vessel Craft & Active Purity',
    dimensions: '1200 × 900 px',
    image: CAMPAIGN_IMAGES.serumMacro,
    imageAlt: 'Close-up macro photograph of Aurelia frosted glass serum bottle',
    callout: 'UV-Shielded Frosted Champagne Glass',
    highlights: [
      { label: 'Precision Glass Dropper', detail: 'Calibrated 3-drop dosage preserves potency of Vitamin C and sea buckthorn.' },
      { label: 'Refillable Architecture', detail: 'Recyclable frosted glass vessels with brushed champagne-gold collars.' },
      { label: 'Sensory Finish', detail: 'Fast-absorbing golden elixir leaves skin supple with zero sticky residue.' },
    ],
  },
  {
    id: 'pg-offer',
    category: 'Promotional Offer Graphic',
    title: 'Launch Privilege Breakdown',
    dimensions: '1080 × 1080 px',
    image: CAMPAIGN_IMAGES.heroGiftSet,
    imageAlt: 'The Glow Collection skincare gift set launch arrangement',
    callout: 'Limited-Time Launch Offer: 20% Off',
    highlights: [
      { label: 'Launch Price: $118.40 (Reg. $148.00)', detail: 'Automatic $29.60 savings with code GLOW20 at checkout.' },
      { label: 'Complimentary Keepsake Box', detail: 'Arrives wrapped in embossed ivory linen with satin champagne ribbon.' },
      { label: 'US, UK & Australia Dispatch', detail: 'Free tracked express delivery on all Glow Collection gift set orders.' },
    ],
  },
];

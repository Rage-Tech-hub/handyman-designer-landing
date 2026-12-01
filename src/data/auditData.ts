export type EvidenceStatus = 'VERIFIED' | 'INFERRED' | 'UNKNOWN';

export interface AuditFact {
  label: string;
  value: string;
  status: EvidenceStatus;
  source: string;
}

export interface CompetitorProfile {
  name: string;
  url: string;
  ratingAndReviews: string;
  headlineOrOffer: string;
  primaryCta: string;
  pricingTransparency: string;
  guarantees: string;
  standoutStrength: string;
  sourceUrl: string;
}

export interface UnknownItem {
  id: string;
  item: string;
  whyNeeded: string;
  placeholderUsed: string;
}

export const STAGE_1_FACTS: AuditFact[] = [
  {
    label: 'Industry & Sub-Niche',
    value: 'Residential & flat interior handyman + interior design finishing (TV/panel mounting, shelving, furniture assembly, painting, door/window hardware adjustments, minor plumbing/electrical, ergonomic space layout).',
    status: 'VERIFIED',
    source: 'https://entrebrasucas.com/An%C3%BAncios/handyman-designer/'
  },
  {
    label: 'Founder / Operator',
    value: 'Roberson ("Me chamo Roberson, sou designer de interiores e trabalho como handyman").',
    status: 'VERIFIED',
    source: 'https://entrebrasucas.com/An%C3%BAncios/handyman-designer/'
  },
  {
    label: 'Service Area',
    value: 'London, Greater London, England, UK.',
    status: 'VERIFIED',
    source: 'https://entrebrasucas.com/An%C3%BAncios/handyman-designer/'
  },
  {
    label: 'Contact Methods',
    value: 'Phone / WhatsApp: +44-7466999421 | Email: handymandesigner@gmail.com | Instagram: @handymandesigner',
    status: 'VERIFIED',
    source: 'https://entrebrasucas.com/An%C3%BAncios/handyman-designer/'
  },
  {
    label: 'Website URL & GBP',
    value: 'No dedicated UK service website and no Google Business Profile / Yelp listing found.',
    status: 'VERIFIED',
    source: 'User input ("Nil") + Google search verification'
  },
  {
    label: 'Logo File URL',
    value: 'Not retrievable — Instagram profile (@handymandesigner) returned an auth wall when fetched; no website CSS/logo exists.',
    status: 'UNKNOWN',
    source: 'https://www.instagram.com/handymandesigner (blocked by login wall)'
  },
  {
    label: 'Brand Colors & Fonts',
    value: 'Approximate palette INFERRED for interior design + skilled trade positioning: Warm Plaster #F8F6F2, Charcoal Ink #181715, Terracotta/Walnut Accent #9A431E (WCAG AA compliant: 6.15:1 with white text). Fonts: System geometric sans-serif placeholder.',
    status: 'INFERRED',
    source: 'No website CSS exists; palette chosen for architectural warmth and WCAG AA contrast.'
  },
  {
    label: 'Price-Tier Signals & Hours',
    value: 'No hourly, half-day, call-out rates, or trading hours are published anywhere online.',
    status: 'UNKNOWN',
    source: 'Not present on directory listing or search results'
  },
  {
    label: 'Current Positioning & Headline',
    value: 'Current directory headline: "Handyman Designer" — "Me chamo Roberson, sou designer de interiores e trabalho como handyman (faz tudo)" (bilingual/Portuguese community directory pitch, zero English search landing page).',
    status: 'VERIFIED',
    source: 'https://entrebrasucas.com/An%C3%BAncios/handyman-designer/'
  },
  {
    label: 'Proof Assets (Reviews, Years, Licenses)',
    value: '0 Google reviews, 0 Trustpilot/Checkatrade reviews, years in business unknown, public liability insurance & Part P / Gas Safe status unknown.',
    status: 'UNKNOWN',
    source: 'No GBP, Checkatrade, or Trustpilot profile found'
  }
];

export const CONVERSION_AUDIT_PROBLEMS = [
  {
    rank: 1,
    problem: 'Zero dedicated website or English landing page (traffic leaks at Instagram login wall)',
    impact: 'Paid ads, flyers, QR codes, and referrals sent to Instagram hit an auth wall for non-logged-in mobile users and offer no structured quote form or click-to-call button.'
  },
  {
    rank: 2,
    problem: 'No Google Business Profile (invisible in London local map pack)',
    impact: 'High-intent searches like "handyman London" or "TV wall mounting near me" go straight to Silver Saints (1,145+ Google reviews) and Checkatrade listings.'
  },
  {
    rank: 3,
    problem: 'Zero visible public social proof, insurance, or before/after proof',
    impact: 'London homeowners letting someone into their flat require proof of reliability, tidiness, and insurance before booking.'
  },
  {
    rank: 4,
    problem: 'Unclear pricing rules & scope boundaries',
    impact: 'London buyers fear hidden call-out charges, Congestion Charge surprises, and open-ended hourly billing; without upfront price guidance, high-value multi-job lists hesitate to enquire.'
  },
  {
    rank: 5,
    problem: 'Primary differentiator ("Interior Designer + Handyman") is hidden in Portuguese copy',
    impact: 'English-speaking London homeowners, landlords, and interior-conscious renters miss the single biggest reason to choose Roberson over a generic odd-job fitter.'
  }
];

export const COMPETITORS: CompetitorProfile[] = [
  {
    name: 'Silver Saints Ltd',
    url: 'https://www.silversaints.com/',
    ratingAndReviews: '4.9★ on Google (1,145 reviews); 9.7/10 Checkatrade (1,303 reviews); 4.7–4.8★ Trustpilot (1,970–2,382 reviews)',
    headlineOrOffer: '"London\'s Best Handyman Service" — Same-day/next-day across all 32 boroughs, no call-out fee',
    primaryCta: 'Online booking / Phone call',
    pricingTransparency: 'High — £60 + VAT first 30 mins, £30 + VAT per additional 30 mins; specialist electrics £75+VAT/hr, Gas £98+VAT/hr',
    guarantees: '"All Our Work is Guaranteed and Insured" (satisfaction guarantee)',
    standoutStrength: 'Massive review moat (1,100+ Google, 1,300+ Checkatrade) + transparent half-hour rates + same-day dispatch',
    sourceUrl: 'https://www.silversaints.com/ & https://www.bestinbritain.org/guides/best-handymen-london'
  },
  {
    name: 'The Handy Squad',
    url: 'https://www.handysquad.com/',
    ratingAndReviews: '4.1–4.8★ Trustpilot across snapshots (290–385 reviews; 4.1 on 290 reviews)',
    headlineOrOffer: 'Est. 2005 in Fulham; multi-trade squad (handymen, plumbers, electricians, decorators, carpenters)',
    primaryCta: 'Dial 08000 12 12 12 / Online booking form',
    pricingTransparency: 'Published — £80 + VAT first hr, £30 + VAT further 30m; materials +25%, £20+VAT sourcing, parking/congestion passed at cost',
    guarantees: '10% labour discount referral program; 20-year London brand heritage',
    standoutStrength: 'Established Fulham office-managed team handling both odd jobs and larger decorating/tiling projects',
    sourceUrl: 'https://uk.trustpilot.com/review/www.handysquad.com & https://www.bestinbritain.org/guides/best-handymen-london'
  },
  {
    name: 'Fantastic Handyman (Fantastic Services)',
    url: 'https://www.fantastichandyman.co.uk/',
    ratingAndReviews: '4.5★ Trustpilot (41,380–53,496 company-wide reviews); 3.0★ Yelp E1 (2 reviews)',
    headlineOrOffer: '24/7 availability + "Fantastic Club" £89/yr membership discounts',
    primaryCta: 'Simple online booking / app',
    pricingTransparency: 'Published — £47 first weekday 30m, £36 subsequent 30m (tax-inclusive); ~£260 half-day, ~£460 full-day',
    guarantees: 'Insured & vetted tradesmen; membership priority booking',
    standoutStrength: 'Aggressive pricing UX, instant online slot booking, broad London brand recognition',
    sourceUrl: 'https://www.fantastichandyman.co.uk/ & https://www.bestinbritain.org/guides/best-handymen-london'
  },
  {
    name: 'HMD Handyman Ltd',
    url: 'https://www.checkatrade.com/trades/hmdhandymanltd',
    ratingAndReviews: '9.68/10 Checkatrade (166 reviews)',
    headlineOrOffer: 'Greater London handyman, shelving, curtains, bathroom refurbishment & carpentry',
    primaryCta: 'Checkatrade Request a Quote',
    pricingTransparency: 'Low (quote-based; praised in reviews for "competitive pricing")',
    guarantees: 'Checkatrade vetted & reviewed',
    standoutStrength: 'Strong scores in Reliability (9.75) & Communication (9.71) for tidy flat finishing & carpentry',
    sourceUrl: 'https://www.checkatrade.com/trades/hmdhandymanltd'
  },
  {
    name: 'Kap London Ltd',
    url: 'https://www.checkatrade.com/trades/kaplondonltd',
    ratingAndReviews: '8.87/10 Checkatrade (31 reviews)',
    headlineOrOffer: 'London handyman & repairs with Checkatrade Pay',
    primaryCta: 'Checkatrade Request a Quote',
    pricingTransparency: 'Low/Mixed (customers complained about unclear £70 call-out + £80/hr central office quotes)',
    guarantees: '£1,000 Checkatrade guarantee (T&Cs apply)',
    standoutStrength: 'Fast availability across South/Greater London',
    sourceUrl: 'https://www.checkatrade.com/trades/kaplondonltd'
  }
];

export const PAIN_POINTS_MINED = [
  {
    theme: 'Surprise Charges & Unexplained Extras',
    evidence: 'Trustpilot & Checkatrade 1–3★ reviews report: "not told about parking or congestion charges beforehand" (Handy Squad), "£70 call out charge and min. £80/hr on top... initially tried to charge £170 for an hour\'s work" (Kap London), "charged me a subscription fee of £79 as well as a congestion charge... none explained beforehand" (Fantastic Services), and quotes jumping from £400 to £775 mid-job (Handy Squad).'
  },
  {
    theme: 'No-Shows, Late Arrivals & Dispatch Miscommunication',
    evidence: 'Reviews cite: "Nobody showed up" (Silver Saints), "over two hours late and failed to provide an invoice" (Kap London), "4-hour slot... arrived late and charged £72 cancellation fee" (Fantastic Services), and "head office did not provide any updates despite promising to do so" (Silver Saints).'
  },
  {
    theme: 'Rotating Subcontractors & Lack of Care/Confirmation',
    evidence: 'Reviews highlight: "repeatedly sent different teams with no continuity or accountability" (Fantastic Services), "didn\'t confirm with me before carrying on building [wrong wardrobe]" (Kap London), and missing kit on early jobs (Silver Saints).'
  }
];

export const FIVE_STAR_LANGUAGE = [
  '"Turned up as planned, at the agreed time. Clear on what was needed, very clean, very polite." (Jacob Handyman Checkatrade)',
  '"Left leaving no trace of mess behind" / "Very tidy as well!" (Kap London & Silver Saints)',
  '"Good communications before as we outlined the work and expected costs." (Kap London)',
  '"Extremely thorough & great at explaining what he was doing & why" / "gave me good advice to ensure I wouldn\'t have future issues." (Silver Saints)',
  '"Great to be able to have a list of different jobs undertaken by one person during one session." (Handy Squad)'
];

export const UNKNOWN_OWNER_ITEMS: UnknownItem[] = [
  {
    id: 'logo',
    item: 'Official Logo File (SVG or high-res PNG)',
    whyNeeded: 'Instagram profile was blocked by login wall and no website exists; current page uses a clean geometric text mark placeholder.',
    placeholderUsed: 'HD Monogram + "Handyman Designer" wordmark'
  },
  {
    id: 'photos',
    item: 'Real Project Photos (5–10 before/after shots from London flats)',
    whyNeeded: 'Pexels interior/carpentry stock photos are used as placeholders. Real photos of Roberson\'s TV walls, shelves, and tidy finishes convert far better.',
    placeholderUsed: 'Pexels stock images clearly labeled for replacement'
  },
  {
    id: 'pricing',
    item: 'Hourly Rate, Half-Day Rate, Minimum Visit & Congestion/Parking Policy',
    whyNeeded: 'London competitors publish rates (£47–£80 first slot, £150–£260 half-day). Without verified rates, we cannot publish exact £ numbers.',
    placeholderUsed: '[OWNER TO CONFIRM: Hourly / Half-Day / Fixed-Quote Policy]'
  },
  {
    id: 'reviews',
    item: '3–6 Real Client Reviews (from WhatsApp, Instagram DMs, or new Google Business Profile)',
    whyNeeded: 'Ground rules prohibit fake testimonials; social proof section currently displays a structured placeholder block.',
    placeholderUsed: '3 clearly labeled [PLACEHOLDER] review cards'
  },
  {
    id: 'credentials',
    item: 'Public Liability Insurance Coverage (£1M–£5M), Years in Business, & Trade Scope Boundaries',
    whyNeeded: 'Needed for trust badges and FAQ accuracy (especially Part P electrical / Gas Safe plumbing limits).',
    placeholderUsed: 'Placeholder badges marked [OWNER TO CONFIRM]'
  },
  {
    id: 'hours_location',
    item: 'Exact Trading Hours, London Zones/Boroughs Prioritised & Base Postcode',
    whyNeeded: 'Required to populate Google Business Profile and complete LocalBusiness JSON-LD schema.',
    placeholderUsed: 'London & Greater London; hours marked [OWNER TO CONFIRM]'
  },
  {
    id: 'guarantee',
    item: 'Approval of Risk-Reversal Guarantee Wording',
    whyNeeded: 'Cannot promise a workmanship warranty or fixed-price guarantee without Roberson\'s sign-off.',
    placeholderUsed: 'Upfront Quote & Tidy Finish Commitment marked [OWNER APPROVAL REQUIRED]'
  }
];

export const AB_TEST_PLAN = [
  {
    rank: 1,
    testName: 'Hero Offer Framing: "Photo-Quote in 2 Hours" vs. "Transparent Half-Day List Rate"',
    hypothesis: 'London flat owners with 3–6 jobs (TV mount + shelves + door fix) respond strongly to published half-day pricing (per FindTrades & Seven7 data). Once Roberson approves a half-day price, testing an explicit "Book a Half-Day List from £XX" headline against "Send Photos for a Fixed Quote in 2 Hours" should reduce price anxiety and lift quote starts.',
    primaryMetric: 'Hero Quote Form Submission Rate + WhatsApp Click Rate',
    expectedImpact: 'High (+15–28% lead conversion lift)'
  },
  {
    rank: 2,
    testName: 'Primary CTA Channel: 3-Field Form First vs. Direct WhatsApp Photo-Quote First',
    hypothesis: 'Visitors arriving from Instagram (@handymandesigner) and mobile Google Ads often prefer sending 2 quick photos on WhatsApp over typing a job description in a form. Testing a WhatsApp-first hero CTA on mobile vs. the 3-field form will show which yields higher *qualified* (booked) jobs.',
    primaryMetric: 'Qualified Quote-to-Booking Rate (tracked via UTM / WhatsApp pre-filled tag)',
    expectedImpact: 'Medium-High (+10–20% mobile enquiries)'
  },
  {
    rank: 3,
    testName: 'Visual Proof Placement: Above-the-Fold Before/After Strip vs. Text-Only Trust Bar',
    hypothesis: 'For an "Interior Designer + Handyman", seeing real mounted TVs, floating shelves, and gallery walls directly beneath the hero headline proves aesthetic skill faster than text bullets alone.',
    primaryMetric: 'Scroll Depth to Services + Form Completion Rate',
    expectedImpact: 'Medium (+8–15% form completion)'
  }
];

export const TRACKING_PLAN = {
  events: [
    {
      event: 'generate_lead (quote_form_submit)',
      trigger: '3-field quote form submitted with valid phone/WhatsApp + postcode',
      destination: 'GA4 + Google Ads / Meta Conversion API'
    },
    {
      event: 'click_to_call (tel_click)',
      trigger: 'Click on any tel:+447466999421 link (Header, Hero, Sticky Mobile Bar, Footer)',
      destination: 'GA4 + Google Ads Call Conversion'
    },
    {
      event: 'whatsapp_quote_click (wa_click)',
      trigger: 'Click on WhatsApp Photo-Quote button (pre-filled with source/service context)',
      destination: 'GA4 + Meta Pixel Contact Event'
    },
    {
      event: 'faq_expand & service_select',
      trigger: 'User opens Pricing/Parking FAQ or pre-selects a service card into the quote form',
      destination: 'GA4 engagement diagnostics'
    }
  ],
  benchmark:
    'Estimated Home Services / Local Trades Landing Page Conversion Rate Benchmark: 5%–10% for warm GBP/referral traffic and 3%–7% for cold Search/Meta Ads (Source: Unbounce Conversion Benchmark Report & WordStream Home Services benchmarks — treat as an industry estimate until 30 days of Handyman Designer GA4 data are collected).'
};

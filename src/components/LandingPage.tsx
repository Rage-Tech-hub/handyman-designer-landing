import React, { useEffect, useRef, useState } from 'react';
import {
  Phone,
  MessageSquare,
  CheckCircle2,
  ChevronDown,
  MapPin,
  Mail,
  ExternalLink,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus
} from 'lucide-react';

interface HeroSlide {
  id: string;
  num: string;
  tag: string;
  title: string;
  caption: string;
  scopeNote: string;
  imageUrl: string;
  imageAlt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'tv-mounting',
    num: '01',
    tag: 'TV Mounting',
    title: 'Flush wall & media panel mounting at true seated eye level',
    caption: 'Laser-levelled brackets anchored for brick, plasterboard, or timber panelling with neat cable planning.',
    scopeNote: 'Living rooms, bedrooms & media walls across London',
    imageUrl:
      'https://images.pexels.com/photos/11295836/pexels-photo-11295836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Architectural living room with flush-mounted television and clean cabinetry'
  },
  {
    id: 'bespoke-shelving',
    num: '02',
    tag: 'Bespoke Shelving',
    title: 'Floating shelves, alcove units & gallery walls balanced to your room',
    caption: 'Interior-designer spacing, hidden fixings, and heavy-duty anchors matched to period or modern walls.',
    scopeNote: 'Alcoves, kitchens, studies & gallery walls',
    imageUrl:
      'https://images.pexels.com/photos/8146216/pexels-photo-8146216.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Minimalist London-style interior featuring precision wooden wall shelving'
  },
  {
    id: 'furniture-assembly',
    num: '03',
    tag: 'Assembly',
    title: 'Precision flat-pack assembly, wall anchoring & ergonomic placement',
    caption: 'Wardrobes, modular cabinetry, desks, and shelving aligned plumb, levelled, and secured safely.',
    scopeNote: 'Homeowners, new-build move-ins & rentals',
    imageUrl:
      'https://images.pexels.com/photos/8146204/pexels-photo-8146204.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Bright contemporary room with fitted wooden cabinetry and clean lines'
  },
  {
    id: 'finishing-repairs',
    num: '04',
    tag: 'Finishing & Repairs',
    title: 'Doors, hardware, painting & minor plumbing or electrics in one visit',
    caption: 'One accountable craftsperson for your entire London snag list—left spotless on completion.',
    scopeNote: 'Single-visit multi-task London bookings',
    imageUrl:
      'https://images.pexels.com/photos/7745933/pexels-photo-7745933.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Warm timber interior storage and architectural finish detail'
  }
];

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  summary: string;
  bullets: string[];
  ratePlaceholder: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'tv-mounting',
    num: '01',
    title: 'TV Mounting',
    summary: 'Flush, tilt, or full-motion bracket fitting on masonry, stud, or timber panelling with tidy cable routing.',
    bullets: [
      'TVs on wall or bespoke media panels',
      'Soundbar, console & electronics mounting',
      'Ergonomic eye-level height & sightline check'
    ],
    ratePlaceholder: '[OWNER TO CONFIRM: Fixed TV Rate]'
  },
  {
    id: 'bespoke-shelving',
    num: '02',
    title: 'Bespoke Shelving & Art',
    summary: 'Architectural floating shelves, heavy mirrors, and gallery walls spaced with an interior designer’s eye.',
    bullets: [
      'Floating shelves & alcove shelf fitting',
      'Heavy mirrors, framed artwork & curtain tracks',
      'Wall-type anchor selection & proportion advice'
    ],
    ratePlaceholder: '[OWNER TO CONFIRM: Per-Item / Hourly]'
  },
  {
    id: 'assembly',
    num: '03',
    title: 'Furniture Assembly',
    summary: 'Solid, square flat-pack assembly, door alignment, safety wall anchoring, and practical room layout.',
    bullets: [
      'Wardrobes, modular storage, beds & desks',
      'Structural gluing, hinge tuning & levelling',
      'Ergonomic space & furniture arrangement'
    ],
    ratePlaceholder: '[OWNER TO CONFIRM: Hourly / Half-Day]'
  },
  {
    id: 'doors-locks',
    num: '04',
    title: 'Doors, Windows & Hardware',
    summary: 'Quiet, smooth-closing doors and crisp hardware adjustments for period and modern London flats.',
    bullets: [
      'Door, window, lock & hinge lubrication',
      'Latch, handle & catch realignment',
      'Precision carpentry fixes & sealing'
    ],
    ratePlaceholder: '[OWNER TO CONFIRM: Hourly Rate]'
  },
  {
    id: 'painting-prep',
    num: '05',
    title: 'Interior Painting & Prep',
    summary: 'Careful surface preparation, scraping, filling, and clean-edged painting for lived-in spaces.',
    bullets: [
      'Feature walls, rooms & woodwork touch-ups',
      'Scraping, patching & surface preparation',
      'Move-in & end-of-tenancy refreshes'
    ],
    ratePlaceholder: '[OWNER TO CONFIRM: Half-Day / Quote]'
  },
  {
    id: 'plumbing-electrical',
    num: '06',
    title: 'Minor Plumbing & Electrics',
    summary: 'Everyday non-notifiable household fixes completed alongside your mounting or assembly list.',
    bullets: [
      'Tap, leak & bathroom silicone renewal',
      'Like-for-like light fittings & socket faceplates',
      'Clear safety scope confirmed upfront'
    ],
    ratePlaceholder: '[OWNER TO CONFIRM: Hourly Rate]'
  }
];

interface ShowcaseItem {
  id: string;
  label: string;
  title: string;
  beforeNote: string;
  afterNote: string;
  imageUrl: string;
  imageAlt: string;
}

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'living-media',
    label: 'TV Mounting & Layout',
    title: 'Living Room Media Wall Alignment',
    beforeNote: 'Before: Bare masonry wall, uncentred console & trailing cables.',
    afterNote: 'After: Eye-level bracket installation, concealed drop & balanced sideboard.',
    imageUrl:
      'https://images.pexels.com/photos/11295836/pexels-photo-11295836.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Living room with cleanly mounted television and low console'
  },
  {
    id: 'shelving-study',
    label: 'Bespoke Shelving',
    title: 'Clean-Line Wall Shelving & Styling',
    beforeNote: 'Before: Unused vertical wall space & boxed books.',
    afterNote: 'After: Levelled timber shelves anchored cleanly to wall studs.',
    imageUrl:
      'https://images.pexels.com/photos/16128122/pexels-photo-16128122.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Precision mounted wall shelves with plants and glassware'
  },
  {
    id: 'cabinetry-fit',
    label: 'Furniture Assembly',
    title: 'Cabinetry Assembly & Room Ergonomics',
    beforeNote: 'Before: Flat-pack cartons & cramped circulation.',
    afterNote: 'After: Plumb, level cabinetry with tuned doors & clear walkways.',
    imageUrl:
      'https://images.pexels.com/photos/6633402/pexels-photo-6633402.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Assembled wooden cabinet and styled shelving'
  }
];

const FAQS = [
  {
    q: 'How much do you charge, and are there hidden call-out or Congestion fees?',
    a: '[OWNER TO CONFIRM EXACT RATES] Exact hourly, half-day, and fixed-job rates will be published here once Roberson signs off on his rate card. You will always receive a clear written estimate—including whether Congestion Zone, ULEZ, parking, or fixings apply—before your appointment is confirmed.'
  },
  {
    q: 'Can I book one visit for a mixed list of small jobs?',
    a: 'Yes. Combining tasks like TV mounting, bespoke shelving, furniture assembly, and door hinge adjustments into a single visit is the most efficient way to work together. Send your list and a few photos so Roberson can estimate the time upfront.'
  },
  {
    q: 'What makes an Interior Designer + Handyman different from a typical handyman?',
    a: 'Most handymen simply drill wherever you point. Trained as an interior designer, Roberson helps you get TV viewing height, shelf spacing, gallery-wall symmetry, and furniture layout right the first time—while completing the physical installation cleanly.'
  },
  {
    q: 'What electrical and plumbing jobs can you handle?',
    a: 'Minor, non-notifiable maintenance such as fixing dripping taps, renewing silicone, swapping like-for-like light fittings, or replacing damaged socket faceplates. Work requiring a Gas Safe engineer or Part P registered electrician is always flagged upfront.'
  },
  {
    q: 'Do you provide invoices for London landlords and letting agents?',
    a: '[OWNER TO CONFIRM INVOICING FORMAT] Please mention if you require an itemised email invoice when booking via WhatsApp (+44 7466 999421) or handymandesigner@gmail.com.'
  }
];

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

const RevealOnScroll: React.FC<RevealProps> = ({ children, className = '', delayMs = 0 }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-item ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

interface LandingPageProps {
  onTrackEvent?: (eventName: string, detail: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onTrackEvent }) => {
  const [name, setName] = useState('');
  const [contactAndPostcode, setContactAndPostcode] = useState('');
  const [jobList, setJobList] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [sliderPaused, setSliderPaused] = useState<boolean>(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sliderPaused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [sliderPaused]);

  const goToSlide = (index: number) => {
    setActiveSlide((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleSelectService = (serviceTitle: string) => {
    setJobList((prev) => {
      if (!prev.trim()) return `${serviceTitle} — `;
      if (prev.toLowerCase().includes(serviceTitle.toLowerCase())) return prev;
      return `${prev.trim()}, ${serviceTitle}`;
    });
    onTrackEvent?.('service_select', serviceTitle);
    const el = document.getElementById('quote-form');
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactAndPostcode.trim() || !jobList.trim()) {
      setFormError('Please fill in your name, phone/postcode, and what needs doing.');
      return;
    }
    setFormError('');
    const text = encodeURIComponent(
      `Hi Roberson, my name is ${name.trim()} (${contactAndPostcode.trim()}). Jobs needed in London: ${jobList.trim()}`
    );
    const waUrl = `https://api.whatsapp.com/send?phone=447466999421&text=${text}`;
    setSubmittedWaUrl(waUrl);
    onTrackEvent?.('generate_lead', `${contactAndPostcode.trim()} | ${jobList.trim().slice(0, 48)}`);
  };

  const mailtoFallback = `mailto:handymandesigner@gmail.com?subject=${encodeURIComponent(
    `London Quote Request from ${name || 'Client'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nContact & Postcode: ${contactAndPostcode}\nJob List: ${jobList}`
  )}`;

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] pb-20 md:pb-0">
      {/* Subtle Architectural Top Bar */}
      <div className="bg-[#1A1A1A] text-[#FAF9F6] text-xs py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="tracking-wide text-[#FAF9F6]/85">
            London &amp; Greater London · Direct Service with Roberson (Interior Designer &amp; Handyman)
          </span>
          <a
            href="tel:+447466999421"
            onClick={() => onTrackEvent?.('click_to_call', 'Top Utility Bar')}
            className="font-semibold text-[#E5B88B] hover:text-white transition"
          >
            Direct Line: +44 7466 999421
          </a>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#DEDAD2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between gap-4">
          <a href="#hero" className="flex items-center gap-3 group">
            {/* PLACEHOLDER LOGO */}
            <div
              className="w-10 h-10 rounded-md bg-[#1A1A1A] text-[#C47D3B] border border-[#C47D3B]/40 font-display text-lg font-semibold flex items-center justify-center shrink-0"
              title="Logo Placeholder — Replace with verified Handyman Designer logo"
            >
              HD
            </div>
            <div>
              <div className="font-display text-xl font-semibold tracking-tight leading-none text-[#1A1A1A]">
                Handyman Designer
              </div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#5C5852] mt-1">
                London · Craft &amp; Interiors
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#4A4742]">
            <a href="#services" className="nav-hairline hover:text-[#1A1A1A] transition">
              Services
            </a>
            <a href="#showcase" className="nav-hairline hover:text-[#1A1A1A] transition">
              Work Showcase
            </a>
            <a href="#why-us" className="nav-hairline hover:text-[#1A1A1A] transition">
              Our Approach
            </a>
            <a href="#faq" className="nav-hairline hover:text-[#1A1A1A] transition">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+447466999421"
              onClick={() => onTrackEvent?.('click_to_call', 'Header Button')}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-md border border-[#DEDAD2] bg-white text-sm font-medium text-[#1A1A1A] hover:border-[#C47D3B] arch-btn"
            >
              <Phone className="h-3.5 w-3.5 text-[#C47D3B]" />
              07466 999421
            </a>
            <a
              href="#quote-form"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[#C47D3B] hover:bg-[#B26D2E] text-[#1A1A1A] text-sm font-semibold arch-btn"
            >
              Get a Quote
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* 1. ARCHITECTURAL FULL-WIDTH HERO SLIDER */}
        <section
          id="hero"
          className="relative border-b border-[#DEDAD2] bg-[#1A1A1A] text-[#FAF9F6] overflow-hidden"
          onMouseEnter={() => setSliderPaused(true)}
          onMouseLeave={() => setSliderPaused(false)}
          aria-roledescription="carousel"
          aria-label="Handyman Designer London architectural hero slider"
        >
          {/* Full-bleed Crossfading Architectural Slide Images */}
          <div className="absolute inset-0 pointer-events-none">
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  idx === activeSlide
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-[1.02]'
                }`}
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.imageAlt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {/* Architectural Gradient Scrim for WCAG AA Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#1A1A1A]/94 via-[#1A1A1A]/78 to-[#1A1A1A]/55" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-[#1A1A1A]/40" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-14 sm:pb-10 lg:pt-16 lg:pb-12">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Editorial Hero Content */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  {/* Stagger 1: Location & Slide Pill */}
                  <div className="hero-stagger-1 flex flex-wrap items-center gap-2.5 mb-5">
                    <span className="inline-flex items-center gap-1.5 border border-[#C47D3B]/60 bg-[#1A1A1A]/70 backdrop-blur-sm text-[#FAF9F6] px-3 py-1 rounded-full text-xs font-medium tracking-wide">
                      <MapPin className="h-3.5 w-3.5 text-[#C47D3B]" />
                      London &amp; Greater London · Direct with Roberson
                    </span>
                    <span className="bg-amber-200/95 text-[#1A1A1A] text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                      Stock Photo Placeholder
                    </span>
                  </div>

                  {/* Stagger 2: Editorial Serif Headline */}
                  <h1 className="hero-stagger-2 font-display text-4xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.06] tracking-[-0.015em] text-[#FAF9F6] mb-5 max-w-2xl">
                    Architectural precision for your London home, in one tidy visit.
                  </h1>

                  {/* Stagger 3: London Service Subtext */}
                  <p className="hero-stagger-3 text-base sm:text-lg text-[#FAF9F6]/85 leading-relaxed mb-7 max-w-xl">
                    Bespoke TV wall mounting, floating shelving, and furniture assembly — plus doors, painting, and minor repairs. Work directly with Roberson, combining interior-design judgement with multi-trade craft.
                  </p>

                  {/* Stagger 4: Primary CTA Row */}
                  <div className="hero-stagger-4 flex flex-wrap items-center gap-3 mb-7">
                    <a
                      href="#quote-form"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#C47D3B] hover:bg-[#B26D2E] text-[#1A1A1A] font-semibold text-base arch-btn"
                    >
                      Get a Quote
                      <ArrowRight className="h-4 w-4" />
                    </a>
                    <a
                      href="tel:+447466999421"
                      onClick={() => onTrackEvent?.('click_to_call', 'Hero CTA')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md border border-[#FAF9F6]/30 bg-[#FAF9F6]/10 hover:bg-[#FAF9F6]/20 backdrop-blur-sm text-[#FAF9F6] font-medium text-base arch-btn"
                    >
                      <Phone className="h-4 w-4 text-[#C47D3B]" />
                      +44 7466 999421
                    </a>
                    <a
                      href="https://api.whatsapp.com/send?phone=447466999421&text=Hi%20Roberson%2C%20I%20would%20like%20a%20handyman%20quote%20in%20London."
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => onTrackEvent?.('whatsapp_quote_click', 'Hero WhatsApp Button')}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-md border border-[#FAF9F6]/20 bg-transparent hover:border-[#C47D3B] text-[#FAF9F6] font-medium text-base arch-btn"
                    >
                      <MessageSquare className="h-4 w-4 text-[#C47D3B]" />
                      WhatsApp Photos
                    </a>
                  </div>
                </div>

                {/* Active Slide Architectural Caption Card */}
                <div className="border-t border-[#FAF9F6]/15 pt-5 mt-2">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] text-[#E5B88B] font-semibold mb-1.5">
                        <span>{currentSlide.num} / 04</span>
                        <span className="w-6 h-px bg-[#C47D3B]" />
                        <span>{currentSlide.tag}</span>
                      </div>
                      <p className="font-display text-xl sm:text-2xl font-medium text-[#FAF9F6] leading-snug">
                        {currentSlide.title}
                      </p>
                      <p className="text-sm text-[#FAF9F6]/75 mt-1 max-w-xl">
                        {currentSlide.caption}
                      </p>
                    </div>

                    {/* Sleek Hairline Prev / Next Buttons */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => goToSlide(activeSlide - 1)}
                        aria-label="Previous slide"
                        className="w-10 h-10 rounded-md border border-[#FAF9F6]/25 bg-[#1A1A1A]/60 hover:border-[#C47D3B] hover:bg-[#1A1A1A] text-[#FAF9F6] flex items-center justify-center cursor-pointer transition"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => goToSlide(activeSlide + 1)}
                        aria-label="Next slide"
                        className="w-10 h-10 rounded-md border border-[#FAF9F6]/25 bg-[#1A1A1A]/60 hover:border-[#C47D3B] hover:bg-[#1A1A1A] text-[#FAF9F6] flex items-center justify-center cursor-pointer transition"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Slide Selector Tabs */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
                    {HERO_SLIDES.map((slide, idx) => {
                      const isActive = idx === activeSlide;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => goToSlide(idx)}
                          className={`text-left px-3 py-2.5 rounded-md border transition cursor-pointer ${
                            isActive
                              ? 'border-[#C47D3B] bg-[#FAF9F6]/12 text-[#FAF9F6]'
                              : 'border-[#FAF9F6]/15 bg-[#1A1A1A]/45 text-[#FAF9F6]/70 hover:text-[#FAF9F6] hover:border-[#FAF9F6]/35'
                          }`}
                        >
                          <div className="text-[10px] font-semibold uppercase tracking-widest text-[#E5B88B]">
                            {slide.num}
                          </div>
                          <div className="text-xs font-medium truncate mt-0.5">{slide.tag}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: High-Craft 3-Field Quote Card Above the Fold */}
              <div className="lg:col-span-5">
                <div
                  id="quote-form"
                  className="bg-[#FAF9F6] text-[#1A1A1A] border border-[#DEDAD2] rounded-xl p-6 sm:p-7 shadow-[0_18px_40px_rgba(0,0,0,0.28)]"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A5B20]">
                      Upfront Estimate · 3 Fields
                    </span>
                    <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                      GBP Rating Placeholder
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#1A1A1A] leading-tight mb-1.5">
                    Request your fixed estimate
                  </h2>
                  <p className="text-sm text-[#5C5852] mb-5">
                    Deal directly with Roberson — clear pricing before tools come out, zero membership fees.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div>
                      <label htmlFor="hd-name" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] mb-1.5">
                        1. Your Name
                      </label>
                      <input
                        id="hd-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Claire Bennett"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#D4CFC5] bg-white text-[#1A1A1A] text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#C47D3B] focus:border-[#C47D3B]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="hd-contact" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] mb-1.5">
                        2. Phone / WhatsApp &amp; London Postcode
                      </label>
                      <input
                        id="hd-contact"
                        type="text"
                        value={contactAndPostcode}
                        onChange={(e) => setContactAndPostcode(e.target.value)}
                        placeholder="e.g., 07700 900123 · SW11"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#D4CFC5] bg-white text-[#1A1A1A] text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#C47D3B] focus:border-[#C47D3B]"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="hd-jobs" className="block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A] mb-1.5">
                        3. What needs doing?
                      </label>
                      <textarea
                        id="hd-jobs"
                        rows={3}
                        value={jobList}
                        onChange={(e) => setJobList(e.target.value)}
                        placeholder="e.g., Mount 55-inch TV on brick wall, fit 2 oak shelves, assemble wardrobe"
                        className="w-full px-3.5 py-2.5 rounded-md border border-[#D4CFC5] bg-white text-[#1A1A1A] text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#C47D3B] focus:border-[#C47D3B]"
                        required
                      />
                    </div>

                    {formError && (
                      <div className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-md px-3 py-2" role="alert">
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full py-3.5 px-5 rounded-md bg-[#C47D3B] hover:bg-[#B26D2E] text-[#1A1A1A] font-semibold text-base cursor-pointer arch-btn"
                    >
                      Get a Quote
                    </button>

                    <p className="text-xs text-[#5C5852] leading-relaxed">
                      Have photos of the wall or furniture? Submit to open your pre-filled WhatsApp message to Roberson in one tap.
                    </p>
                  </form>

                  {submittedWaUrl && (
                    <div
                      className="mt-4 p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-950 text-sm space-y-3"
                      role="status"
                    >
                      <div className="font-semibold flex items-center gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                        Quote request ready for Roberson
                      </div>
                      <p className="text-emerald-900 text-xs">
                        Send directly on WhatsApp (attach photos inside the chat) or by email:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        <a
                          href={submittedWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => onTrackEvent?.('whatsapp_quote_click', 'Post-Form WhatsApp Send')}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#1A1A1A] text-white text-xs font-semibold hover:bg-black transition"
                        >
                          <MessageSquare className="h-3.5 w-3.5 text-[#C47D3B]" />
                          Send via WhatsApp
                        </a>
                        <a
                          href={mailtoFallback}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white border border-emerald-300 text-emerald-950 text-xs font-semibold hover:bg-emerald-100 transition"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Send via Email
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. PAIN -> SOLUTION */}
        <section className="py-16 sm:py-20 border-b border-[#DEDAD2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="max-w-2xl mb-12">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A5B20] mb-2">
                  Built Around London Standards
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A1A1A] leading-tight mb-3">
                  No agency surprises. Just measured, tidy craftsmanship.
                </h2>
                <p className="text-[#5C5852] text-base leading-relaxed">
                  Public reviews of London maintenance firms show three repeat complaints. Handyman Designer is structured from the ground up to prevent all three.
                </p>
              </div>
            </RevealOnScroll>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  num: '01',
                  tag: 'Transparent Pricing',
                  title: 'Clear estimate before arrival',
                  body: 'London clients frequently report surprise call-out charges, hidden parking bills, and club fees. Roberson confirms your expected labour, fixings, and parking rules in writing beforehand.'
                },
                {
                  num: '02',
                  tag: 'Direct Accountability',
                  title: 'One specialist from quote to finish',
                  body: 'No central call centre losing your measurements or sending rotating subcontractors in vague 4-hour slots. The person replying on WhatsApp is the person arriving.'
                },
                {
                  num: '03',
                  tag: 'Interior Design Eye',
                  title: 'Proportion, sightlines & zero mess',
                  body: 'Rather than drilling blindly where you point, Roberson checks seated TV angles, shelf balance, and wall structure—protecting floors and cleaning up thoroughly.'
                }
              ].map((item, idx) => (
                <RevealOnScroll key={item.num} delayMs={idx * 70}>
                  <div className="h-full bg-[#F1EFEA] border border-[#DEDAD2] rounded-xl p-7 arch-card hover:border-[#C47D3B]">
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-display text-2xl font-semibold text-[#9A5B20]">
                        {item.num}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5C5852]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-[#1A1A1A] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4A4742] leading-relaxed">{item.body}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CORE SERVICES (SOFT STONE #F1EFEA CARDS) */}
        <section id="services" className="py-16 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
                <div className="max-w-2xl">
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A5B20] mb-2">
                    Core Services · London
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#1A1A1A] leading-tight mb-3">
                    TV mounting, bespoke shelving &amp; precision assembly
                  </h2>
                  <p className="text-[#5C5852] text-base leading-relaxed">
                    All services below are verified from Handyman Designer&apos;s London profile. Select any service to add it directly to your quote request.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 bg-amber-100 text-amber-950 border border-amber-200 px-3.5 py-2 rounded-md text-xs font-semibold w-fit shrink-0">
                  Owner to confirm exact £ hourly &amp; fixed rates
                </span>
              </div>
            </RevealOnScroll>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((svc, idx) => (
                <RevealOnScroll key={svc.id} delayMs={(idx % 3) * 70}>
                  <div className="h-full bg-[#F1EFEA] border border-[#DEDAD2] rounded-xl p-7 flex flex-col justify-between arch-card hover:border-[#C47D3B]">
                    <div>
                      <div className="flex items-center justify-between gap-3 pb-4 mb-5 border-b border-[#DEDAD2]">
                        <span className="font-display text-2xl font-semibold text-[#9A5B20]">
                          {svc.num}
                        </span>
                        <span className="bg-amber-100 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                          {svc.ratePlaceholder}
                        </span>
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#1A1A1A] mb-2">
                        {svc.title}
                      </h3>
                      <p className="text-sm text-[#4A4742] leading-relaxed mb-5">
                        {svc.summary}
                      </p>
                      <ul className="space-y-2 text-sm text-[#4A4742] mb-6">
                        {svc.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C47D3B] mt-2 shrink-0" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSelectService(svc.title)}
                      className="w-full py-2.5 px-4 rounded-md border border-[#D4CFC5] bg-[#FAF9F6] hover:bg-[#C47D3B] hover:border-[#C47D3B] text-[#1A1A1A] text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer arch-btn"
                    >
                      <Plus className="h-4 w-4" />
                      Add to Quote Request
                    </button>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ARCHITECTURAL GALLERY / BEFORE & AFTER SHOWCASE */}
        <section id="showcase" className="py-16 sm:py-20 bg-[#F1EFEA] border-y border-[#DEDAD2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A5B20] mb-2">
                    Craft Showcase · Planning to Finish
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A1A1A] leading-tight">
                    Before &amp; after interior focus
                  </h2>
                </div>
                <span className="bg-amber-100 text-amber-950 border border-amber-200 px-3 py-1.5 rounded-md text-xs font-semibold w-fit">
                  Stock Placeholders — Replace with Roberson&apos;s London Photos
                </span>
              </div>
            </RevealOnScroll>

            <div className="grid md:grid-cols-3 gap-6">
              {SHOWCASE_ITEMS.map((item, idx) => (
                <RevealOnScroll key={item.id} delayMs={idx * 80}>
                  <figure className="h-full bg-[#FAF9F6] border border-[#DEDAD2] rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(26,26,26,0.05)] arch-card hover:border-[#C47D3B] flex flex-col">
                    <div className="relative overflow-hidden">
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        loading="lazy"
                        className="w-full h-56 object-cover"
                      />
                      <span className="absolute top-3 left-3 bg-[#1A1A1A]/85 text-[#FAF9F6] text-[11px] font-medium px-2.5 py-1 rounded">
                        {item.label}
                      </span>
                    </div>
                    <figcaption className="p-6 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-[#1A1A1A] mb-2.5">
                          {item.title}
                        </h3>
                        <p className="text-xs text-[#5C5852] leading-relaxed mb-1.5">
                          {item.beforeNote}
                        </p>
                        <p className="text-xs text-[#1A1A1A] font-medium leading-relaxed">
                          {item.afterNote}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-[#DEDAD2] text-[11px] text-amber-900 font-semibold">
                        Placeholder photograph · Replace with real project shot
                      </div>
                    </figcaption>
                  </figure>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* 5. SOCIAL PROOF (HONEST PLACEHOLDER) */}
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A1A1A]">
                  Verified London Client Reviews
                </h2>
                <span className="bg-amber-100 text-amber-900 text-[11px] font-bold px-2.5 py-1 rounded uppercase tracking-wide">
                  Placeholder — Replace Before Launch
                </span>
              </div>
              <p className="text-[#5C5852] mb-10 max-w-2xl">
                No fabricated reviews are shown. Replace these slots with verified Google Business Profile reviews or WhatsApp/Instagram client feedback (with permission) before launching ads.
              </p>
            </RevealOnScroll>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  slot: 'Review Slot 01 · TV Mounting',
                  prompt: '"[Paste real London customer quote about TV wall mounting height, tidy cables, and clean room finish.]"',
                  author: '— [Client Name], [London Postcode, e.g., SW6]'
                },
                {
                  slot: 'Review Slot 02 · Bespoke Shelving',
                  prompt: '"[Paste real customer quote about floating shelf alignment, upfront estimate, and punctual arrival.]"',
                  author: '— [Client Name], [London Postcode, e.g., E1]'
                },
                {
                  slot: 'Review Slot 03 · Assembly & Repairs',
                  prompt: '"[Paste real homeowner or landlord quote about wardrobe assembly and snag list completion.]"',
                  author: '— [Client Name], [London Postcode, e.g., NW5]'
                }
              ].map((card, idx) => (
                <RevealOnScroll key={card.slot} delayMs={idx * 70}>
                  <div className="h-full bg-[#F1EFEA] border border-dashed border-[#C7C0B4] rounded-xl p-6">
                    <div className="text-[11px] font-bold text-amber-900 bg-amber-100 inline-block px-2 py-0.5 rounded mb-4">
                      {card.slot}
                    </div>
                    <p className="text-sm text-[#4A4742] italic leading-relaxed mb-4">
                      {card.prompt}
                    </p>
                    <p className="text-xs font-semibold text-[#1A1A1A]">{card.author}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>

        {/* 6. WHY CHOOSE US + 3-STEP PROCESS */}
        <section id="why-us" className="py-16 sm:py-20 bg-[#F1EFEA] border-y border-[#DEDAD2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-8">
            <RevealOnScroll>
              <div className="h-full bg-[#FAF9F6] border border-[#DEDAD2] rounded-xl p-7 sm:p-9">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A5B20] mb-2">
                  The Handyman Designer Standard
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#1A1A1A] mb-6">
                  Why interior-conscious Londoners book Roberson
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-[#4A4742]">
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#C47D3B] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#1A1A1A]">Design proportion + physical craft:</strong> Practical guidance on shelf height, artwork balance, and TV sightlines before drilling.
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#C47D3B] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#1A1A1A]">Single point of accountability:</strong> Roberson scopes, quotes, and executes the installation himself.
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#C47D3B] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#1A1A1A]">Multi-trade efficiency:</strong> Combine mounting, assembly, doors, painting, and minor repairs in one visit.
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#C47D3B] shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-[#1A1A1A]">Zero membership subscriptions:</strong> No annual club fees or hidden middleman markups.
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={90}>
              <div id="how-it-works" className="h-full bg-[#FAF9F6] border border-[#DEDAD2] rounded-xl p-7 sm:p-9">
                <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A5B20] mb-2">
                  How It Works
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#1A1A1A] mb-6">
                  From photo to finished room in 3 steps
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      step: '01',
                      title: 'Share your job list & wall photos',
                      desc: 'Submit the 3-field form or message Roberson on WhatsApp (+44 7466 999421) with your London postcode and photos.'
                    },
                    {
                      step: '02',
                      title: 'Confirm your upfront written quote',
                      desc: 'Agree the scope, fixings, parking/Congestion details, and an exact arrival window before any booking is locked.'
                    },
                    {
                      step: '03',
                      title: 'Precision fitting & spotless clean-up',
                      desc: 'Your TV, shelves, and furniture are fitted plumb and level, tested with you, and the room is left dust-free.'
                    }
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="font-display text-2xl font-semibold text-[#C47D3B] shrink-0 leading-none pt-0.5">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#1A1A1A] text-base mb-1">{item.title}</h3>
                        <p className="text-sm text-[#4A4742] leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 7. RISK REVERSAL */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <RevealOnScroll>
              <div className="bg-[#1A1A1A] text-[#FAF9F6] rounded-xl p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-[#2D2C2A]">
                <div className="max-w-2xl">
                  <span className="inline-block bg-amber-200 text-[#1A1A1A] text-[10px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider mb-3">
                    Owner Approval Required Before Launch
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold mb-2">
                    Proposed No-Surprise &amp; Tidy Finish Commitment
                  </h2>
                  <p className="text-sm sm:text-base text-[#FAF9F6]/80 leading-relaxed">
                    Standards for Roberson to sign off: (1) Written estimate agreed before work starts; (2) No extra charges without your explicit approval; (3) Floors and furniture protected and room left tidy. <em>[Insert verified Public Liability Insurance &amp; workmanship warranty once confirmed.]</em>
                  </p>
                </div>
                <a
                  href="#quote-form"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-md bg-[#C47D3B] hover:bg-[#B26D2E] text-[#1A1A1A] font-semibold shrink-0 arch-btn"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        {/* 8. FAQ */}
        <section id="faq" className="py-16 sm:py-20 border-t border-[#DEDAD2]">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <RevealOnScroll>
              <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A5B20] mb-2">
                FAQ
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1A1A1A] mb-3">
                Questions London homeowners &amp; renters ask
              </h2>
              <p className="text-[#5C5852] mb-8">
                Clear answers on pricing, multi-job lists, wall types, and scope boundaries.
              </p>
            </RevealOnScroll>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="bg-[#F1EFEA] border border-[#DEDAD2] rounded-xl overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setOpenFaq(isOpen ? -1 : idx);
                        onTrackEvent?.('faq_expand', faq.q);
                      }}
                      aria-expanded={isOpen}
                      className="w-full text-left px-6 py-4 flex items-center justify-between gap-4 font-semibold text-[#1A1A1A] hover:bg-[#EAE7E0] transition cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#9A5B20] shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm sm:text-base text-[#4A4742] leading-relaxed border-t border-[#DEDAD2] pt-3.5 bg-[#FAF9F6]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 9. FINAL CTA + VERIFIED BUSINESS DETAILS */}
      <footer className="bg-[#1A1A1A] text-[#FAF9F6] py-14 border-t border-[#2E2D2A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C47D3B] mb-2">
              Book Direct in London
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-3">
              Ready to transform your flat with clean, measured work?
            </h2>
            <p className="text-[#FAF9F6]/75 mb-7 max-w-lg text-sm sm:text-base leading-relaxed">
              Send your job list or room photos to Roberson for a straightforward upfront estimate.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#quote-form"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-[#C47D3B] hover:bg-[#B26D2E] text-[#1A1A1A] font-semibold arch-btn"
              >
                Get a Quote
              </a>
              <a
                href="tel:+447466999421"
                onClick={() => onTrackEvent?.('click_to_call', 'Footer CTA')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-md border border-[#FAF9F6]/30 text-[#FAF9F6] font-medium hover:border-[#C47D3B] arch-btn"
              >
                <Phone className="h-4 w-4 text-[#C47D3B]" />
                Call +44 7466 999421
              </a>
            </div>
          </div>

          <div className="bg-[#FAF9F6]/5 border border-[#FAF9F6]/15 rounded-xl p-6 space-y-2.5 text-sm">
            <div className="text-[11px] uppercase tracking-[0.14em] text-[#E5B88B] font-semibold mb-2">
              Verified Business Profile (GBP Ready)
            </div>
            <p>
              <strong>Business Name:</strong> Handyman Designer (Roberson)
            </p>
            <p>
              <strong>Service Area:</strong> London &amp; Greater London, United Kingdom
            </p>
            <p className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-[#C47D3B] shrink-0" />
              <span>
                <strong>Phone / WhatsApp:</strong>{' '}
                <a
                  href="tel:+447466999421"
                  onClick={() => onTrackEvent?.('click_to_call', 'Footer NAP')}
                  className="underline hover:text-[#E5B88B]"
                >
                  +44 7466 999421
                </a>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-[#C47D3B] shrink-0" />
              <span>
                <strong>Email:</strong>{' '}
                <a href="mailto:handymandesigner@gmail.com" className="underline hover:text-[#E5B88B]">
                  handymandesigner@gmail.com
                </a>
              </span>
            </p>
            <p className="flex items-center gap-2">
              <ExternalLink className="h-4 w-4 text-[#C47D3B] shrink-0" />
              <span>
                <strong>Instagram:</strong>{' '}
                <a
                  href="https://www.instagram.com/handymandesigner/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#E5B88B]"
                >
                  @handymandesigner
                </a>
              </span>
            </p>
            <p className="pt-1">
              <strong>Opening Hours:</strong>{' '}
              <span className="bg-amber-200 text-[#1A1A1A] text-[11px] font-bold px-2 py-0.5 rounded">
                UNKNOWN — Owner to confirm hours
              </span>
            </p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#FAF9F6] border-t border-[#DEDAD2] px-3 py-2.5 grid grid-cols-2 gap-2.5 shadow-[0_-6px_20px_rgba(0,0,0,0.08)]">
        <a
          href="tel:+447466999421"
          onClick={() => onTrackEvent?.('click_to_call', 'Sticky Mobile Bar')}
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-md border border-[#DEDAD2] bg-[#F1EFEA] text-[#1A1A1A] font-semibold text-sm"
        >
          <Phone className="h-4 w-4 text-[#C47D3B]" />
          Call Now
        </a>
        <a
          href="#quote-form"
          className="flex items-center justify-center gap-1.5 py-2.5 rounded-md bg-[#C47D3B] text-[#1A1A1A] font-semibold text-sm"
        >
          Get a Quote
        </a>
      </div>
    </div>
  );
};
